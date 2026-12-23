/**
 * STORAN SUPABASE PUSAT SEHENTI PPD LIMBANG
 *
 * Data portal dan carta organisasi disimpan dalam jadual "kandungan" di Supabase
 * (satu baris untuk setiap jenis: 'portal' dan 'carta'). Orang awam hanya boleh
 * membaca; hanya pegawai dalam jadual "penyunting" yang log masuk boleh mengubah.
 * Rujuk supabase/schema.sql.
 *
 * KUNCI di bawah ialah kunci anon / publishable: selamat diletakkan dalam laman
 * web kerana Row Level Security mengawal siapa boleh menulis.
 * JANGAN sekali-kali letakkan kunci service_role / secret di sini.
 */
const DB = (() => {
    const URL_ = 'https://wqnhvmzshwzhfelbjjix.supabase.co';
    const KEY = 'sb_publishable_AVRdnrlio7oRu95_XGT0jA_pTs1p16N';
    const STORE = 'ppd-limbang-supabase';
    const BUCKET = 'gambar';

    const fail = (code, message) => Object.assign(new Error(message), { code });
    const configured = () => !!KEY;

    function session() {
        try {
            const s = JSON.parse(localStorage.getItem(STORE));
            return s && s.refresh_token ? s : null;
        } catch (e) {
            return null;
        }
    }

    function saveSession(j, email) {
        const s = {
            access_token: j.access_token,
            refresh_token: j.refresh_token,
            expires_at: Math.floor(Date.now() / 1000) + (j.expires_in || 3600),
            email: (j.user && j.user.email) || email,
            login: ((j.user && j.user.email) || email || '').split('@')[0]
        };
        localStorage.setItem(STORE, JSON.stringify(s));
        return s;
    }

    function logout() {
        const s = session();
        try { localStorage.removeItem(STORE); } catch (e) { /* abaikan */ }
        if (s && configured()) {
            fetch(`${URL_}/auth/v1/logout`, {
                method: 'POST',
                headers: { apikey: KEY, Authorization: `Bearer ${s.access_token}` }
            }).catch(() => {});
        }
    }

    async function request(path, options = {}, token) {
        if (!configured()) throw fail('not_configured', 'Sambungan Supabase belum disediakan (kunci anon belum dimasukkan).');
        let res;
        try {
            res = await fetch(URL_ + path, {
                ...options,
                cache: 'no-store',
                headers: {
                    apikey: KEY,
                    Authorization: `Bearer ${token || KEY}`,
                    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
                    ...(options.headers || {})
                }
            });
        } catch (e) {
            throw fail('network', 'Tidak dapat berhubung dengan pangkalan data. Semak sambungan internet.');
        }
        let body = null;
        try { body = await res.json(); } catch (e) { /* tiada kandungan */ }
        if (res.ok) return body;
        const msg = (body && (body.msg || body.message || body.error_description || body.error)) || '';
        const err = fail(`http_${res.status}`, msg || `Ralat pangkalan data (${res.status}).`);
        err.status = res.status;
        throw err;
    }

    /** Token akses yang sah; diperbaharui secara automatik apabila hampir tamat */
    async function accessToken() {
        const s = session();
        if (!s) throw fail('not_logged_in', 'Sila log masuk dahulu.');
        if (s.expires_at - 60 > Date.now() / 1000) return s.access_token;
        try {
            const j = await request('/auth/v1/token?grant_type=refresh_token', {
                method: 'POST',
                body: JSON.stringify({ refresh_token: s.refresh_token })
            });
            return saveSession(j, s.email).access_token;
        } catch (e) {
            if (e.code === 'network') throw e;
            logout();
            throw fail('bad_token', 'Sesi log masuk telah tamat. Sila log masuk semula.');
        }
    }

    async function authed(path, options = {}) {
        try {
            return await request(path, options, await accessToken());
        } catch (e) {
            if (e.status === 401) {
                logout();
                throw fail('bad_token', 'Sesi log masuk telah tamat. Sila log masuk semula.');
            }
            throw e;
        }
    }

    async function login(email, password) {
        email = String(email || '').trim();
        if (!email || !password) throw fail('bad_login', 'Sila masukkan emel dan kata laluan.');
        let j;
        try {
            j = await request('/auth/v1/token?grant_type=password', {
                method: 'POST',
                body: JSON.stringify({ email, password })
            });
        } catch (e) {
            if (e.status === 400 || e.status === 401) {
                throw fail('bad_login', /confirm/i.test(e.message)
                    ? 'Emel ini belum disahkan. Minta pentadbir mengesahkan akaun anda di Supabase.'
                    : 'Emel atau kata laluan salah.');
            }
            throw e;
        }
        const s = saveSession(j, email);
        let allowed = false;
        try {
            allowed = await request('/rest/v1/rpc/adalah_penyunting', { method: 'POST', body: '{}' }, s.access_token);
        } catch (e) {
            logout();
            throw e;
        }
        if (allowed !== true) {
            logout();
            throw fail('forbidden', `Akaun ${s.email} belum didaftarkan sebagai penyunting portal. Minta pentadbir menambah emel anda dalam jadual penyunting.`);
        }
        return s;
    }

    /** Baca kandungan: { version, data }. data bernilai null jika belum pernah disimpan. */
    async function read(kunci) {
        const path = `/rest/v1/kandungan?kunci=eq.${encodeURIComponent(kunci)}&select=data,versi`;
        const rows = session() ? await authed(path) : await request(path);
        if (!rows || !rows.length) throw fail('missing_row', `Baris "${kunci}" tiada dalam jadual kandungan. Jalankan supabase/schema.sql.`);
        return { version: rows[0].versi, data: rows[0].data };
    }

    /** Simpan kandungan jika versi belum berubah. Kembalikan versi baharu. */
    async function write(kunci, data, version) {
        const rows = await authed(
            `/rest/v1/kandungan?kunci=eq.${encodeURIComponent(kunci)}&versi=eq.${encodeURIComponent(version)}`,
            { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ data }) }
        );
        if (rows && rows.length) return rows[0].versi;
        // Tiada baris dikemas kini: sama ada orang lain sudah menyimpan, atau akaun ini tiada kebenaran
        const now = await read(kunci);
        if (now.version !== version) throw fail('conflict', 'Data ini baru diubah oleh orang lain.');
        throw fail('forbidden', 'Akaun anda tiada kebenaran menyunting. Minta pentadbir menambah emel anda dalam jadual penyunting.');
    }

    /**
     * Muat naik gambar ke bucket awam "gambar". Kembalikan URL awamnya.
     * Nama fail sentiasa baharu, jadi gambar lama kekal untuk versi carta terdahulu.
     */
    async function upload(path, blob) {
        try {
            await authed(`/storage/v1/object/${BUCKET}/${path}`, {
                method: 'POST',
                headers: { 'Content-Type': blob.type, 'x-upsert': 'false' },
                body: blob
            });
        } catch (e) {
            if (/bucket not found/i.test(e.message)) throw fail('no_bucket', 'Storan gambar belum disediakan. Jalankan bahagian GAMBAR PEGAWAI dalam supabase/schema.sql di SQL Editor.');
            if (/row-level security|unauthori[sz]ed|403/i.test(e.message)) throw fail('forbidden', 'Akaun anda tiada kebenaran memuat naik gambar. Pastikan emel anda dalam jadual penyunting.');
            if (/too large|exceeded|size/i.test(e.message)) throw fail('too_large', 'Gambar terlalu besar.');
            throw e;
        }
        return publicUrl(path);
    }

    const publicUrl = path => `${URL_}/storage/v1/object/public/${BUCKET}/${path}`;

    return { configured, session, login, logout, read, write, upload, publicUrl };
})();

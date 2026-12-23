/**
 * STORAN GITHUB PUSAT SEHENTI PPD LIMBANG
 *
 * Log masuk dengan token GitHub peribadi (fine-grained) yang ada kebenaran
 * "Contents: Read and write" pada repo portal ini. Setiap simpanan menjadi
 * commit dalam repo, dan GitHub Pages mengemas kini laman web dalam 1-2 minit.
 *
 * Token disimpan dalam sessionStorage sahaja: ia hilang apabila tab ditutup.
 */
const GH = (() => {
    const OWNER = 'ppdlimbang';
    const REPO = 'pusat-sehenti-ppd-limbang';
    const BRANCH = 'main';
    const KEY = 'ppd-limbang-github';
    const API = `https://api.github.com/repos/${OWNER}/${REPO}`;

    const fail = (code, message) => Object.assign(new Error(message), { code });

    function session() {
        try {
            const s = JSON.parse(sessionStorage.getItem(KEY));
            return s && s.token ? s : null;
        } catch (e) {
            return null;
        }
    }

    function logout() {
        try { sessionStorage.removeItem(KEY); } catch (e) { /* abaikan */ }
    }

    async function call(url, options = {}, token = (session() || {}).token) {
        if (!token) throw fail('not_logged_in', 'Sila log masuk dahulu.');
        let res;
        try {
            res = await fetch(url, {
                ...options,
                cache: 'no-store',
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/vnd.github+json',
                    'X-GitHub-Api-Version': '2022-11-28',
                    ...(options.body ? { 'Content-Type': 'application/json' } : {})
                }
            });
        } catch (e) {
            throw fail('network', 'Tidak dapat berhubung dengan GitHub. Semak sambungan internet.');
        }
        if (res.ok) return res.json();

        let message = '';
        try { message = (await res.json()).message || ''; } catch (e) { /* abaikan */ }
        if (res.status === 401) throw fail('bad_token', 'Token GitHub tidak sah atau sudah tamat tempoh. Sila log masuk semula.');
        if (res.status === 409 || (res.status === 422 && /sha/i.test(message))) throw fail('conflict', 'Fail ini baru diubah oleh orang lain.');
        if (res.status === 403 || res.status === 404) throw fail('forbidden', `Token ini tiada kebenaran menyunting repo ${REPO}. Pastikan token diberi akses "Contents: Read and write" pada repo ini.`);
        throw fail(`http_${res.status}`, message || `Ralat GitHub (${res.status}).`);
    }

    async function login(token) {
        token = String(token || '').trim();
        if (!token) throw fail('bad_token', 'Sila masukkan token GitHub.');
        const user = await call('https://api.github.com/user', {}, token);
        const repo = await call(API, {}, token);
        if (repo.permissions && !repo.permissions.push) {
            throw fail('forbidden', `Akaun ${user.login} tiada akses menyunting repo ${REPO}. Minta pemilik repo menambah anda sebagai collaborator.`);
        }
        const s = { token, login: user.login, name: user.name || user.login };
        sessionStorage.setItem(KEY, JSON.stringify(s));
        return s;
    }

    function encode(text) {
        const bytes = new TextEncoder().encode(text);
        let bin = '';
        for (let i = 0; i < bytes.length; i += 0x8000) {
            bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        }
        return btoa(bin);
    }

    function decode(b64) {
        const bin = atob(String(b64).replace(/\s/g, ''));
        return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
    }

    /** Baca fail terkini dari repo: { sha, text } */
    async function read(path) {
        const j = await call(`${API}/contents/${path}?ref=${BRANCH}&t=${Date.now()}`);
        return { sha: j.sha, text: decode(j.content) };
    }

    /** Tulis fail ke repo sebagai satu commit. Kembalikan sha baharu. */
    async function write(path, text, sha, message) {
        const s = session();
        const j = await call(`${API}/contents/${path}`, {
            method: 'PUT',
            body: JSON.stringify({
                message: `${message}\n\nDikemas kini melalui portal oleh ${s ? s.login : 'pegawai'}.`,
                content: encode(text),
                sha,
                branch: BRANCH
            })
        });
        return j.content.sha;
    }

    return { session, login, logout, read, write, REPO };
})();

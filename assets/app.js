// Setiap halaman HTML menetapkan tabnya melalui <body data-tab="...">
let activeTabId = document.body.dataset.tab || 'laman-utama';
let isNavigating = false;
let isLoggedIn = false;
let currentUser = '';


/**
 * Pemetaan warna Tailwind secara eksplisit supaya tidak digugurkan oleh CDN JIT
 */
const COLOR_STYLES = {
    blue:    { bg: 'bg-blue-50',    text: 'text-blue-700',    border: 'border-blue-200',    badge: 'bg-blue-600 text-white',    banner: 'from-navy-900 to-blue-800' },
    indigo:  { bg: 'bg-indigo-50',  text: 'text-indigo-700',  border: 'border-indigo-200',  badge: 'bg-indigo-600 text-white',  banner: 'from-indigo-900 to-blue-900' },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', badge: 'bg-emerald-600 text-white', banner: 'from-emerald-900 to-teal-800' },
    sky:     { bg: 'bg-sky-50',     text: 'text-sky-700',     border: 'border-sky-200',     badge: 'bg-sky-600 text-white',     banner: 'from-sky-900 to-blue-800' },
    amber:   { bg: 'bg-amber-50',   text: 'text-amber-700',   border: 'border-amber-200',   badge: 'bg-amber-600 text-white',   banner: 'from-amber-800 to-orange-800' },
    rose:    { bg: 'bg-rose-50',    text: 'text-rose-700',    border: 'border-rose-200',    badge: 'bg-rose-600 text-white',    banner: 'from-rose-900 to-red-800' },
    purple:  { bg: 'bg-purple-50',  text: 'text-purple-700',  border: 'border-purple-200',  badge: 'bg-purple-600 text-white',  banner: 'from-purple-900 to-indigo-900' },
    slate:   { bg: 'bg-slate-100',  text: 'text-slate-700',   border: 'border-slate-300',   badge: 'bg-slate-700 text-white',   banner: 'from-slate-800 to-navy-900' },
    cyan:    { bg: 'bg-cyan-50',    text: 'text-cyan-700',    border: 'border-cyan-200',    badge: 'bg-cyan-600 text-white',    banner: 'from-cyan-900 to-blue-900' }
};

/**
 * Tab Carta Organisasi: bukan sektor, jadi disimpan di luar SECTORS_DATA.
 * Carta dipaparkan oleh carta.html; data pegawai dalam assets/carta-data.js.
 */
const CHART_PAGE = {
    id: 'carta-organisasi',
    title: 'Carta Organisasi',
    shortTitle: 'Carta Organisasi',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4"/>`
};

/**
 * Bahagian carta (carta.html#...) bagi setiap tab sektor yang ada dalam carta
 */
const CHART_SECTION = {
    'sektor-perancangan': 'sektor-perancangan',
    'sektor-pembelajaran': 'sektor-pembelajaran',
    'sektor-pengurusan-sekolah': 'sektor-pengurusan-sekolah',
    'sektor-pembangunan-murid': 'sektor-pembangunan-murid',
    'sektor-pentaksiran-peperiksaan': 'sektor-pentaksiran-dan-peperiksaan',
    'sektor-psikologi-kaunseling': 'sektor-psikologi-dan-kaunseling',
    'sektor-pengurusan': 'sektor-pengurusan',
    'ptis': 'pasukan-teknikal-ict-sekolah-ptis'
};

/**
 * Inisialisasi halaman apabila DOM selesai dimuatkan
 */
document.addEventListener('DOMContentLoaded', () => {
    updateLiveClock();
    setInterval(updateLiveClock, 60000);
    
    // Pautan lama (cth: index.html#ptis) dibawa ke halaman sektor yang betul
    const hash = window.location.hash.replace('#', '');
    if (hash !== activeTabId && SECTORS_DATA.some(s => s.id === hash)) {
        window.location.replace(pageUrl(hash));
        return;
    }

    loadSession();
    updateAuthUI();
    renderNavigation();
    renderActiveTab();
    showPendingToast();

    // Pastikan tab aktif di bar mudah alih kelihatan dalam skrin
    const strip = document.getElementById('mobile-tab-strip');
    const activeStripBtn = document.getElementById(`strip-${activeTabId}`);
    if (activeStripBtn) {
        strip.scrollLeft = activeStripBtn.offsetLeft - (strip.clientWidth - activeStripBtn.offsetWidth) / 2;
    }

    // Tutup dropdown carian jika klik di luar kawasan
    document.addEventListener('click', (e) => {
        const searchInput = document.getElementById('global-search');
        const searchResults = document.getElementById('search-results');
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.add('hidden');
        }
    });
});

/**
 * Kemas kini tarikh dan masa tempatan dalam Bahasa Melayu
 */
function updateLiveClock() {
    const now = new Date();
    const days = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
    
    const dayName = days[now.getDay()];
    const dateStr = `${dayName}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    
    let hours = now.getHours();
    const mins = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PTG' : 'PG';
    hours = hours % 12 || 12;

    const el = document.getElementById('live-datetime');
    if (el) el.textContent = `${dateStr} • ${hours}:${mins} ${ampm}`;

    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = now.getFullYear();
}

/**
 * Menjana butang navigasi tab untuk Desktop (Sidebar), Bar Mudah Alih, dan Drawer Mudah Alih
 */
function renderNavigation() {
    const desktopNav = document.getElementById('desktop-tab-nav');
    const mobileStrip = document.getElementById('mobile-tab-strip');
    const mobileDrawer = document.getElementById('mobile-drawer-links');

    desktopNav.innerHTML = '';
    mobileStrip.innerHTML = '';
    mobileDrawer.innerHTML = '';

    // Carta Organisasi diletakkan terus selepas Laman Utama
    const navItems = SECTORS_DATA.flatMap(s => s.isHome ? [s, CHART_PAGE] : [s]);

    navItems.forEach(sector => {
        const isActive = sector.id === activeTabId;

        // 1. Butang Sidebar Desktop
        const btnDesktop = document.createElement('a');
        btnDesktop.href = pageUrl(sector.id);
        if (isActive) btnDesktop.setAttribute('aria-current', 'page');
        btnDesktop.className = `w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm font-medium transition-all ${
            isActive 
            ? 'bg-navy-900 text-white shadow-md' 
            : 'text-slate-600 hover:bg-slate-100 hover:text-navy-900'
        }`;
        btnDesktop.innerHTML = `
            <svg class="w-5 h-5 shrink-0 ${isActive ? 'text-gold-400' : 'text-slate-400'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">${sector.icon}</svg>
            <span class="truncate">${sector.title}</span>
        `;
        desktopNav.appendChild(btnDesktop);

        // 2. Pil Tab Bar Mudah Alih (Skrol Mendatar)
        const btnStrip = document.createElement('a');
        btnStrip.id = `strip-${sector.id}`;
        btnStrip.href = pageUrl(sector.id);
        if (isActive) btnStrip.setAttribute('aria-current', 'page');
        btnStrip.className = `shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
            isActive
            ? 'bg-gold-500 text-navy-950 shadow'
            : 'bg-white/10 text-slate-200 hover:bg-white/20'
        }`;
        btnStrip.textContent = sector.shortTitle;
        mobileStrip.appendChild(btnStrip);

        // 3. Senarai Drawer Mudah Alih
        const btnDrawer = document.createElement('a');
        btnDrawer.href = pageUrl(sector.id);
        if (isActive) btnDrawer.setAttribute('aria-current', 'page');
        btnDrawer.className = `w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-left text-sm font-medium transition-all ${
            isActive
            ? 'bg-navy-900 text-white'
            : 'text-slate-700 hover:bg-slate-100'
        }`;
        btnDrawer.innerHTML = `
            <svg class="w-5 h-5 shrink-0 ${isActive ? 'text-gold-400' : 'text-slate-400'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">${sector.icon}</svg>
            <span>${sector.title}</span>
        `;
        mobileDrawer.appendChild(btnDrawer);
    });
}

/**
 * Nama fail HTML bagi setiap tab
 */
function pageUrl(tabId) {
    return tabId === 'laman-utama' ? 'index.html' : `${tabId}.html`;
}

/**
 * Pergi ke halaman tab; jika sudah berada di halaman itu, papar semula kandungannya
 */
function switchTab(tabId) {
    if (tabId === activeTabId) {
        renderActiveTab();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    isNavigating = true;
    window.location.href = pageUrl(tabId);
}

/**
 * Log masuk menggunakan token GitHub (assets/github-store.js).
 * Data portal disimpan dalam assets/data.js di repo; setiap perubahan ialah satu commit.
 */
const TOAST_KEY = 'ppd-limbang-toast';
const PORTAL_DATA_PATH = 'assets/data.js';

function loadSession() {
    const s = GH.session();
    isLoggedIn = !!s;
    currentUser = s ? s.login : '';
    // Pegawai yang log masuk melihat data terkini dari repo, walaupun GitHub Pages belum siap dikemas kini
    if (isLoggedIn) {
        syncPortalData().then(renderActiveTab).catch(handleGitHubError);
    }
}

/** Baca data.js dari teks fail tanpa mengubah data halaman */
function parsePortalData(text) {
    return new Function(`${text}\nreturn { SECTORS_DATA, ANNOUNCEMENTS, STATS_DATA };`)();
}

function serializePortalData(d) {
    const json = v => JSON.stringify(v, null, 4);
    return `/**
 * DATA PUSAT SEHENTI PPD LIMBANG
 * Fail ini dikemas kini melalui panel Kemaskini Data di portal (log masuk GitHub).
 * Boleh juga disunting terus di GitHub: pastikan formatnya kekal sah.
 */
const SECTORS_DATA = ${json(d.SECTORS_DATA)};

// Pengumuman Terkini untuk Laman Utama
const ANNOUNCEMENTS = ${json(d.ANNOUNCEMENTS)};

// Data statistik Laman Utama
const STATS_DATA = ${json(d.STATS_DATA)};
`;
}

/** Gantikan data halaman dengan data yang diberi */
function applyPortalData(d) {
    d.SECTORS_DATA.forEach(fresh => {
        const sector = SECTORS_DATA.find(s => s.id === fresh.id);
        if (sector) Object.assign(sector, fresh);
    });
    ANNOUNCEMENTS.splice(0, ANNOUNCEMENTS.length, ...d.ANNOUNCEMENTS);
    Object.assign(STATS_DATA, d.STATS_DATA);
}

async function syncPortalData() {
    const { text } = await GH.read(PORTAL_DATA_PATH);
    applyPortalData(parsePortalData(text));
}

/**
 * Simpan satu perubahan ke repo. mutate(data) mengubah salinan terkini data.js,
 * jadi perubahan orang lain yang baru disimpan tidak tertimpa.
 */
let savingPortal = false;
async function commitPortalChange(mutate, message) {
    if (savingPortal) {
        showToast('Simpanan sebelum ini masih berjalan. Sila tunggu sebentar.', 'info');
        return false;
    }
    savingPortal = true;
    showToast('Menyimpan ke laman web…', 'info');
    try {
        for (let attempt = 0; ; attempt++) {
            const { sha, text } = await GH.read(PORTAL_DATA_PATH);
            const fresh = parsePortalData(text);
            if (mutate(fresh) === false) throw Object.assign(new Error('Item ini sudah tiada. Mungkin telah dipadam oleh orang lain.'), { code: 'missing' });
            try {
                await GH.write(PORTAL_DATA_PATH, serializePortalData(fresh), sha, message);
                applyPortalData(fresh);
                showToast('Disimpan. Laman web awam akan dikemas kini dalam 1–2 minit.', 'success');
                return true;
            } catch (err) {
                if (err.code === 'conflict' && attempt < 2) continue;
                throw err;
            }
        }
    } catch (err) {
        handleGitHubError(err);
        return false;
    } finally {
        savingPortal = false;
    }
}

function handleGitHubError(err) {
    if (err && err.code === 'bad_token') {
        GH.logout();
        isLoggedIn = false;
        currentUser = '';
        updateAuthUI();
        renderActiveTab();
    }
    showToast((err && err.message) || 'Gagal menyimpan ke GitHub.', 'error');
}

function showPendingToast() {
    try {
        const pending = JSON.parse(sessionStorage.getItem(TOAST_KEY));
        sessionStorage.removeItem(TOAST_KEY);
        if (pending) showToast(pending.message, pending.type);
    } catch (err) {
        // Abaikan jika pelayar menyekat storan
    }
}

/**
 * Memaparkan kandungan bagi tab yang sedang dipilih
 */
function renderActiveTab() {
    const container = document.getElementById('tab-content-container');
    const sector = SECTORS_DATA.find(s => s.id === activeTabId) || SECTORS_DATA[0];

    // Reset animasi
    container.classList.remove('tab-animate');
    void container.offsetWidth; // trigger reflow
    container.classList.add('tab-animate');

    if (activeTabId === CHART_PAGE.id) {
        container.innerHTML = buildChartContent();
    } else if (sector.isHome) {
        container.innerHTML = buildHomeContent();
    } else {
        container.innerHTML = buildSectorContent(sector);
    }
}

/**
 * Membina templat HTML bagi tab Carta Organisasi.
 * ?sektor=<id tab sektor> membuka carta pada sektor itu sahaja.
 */
function buildChartContent() {
    const wanted = new URLSearchParams(window.location.search).get('sektor');
    const section = CHART_SECTION[wanted] || '';
    const src = `carta.html${section ? '#' + section : ''}`;

    return `
        <!-- Breadcrumb -->
        <div class="flex items-center gap-2 text-xs text-slate-500 mb-4">
            <button onclick="switchTab('laman-utama')" class="hover:text-blue-700 font-medium">Laman Utama</button>
            <span>/</span>
            <span class="font-semibold text-slate-800">Carta Organisasi</span>
        </div>

        <!-- Banner -->
        <section class="rounded-3xl bg-gradient-to-r from-navy-900 to-blue-800 text-white p-6 sm:p-8 shadow-lg mb-6">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div class="max-w-2xl">
                    <span class="text-xs text-slate-200 font-medium">Pejabat Pendidikan Daerah Limbang</span>
                    <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2">Carta Organisasi</h2>
                    <p class="mt-2 text-sm text-slate-200 leading-relaxed">Kenali pegawai di setiap sektor dan unit PPD Limbang. Pilih satu sektor atau cari nama, jawatan dan unit untuk mengetahui pegawai yang boleh dihubungi.</p>
                </div>
                <a href="${src}" target="_blank" rel="noopener" class="shrink-0 w-full sm:w-auto px-5 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/></svg>
                    <span>Buka Skrin Penuh</span>
                </a>
            </div>
        </section>

        ${isLoggedIn ? `
            <div class="mb-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                <p class="text-sm font-semibold text-emerald-900">Mod sunting aktif (${currentUser}). Klik mana-mana kad dalam carta untuk menyunting, atau tekan Tambah. Tekan <strong>Simpan</strong> dalam carta untuk menyiarkan perubahan.</p>
            </div>
        ` : ''}

        <!-- Carta: baca sahaja untuk pelawat, boleh disunting selepas log masuk -->
        <section class="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
            <iframe data-carta src="${src}" title="Carta Organisasi Pejabat Pendidikan Daerah Limbang" class="block w-full border-0" style="height: max(560px, calc(100vh - 180px));" loading="lazy"></iframe>
        </section>
    `;
}

/**
 * Membina templat HTML bagi Laman Utama
 */
function buildHomeContent() {
    const sectorCardsHtml = SECTORS_DATA.filter(s => !s.isHome).map(s => {
        const st = COLOR_STYLES[s.color] || COLOR_STYLES.blue;
        return `
            <button onclick="switchTab('${s.id}')" class="group text-left bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between h-full">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <div class="w-10 h-10 rounded-xl ${st.bg} ${st.text} flex items-center justify-center shrink-0">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">${s.icon}</svg>
                        </div>
                        <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${st.bg} ${st.text}">${s.badge}</span>
                    </div>
                    <h4 class="font-bold text-slate-900 group-hover:text-blue-700 text-sm transition-colors">${s.title}</h4>
                    <p class="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">${s.tagline}</p>
                </div>
                <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-700">
                    <span>${s.services.length} Perkhidmatan</span>
                    <span class="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </div>
            </button>
        `;
    }).join('');

    const announcementsHtml = ANNOUNCEMENTS.map((a, idx) => `
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200/70 hover:bg-white hover:shadow-sm transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
                <div class="flex flex-wrap items-center gap-2 mb-1">
                    <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-navy-900 text-gold-400">${a.date}</span>
                    <span class="text-xs font-semibold text-blue-700">${a.sector}</span>
                </div>
                <h4 class="font-semibold text-slate-900 text-sm">${a.title}</h4>
                <p class="text-xs text-slate-600 mt-1">${a.summary}</p>
            </div>
            <div class="flex items-center gap-2 shrink-0 self-start sm:self-center">
                <button onclick="switchTab('${a.tabId}')" class="px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:border-blue-500 hover:text-blue-700 text-xs font-semibold transition-colors">
                    Lihat Sektor
                </button>
                ${isLoggedIn ? `
                    <button onclick="deleteAnnouncement(${idx})" title="Padam Hebahan" class="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                ` : ''}
            </div>
        </div>
    `).join('');

    const adminBannerHtml = isLoggedIn ? `
        <div class="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2.5">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <p class="text-sm font-semibold text-emerald-900">Mod Kemaskini Aktif (${currentUser}) — Perubahan disimpan terus ke laman web dan dipaparkan kepada awam dalam 1–2 minit.</p>
            </div>
            <div class="flex flex-wrap gap-2">
                <button onclick="switchTab('carta-organisasi')" class="px-4 py-2 rounded-xl bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-800 text-xs font-bold shadow-sm transition-colors">
                    Sunting Carta Organisasi
                </button>
                <button onclick="openUpdateModal('pengumuman')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-colors">
                    + Tambah / Kemaskini Data
                </button>
            </div>
        </div>
    ` : '';

    return `
        ${adminBannerHtml}
        <!-- Banner Selamat Datang -->
        <section class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-blue-900 text-white p-6 sm:p-8 shadow-lg mb-6">
            <div class="relative z-10 max-w-2xl">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-400/30 text-gold-400 text-xs font-semibold mb-4">
                    <span class="w-2 h-2 rounded-full bg-gold-400 animate-pulse"></span>
                    Gerbang Digital Rasmi Daerah Limbang
                </span>
                <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                    Selamat Datang ke Pusat Sehenti Pejabat Pendidikan Daerah Limbang
                </h2>
                <p class="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                    Akses pantas semua perkhidmatan, pautan sistem KPM, borang rasmi, dan maklumat terkini merentas 8 sektor utama di bawah satu bumbung digital.
                </p>
                <div class="mt-6 flex flex-wrap gap-3">
                    <button onclick="switchTab('sektor-pembelajaran')" class="px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm shadow transition-all">
                        Terokai Sektor Pembelajaran
                    </button>
                    <button onclick="switchTab('carta-organisasi')" class="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-all">
                        Lihat Carta Organisasi
                    </button>
                    <button onclick="openModal('aduan')" class="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-all">
                        Hubungi Meja Bantuan
                    </button>
                </div>
            </div>
            <!-- Hiasan Latar Abstrak -->
            <div class="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-blue-500/20 blur-3xl pointer-events-none"></div>
            <div class="absolute right-8 top-8 w-32 h-32 rounded-full bg-gold-400/10 blur-2xl pointer-events-none"></div>
        </section>

        <!-- Kad Statistik Ringkas Daerah -->
        <section class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
            <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
                <p class="text-xs font-medium text-slate-500">Sekolah Rendah</p>
                <p class="text-2xl font-extrabold text-navy-900 mt-1">${STATS_DATA.sekolahRendah}</p>
                <p class="text-[11px] text-emerald-600 font-medium mt-0.5">SK & SJK Daerah Limbang</p>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
                <p class="text-xs font-medium text-slate-500">Sekolah Menengah</p>
                <p class="text-2xl font-extrabold text-navy-900 mt-1">${STATS_DATA.sekolahMenengah}</p>
                <p class="text-[11px] text-blue-600 font-medium mt-0.5">SMK & Kolej Vokasional</p>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
                <p class="text-xs font-medium text-slate-500">Sektor & Unit</p>
                <p class="text-2xl font-extrabold text-navy-900 mt-1">${STATS_DATA.sektorUnit}</p>
                <p class="text-[11px] text-amber-600 font-medium mt-0.5">Perkhidmatan Bersepadu</p>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
                <p class="text-xs font-medium text-slate-500">Sokongan Digital</p>
                <p class="text-2xl font-extrabold text-navy-900 mt-1">24/7</p>
                <p class="text-[11px] text-cyan-600 font-medium mt-0.5">Akses Portal Sehenti</p>
            </div>
        </section>

        <!-- Direktori Pantas Semua Sektor -->
        <section class="mb-8">
            <div class="flex items-center justify-between mb-4">
                <div>
                    <h3 class="text-lg font-bold text-slate-900">Direktori Sektor PPD Limbang</h3>
                    <p class="text-xs text-slate-500">Pilih mana-mana sektor di bawah untuk melihat perkhidmatan dan muat turun dokumen.</p>
                </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                ${sectorCardsHtml}
            </div>
        </section>

        <!-- Pengumuman & Hebahan Terkini -->
        <section class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-6">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <svg class="w-5 h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/></svg>
                    Hebahan & Pengumuman Terkini
                </h3>
                ${isLoggedIn ? `
                    <button onclick="openUpdateModal('pengumuman')" class="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold transition-colors">
                        + Tambah Hebahan
                    </button>
                ` : ''}
            </div>
            <div class="space-y-3">
                ${announcementsHtml}
            </div>
        </section>
    `;
}

/**
 * Membina templat HTML bagi setiap Sektor dan PTIS
 */
function buildSectorContent(sector) {
    const st = COLOR_STYLES[sector.color] || COLOR_STYLES.blue;

    const unitsHtml = sector.units.map(u => `
        <li class="flex items-start gap-2.5 text-sm text-slate-700">
            <svg class="w-4 h-4 ${st.text} shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
            <span>${u}</span>
        </li>
    `).join('');

    const servicesHtml = sector.services.map((srv, idx) => {
        const safeName = srv.name.replace(/'/g, "\\'");
        const actionAttr = srv.action 
            ? `onclick="${srv.action}"` 
            : (srv.url && srv.url !== '#' 
                ? `onclick="window.open('${srv.url}', '_blank', 'noopener')"` 
                : `onclick="showToast('Membuka pautan: ${safeName} (Simulasi Portal)', 'info')"`);

        return `
            <div class="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${st.bg} ${st.text}">${srv.tag}</span>
                        <div class="flex items-center gap-1.5">
                            ${isLoggedIn ? `
                                <button onclick="deleteService('${sector.id}', ${idx})" title="Padam Perkhidmatan" class="p-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors">
                                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                </button>
                            ` : ''}
                            <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                        </div>
                    </div>
                    <h4 class="font-bold text-slate-900 text-base">${srv.name}</h4>
                    <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">${srv.desc}</p>
                </div>
                <button ${actionAttr} class="mt-4 w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-navy-900 hover:text-white text-slate-700 text-xs font-semibold border border-slate-200 transition-colors flex items-center justify-center gap-1.5">
                    <span>Akses Perkhidmatan</span>
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </button>
            </div>
        `;
    }).join('');

    const downloadsHtml = sector.downloads.map((doc, idx) => {
        const safeTitle = doc.title.replace(/'/g, "\\'");
        return `
            <div class="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 hover:bg-white transition-colors">
                <div class="flex items-center gap-3 min-w-0">
                    <div class="w-9 h-9 rounded-lg ${st.bg} ${st.text} flex items-center justify-center shrink-0">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                    </div>
                    <div class="min-w-0">
                        <p class="text-sm font-semibold text-slate-800 truncate">${doc.title}</p>
                        <p class="text-xs text-slate-500">${doc.size}</p>
                    </div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button onclick="showToast('Memuat turun: ${safeTitle}', 'success')" class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-navy-900 hover:text-white hover:border-navy-900 text-xs font-semibold text-slate-700 transition-colors">
                        Muat Turun
                    </button>
                    ${isLoggedIn ? `
                        <button onclick="deleteDownload('${sector.id}', ${idx})" title="Padam Dokumen" class="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition-colors">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');

    return `
        <!-- Breadcrumb -->
        <div class="flex items-center justify-between gap-2 text-xs text-slate-500 mb-4">
            <div class="flex items-center gap-2">
                <button onclick="switchTab('laman-utama')" class="hover:text-blue-700 font-medium">Laman Utama</button>
                <span>/</span>
                <span class="font-semibold text-slate-800">${sector.title}</span>
            </div>
            ${isLoggedIn ? `
                <button onclick="openUpdateModal('perkhidmatan', '${sector.id}')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-colors shadow-sm">
                    + Kemaskini Data Sektor Ini
                </button>
            ` : ''}
        </div>

        <!-- Banner Sektor -->
        <section class="rounded-3xl bg-gradient-to-r ${st.banner} text-white p-6 sm:p-8 shadow-lg mb-6 relative overflow-hidden">
            <div class="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div class="max-w-2xl">
                    <div class="flex items-center gap-2.5 mb-3">
                        <span class="px-2.5 py-1 rounded-lg bg-white/15 border border-white/20 text-xs font-bold tracking-wider">${sector.badge}</span>
                        <span class="text-xs text-slate-200 font-medium">Pejabat Pendidikan Daerah Limbang</span>
                    </div>
                    <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">${sector.title}</h2>
                    <p class="mt-2 text-sm text-slate-200 leading-relaxed">${sector.description}</p>
                </div>
                <div class="shrink-0 flex flex-col gap-2">
                    <button onclick="openModal('aduan', '${sector.title}')" class="w-full sm:w-auto px-5 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                        <span>Hubungi Sektor Ini</span>
                    </button>
                    ${CHART_SECTION[sector.id] ? `
                        <a href="${pageUrl(CHART_PAGE.id)}?sektor=${sector.id}" class="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">${CHART_PAGE.icon}</svg>
                            <span>Pegawai Sektor Ini</span>
                        </a>
                    ` : ''}
                </div>
            </div>
        </section>

        <!-- Pautan Perkhidmatan & Sistem Utama -->
        <section class="mb-6">
            <div class="flex items-center justify-between mb-3">
                <h3 class="text-lg font-bold text-slate-900">Perkhidmatan & Pautan Pantas</h3>
                ${isLoggedIn ? `
                    <button onclick="openUpdateModal('perkhidmatan', '${sector.id}')" class="text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                        + Tambah Perkhidmatan
                    </button>
                ` : ''}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                ${servicesHtml}
            </div>
        </section>

        <!-- Bahagian Unit & Muat Turun Dokumen -->
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <!-- Senarai Unit -->
            <section class="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
                <h3 class="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <svg class="w-5 h-5 ${st.text}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
                    Unit & Bidang Tugas
                </h3>
                <ul class="space-y-3">
                    ${unitsHtml}
                </ul>
            </section>

            <!-- Muat Turun Borang & Dokumen -->
            <section class="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
                <div class="flex items-center justify-between mb-3">
                    <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
                        <svg class="w-5 h-5 ${st.text}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                        Muat Turun Borang & Rujukan
                    </h3>
                    ${isLoggedIn ? `
                        <button onclick="openUpdateModal('dokumen', '${sector.id}')" class="text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                            + Tambah Dokumen
                        </button>
                    ` : ''}
                </div>
                <div class="space-y-2.5">
                    ${downloadsHtml}
                </div>
            </section>
        </div>
    `;
}

/**
 * Fungsi Carian Global merentas semua sektor, perkhidmatan, unit, dan dokumen
 */
function handleSearch(query) {
    const resultsBox = document.getElementById('search-results');
    const q = query.trim().toLowerCase();

    if (q.length < 2) {
        resultsBox.classList.add('hidden');
        return;
    }

    const matches = [];
    if (['carta organisasi', 'pegawai', 'kakitangan', 'staf'].some(k => (q.length >= 3 && k.includes(q)) || q.includes(k))) {
        matches.push({ title: CHART_PAGE.title, sub: 'Senarai pegawai mengikut sektor dan unit', tabId: CHART_PAGE.id });
    }
    SECTORS_DATA.forEach(s => {
        if (s.isHome) return;
        // Padanan nama sektor
        if (s.title.toLowerCase().includes(q) || s.tagline.toLowerCase().includes(q)) {
            matches.push({ title: s.title, sub: 'Tab Sektor Utama', tabId: s.id });
        }
        // Padanan perkhidmatan
        s.services.forEach(srv => {
            if (srv.name.toLowerCase().includes(q) || srv.desc.toLowerCase().includes(q)) {
                matches.push({ title: srv.name, sub: s.title, tabId: s.id });
            }
        });
        // Padanan dokumen muat turun
        s.downloads.forEach(doc => {
            if (doc.title.toLowerCase().includes(q)) {
                matches.push({ title: doc.title, sub: `Dokumen • ${s.title}`, tabId: s.id });
            }
        });
    });

    if (matches.length === 0) {
        resultsBox.innerHTML = `<div class="p-4 text-xs text-slate-500 text-center">Tiada padanan ditemui untuk "<strong>${query}</strong>".</div>`;
    } else {
        resultsBox.innerHTML = matches.slice(0, 8).map(m => `
            <button onclick="selectSearchResult('${m.tabId}')" class="w-full text-left px-4 py-3 hover:bg-blue-50 transition-colors flex items-center justify-between gap-2">
                <div>
                    <p class="text-sm font-semibold text-slate-800">${m.title}</p>
                    <p class="text-xs text-slate-500">${m.sub}</p>
                </div>
                <svg class="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
            </button>
        `).join('');
    }

    resultsBox.classList.remove('hidden');
}

function selectSearchResult(tabId) {
    document.getElementById('search-results').classList.add('hidden');
    document.getElementById('global-search').value = '';
    switchTab(tabId);
}

/**
 * Kawalan Drawer Menu Mudah Alih
 */
function toggleMobileMenu() {
    const drawer = document.getElementById('mobile-drawer');
    drawer.classList.toggle('hidden');
}

/**
 * Kawalan Modal Borang Interaktif (Meja Bantuan / Kaunseling / PTIS)
 */
function openModal(type = 'aduan', preselectedSector = null) {
    const modal = document.getElementById('service-modal');
    const title = document.getElementById('modal-title');
    const desc = document.getElementById('modal-desc');
    const sectorSelect = document.getElementById('modal-sector');

    if (type === 'kaunseling') {
        title.textContent = 'Tempahan Sesi Kaunseling (Sulit)';
        desc.textContent = 'Segala maklumat yang dikongsikan adalah sulit di bawah etika profesional Sektor Psikologi dan Kaunseling PPD Limbang.';
        sectorSelect.value = 'Sektor Psikologi dan Kaunseling';
    } else if (type === 'ptis') {
        title.textContent = 'Tiket Meja Bantuan ICT (PTIS)';
        desc.textContent = 'Laporkan kerosakan perkakasan ICT, gangguan rangkaian, atau permohonan bantuan akaun DELIMa sekolah.';
        sectorSelect.value = 'PTIS';
    } else {
        title.textContent = 'Meja Bantuan & Pertanyaan PPD Limbang';
        desc.textContent = 'Sila lengkapkan maklumat di bawah.';
        if (preselectedSector) {
            sectorSelect.value = preselectedSector;
        }
    }

    modal.classList.remove('hidden');
}

function closeModal() {
    document.getElementById('service-modal').classList.add('hidden');
    document.getElementById('modal-form').reset();
}

function handleFormSubmit(event) {
    event.preventDefault();
    // TODO: sambungkan ke pelayan. Buat masa ini tiada data dihantar, jadi jangan papar mesej kejayaan.
    showToast('Permohonan TIDAK dihantar kerana borang ini belum aktif. Sila hubungi 085-211145.', 'info');
}

/**
 * ==================== LOGIK LOG MASUK & PANEL KEMASKINI DATA ====================
 */
function openLoginModal() {
    document.getElementById('login-error').classList.add('hidden');
    document.getElementById('login-modal').classList.remove('hidden');
    setTimeout(() => document.getElementById('login-token').focus(), 100);
}

function closeLoginModal() {
    document.getElementById('login-modal').classList.add('hidden');
    document.getElementById('login-form').reset();
}

async function handleLoginSubmit(event) {
    event.preventDefault();
    const errorBox = document.getElementById('login-error');
    const submitBtn = document.getElementById('login-submit');
    errorBox.classList.add('hidden');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Menyemak…';
    try {
        const s = await GH.login(document.getElementById('login-token').value);
        isLoggedIn = true;
        currentUser = s.login;
        closeLoginModal();
        updateAuthUI();
        await syncPortalData().catch(handleGitHubError);
        renderActiveTab();
        showToast(`Selamat datang, ${s.name}! Perubahan anda akan disimpan terus ke laman web.`, 'success');
    } catch (err) {
        errorBox.textContent = err.message || 'Log masuk gagal. Sila cuba lagi.';
        errorBox.classList.remove('hidden');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Log Masuk';
    }
}

function logoutUser() {
    // Carta organisasi dalam iframe mungkin ada perubahan yang belum disimpan
    const chartFrame = document.querySelector('iframe[data-carta]');
    try {
        if (chartFrame && chartFrame.contentWindow.cartaHasUnsavedChanges &&
            chartFrame.contentWindow.cartaHasUnsavedChanges() &&
            !confirm('Perubahan carta organisasi belum disimpan dan akan hilang. Log keluar juga?')) {
            return;
        }
    } catch (err) {
        // Abaikan jika iframe tidak boleh dibaca
    }
    GH.logout();
    isLoggedIn = false;
    currentUser = '';
    updateAuthUI();
    renderActiveTab();
    showToast('Anda telah berjaya log keluar.', 'info');
}

function updateAuthUI() {
    const btnLogin = document.getElementById('btn-login');
    const loggedInControls = document.getElementById('logged-in-controls');
    const mobileAuthBtn = document.getElementById('mobile-auth-btn');

    if (isLoggedIn) {
        btnLogin.classList.add('hidden');
        loggedInControls.classList.remove('hidden');
        loggedInControls.classList.add('flex');
        if (mobileAuthBtn) mobileAuthBtn.innerHTML = '<span>Kemaskini Data Portal</span>';
    } else {
        btnLogin.classList.remove('hidden');
        loggedInControls.classList.add('hidden');
        loggedInControls.classList.remove('flex');
        if (mobileAuthBtn) mobileAuthBtn.innerHTML = '<span>Log Masuk Pentadbir</span>';
    }
}

function openUpdateModal(defaultType = 'pengumuman', defaultSectorId = null) {
    if (!isLoggedIn) {
        openLoginModal();
        return;
    }
    document.getElementById('active-user-label').textContent = currentUser;
    
    // Isi nilai semasa statistik
    document.getElementById('upd-stat-sr').value = STATS_DATA.sekolahRendah;
    document.getElementById('upd-stat-sm').value = STATS_DATA.sekolahMenengah;
    document.getElementById('upd-stat-sektor').value = STATS_DATA.sektorUnit;

    // Isi tarikh hari ini secara automatik untuk pengumuman
    const now = new Date();
    const monthsShort = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
    document.getElementById('upd-ann-date').value = `${now.getDate()} ${monthsShort[now.getMonth()]} ${now.getFullYear()}`;

    // Pilih sektor aktif secara automatik jika berada dalam tab sektor
    const onSectorTab = SECTORS_DATA.some(s => s.id === activeTabId && !s.isHome);
    const targetSector = defaultSectorId || (onSectorTab ? activeTabId : 'sektor-perancangan');
    document.getElementById('upd-sector-select').value = targetSector;

    switchUpdateFormType(defaultType);
    document.getElementById('update-data-modal').classList.remove('hidden');
}

function closeUpdateModal() {
    document.getElementById('update-data-modal').classList.add('hidden');
    document.getElementById('update-data-form').reset();
}

function switchUpdateFormType(type) {
    document.getElementById('upd-type').value = type;

    // Kemaskini gaya butang tab dalam modal
    document.querySelectorAll('.upd-type-btn').forEach(btn => {
        btn.className = 'upd-type-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-white text-slate-600 border border-slate-200 hover:bg-slate-100';
    });
    const activeBtn = document.getElementById(`upd-tab-${type}`);
    if (activeBtn) {
        activeBtn.className = 'upd-type-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-navy-900 text-white';
    }

    // Papar/sembunyi medan borang berkaitan
    ['pengumuman', 'perkhidmatan', 'dokumen', 'statistik'].forEach(t => {
        document.getElementById(`fields-${t}`).classList.toggle('hidden', t !== type);
    });
    document.getElementById('upd-sector-group').classList.toggle('hidden', type === 'statistik');
}

async function handleUpdateDataSubmit(event) {
    event.preventDefault();
    const type = document.getElementById('upd-type').value;
    const sectorId = document.getElementById('upd-sector-select').value;
    const sectorObj = SECTORS_DATA.find(s => s.id === sectorId);
    const submitBtn = event.submitter || document.querySelector('#update-data-form button[type="submit"]');

    let mutate, message, afterTab;

    if (type === 'pengumuman') {
        const title = document.getElementById('upd-ann-title').value.trim();
        const date = document.getElementById('upd-ann-date').value.trim() || 'Terkini';
        const summary = document.getElementById('upd-ann-summary').value.trim();
        if (!title || !summary) {
            showToast('Sila lengkapkan tajuk dan ringkasan hebahan.', 'info');
            return;
        }
        const item = { date, sector: sectorObj ? sectorObj.title : 'PPD Limbang', tabId: sectorId, title, summary };
        mutate = d => { d.ANNOUNCEMENTS.unshift(item); };
        message = `Tambah hebahan: ${title}`;
        afterTab = 'laman-utama';
    }
    else if (type === 'perkhidmatan') {
        const name = document.getElementById('upd-srv-name').value.trim();
        const tag = document.getElementById('upd-srv-tag').value.trim() || 'Baharu';
        const url = document.getElementById('upd-srv-url').value.trim() || '#';
        const desc = document.getElementById('upd-srv-desc').value.trim();
        if (!name || !desc) {
            showToast('Sila lengkapkan nama perkhidmatan dan penerangan.', 'info');
            return;
        }
        if (!sectorObj) return;
        mutate = d => {
            const s = d.SECTORS_DATA.find(x => x.id === sectorId);
            if (!s) return false;
            s.services.unshift({ name, desc, tag, url });
        };
        message = `Tambah perkhidmatan di ${sectorObj.title}: ${name}`;
        afterTab = sectorId;
    }
    else if (type === 'dokumen') {
        const title = document.getElementById('upd-doc-title').value.trim();
        const size = document.getElementById('upd-doc-size').value.trim() || 'Dokumen Rasmi • PDF';
        if (!title) {
            showToast('Sila masukkan tajuk dokumen.', 'info');
            return;
        }
        if (!sectorObj) return;
        mutate = d => {
            const s = d.SECTORS_DATA.find(x => x.id === sectorId);
            if (!s) return false;
            s.downloads.unshift({ title, size });
        };
        message = `Tambah dokumen di ${sectorObj.title}: ${title}`;
        afterTab = sectorId;
    }
    else if (type === 'statistik') {
        const stats = {
            sekolahRendah: parseInt(document.getElementById('upd-stat-sr').value, 10) || 0,
            sekolahMenengah: parseInt(document.getElementById('upd-stat-sm').value, 10) || 0,
            sektorUnit: parseInt(document.getElementById('upd-stat-sektor').value, 10) || 8
        };
        mutate = d => { Object.assign(d.STATS_DATA, stats); };
        message = 'Kemas kini statistik daerah';
        afterTab = 'laman-utama';
    }
    else {
        return;
    }

    if (submitBtn) submitBtn.disabled = true;
    const saved = await commitPortalChange(mutate, message);
    if (submitBtn) submitBtn.disabled = false;
    if (!saved) return;

    closeUpdateModal();
    if (afterTab === activeTabId) {
        renderActiveTab();
    } else {
        // Halaman seterusnya membaca data terkini dari repo kerana pegawai sedang log masuk
        switchTab(afterTab);
    }
}

async function deleteAnnouncement(index) {
    const item = ANNOUNCEMENTS[index];
    if (!item || !confirm(`Padam hebahan "${item.title}" dari laman web?`)) return;
    const saved = await commitPortalChange(d => {
        const i = d.ANNOUNCEMENTS.findIndex(a => a.title === item.title && a.date === item.date);
        if (i < 0) return false;
        d.ANNOUNCEMENTS.splice(i, 1);
    }, `Padam hebahan: ${item.title}`);
    if (saved) renderActiveTab();
}

async function deleteService(sectorId, index) {
    const sectorObj = SECTORS_DATA.find(s => s.id === sectorId);
    const item = sectorObj && sectorObj.services[index];
    if (!item || !confirm(`Padam perkhidmatan "${item.name}" dari laman web?`)) return;
    const saved = await commitPortalChange(d => {
        const s = d.SECTORS_DATA.find(x => x.id === sectorId);
        const i = s ? s.services.findIndex(x => x.name === item.name) : -1;
        if (i < 0) return false;
        s.services.splice(i, 1);
    }, `Padam perkhidmatan di ${sectorObj.title}: ${item.name}`);
    if (saved) renderActiveTab();
}

async function deleteDownload(sectorId, index) {
    const sectorObj = SECTORS_DATA.find(s => s.id === sectorId);
    const item = sectorObj && sectorObj.downloads[index];
    if (!item || !confirm(`Padam dokumen "${item.title}" dari laman web?`)) return;
    const saved = await commitPortalChange(d => {
        const s = d.SECTORS_DATA.find(x => x.id === sectorId);
        const i = s ? s.downloads.findIndex(x => x.title === item.title) : -1;
        if (i < 0) return false;
        s.downloads.splice(i, 1);
    }, `Padam dokumen di ${sectorObj.title}: ${item.title}`);
    if (saved) renderActiveTab();
}

/**
 * Fungsi Salin ke Papan Keratan menggunakan document.execCommand('copy')
 */
function copyText(text, successMessage) {
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.style.position = 'fixed';
    tempInput.style.opacity = '0';
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
        document.execCommand('copy');
        showToast(successMessage, 'success');
    } catch (err) {
        showToast('Gagal menyalin teks.', 'info');
    }
    document.body.removeChild(tempInput);
}

/**
 * Paparan Notifikasi Toast (menggantikan alert())
 */
function showToast(message, type = 'success') {
    // Jika sedang bertukar halaman, papar notifikasi di halaman seterusnya
    if (isNavigating) {
        try {
            sessionStorage.setItem(TOAST_KEY, JSON.stringify({ message, type }));
        } catch (err) {
            // Abaikan jika pelayar menyekat storan
        }
        return;
    }
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    
    const bgClass = type === 'success' ? 'bg-navy-900 border-gold-500'
        : type === 'error' ? 'bg-rose-700 border-rose-300'
        : 'bg-blue-800 border-blue-400';
    toast.className = `${bgClass} text-white px-4 py-3 rounded-xl shadow-xl border-l-4 text-sm font-medium flex items-center gap-3 pointer-events-auto tab-animate max-w-sm`;
    if (type === 'error') toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <svg class="w-5 h-5 text-gold-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <span></span>
    `;
    toast.querySelector('span').textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, type === 'error' ? 7000 : 3500);
}

// Butang Kembali boleh memulihkan halaman lama daripada cache; muat semula supaya data terkini
window.addEventListener('pageshow', (event) => {
    if (event.persisted) window.location.reload();
});

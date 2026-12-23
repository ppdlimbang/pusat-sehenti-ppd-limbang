/**
 * DATA PUSAT SEHENTI PPD LIMBANG
 * Merangkumi semua 9 tab utama yang diminta beserta pautan, fungsi, unit, dan dokumen.
 *
 * PENTING: data yang dikemas kini di laman web disimpan di Supabase (baris "portal").
 * Fail ini hanya data asal: dipaparkan sebelum data Supabase dimuatkan, dan jika
 * Supabase belum diisi atau tidak dapat dihubungi.
 */
const SECTORS_DATA = [
    {
        id: 'laman-utama',
        title: 'Laman Utama',
        shortTitle: 'Laman Utama',
        icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>`,
        color: 'blue',
        isHome: true
    },
    {
        id: 'sektor-perancangan',
        title: 'Sektor Perancangan',
        shortTitle: 'Perancangan',
        tagline: 'Menerajui Perancangan Strategik, Data Pendidikan & Pengurusan Kualiti Daerah',
        color: 'indigo',
        badge: 'SP',
        icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>`,
        description: 'Sektor Perancangan bertanggungjawab menyelaras pelan strategik organisasi, pengurusan data pendidikan daerah, penjaminan kualiti (SKPM), serta pemantauan KPI dan prestasi sekolah di daerah Limbang.',
        units: [
            'Unit Perancangan Strategik & Dasar',
            'Unit Pengurusan Data & Maklumat Pendidikan',
            'Unit Penjaminan Kualiti (SKPM Kualiti@Sekolah)',
            'Unit Pengurusan Risiko & Inovasi'
        ],
        services: [
            { name: 'Portal SKPM Kualiti@Sekolah', desc: 'Pengisian dan verifikasi standard kualiti pendidikan sekolah.', tag: 'Sistem KPM', url: '#' },
            { name: 'Dashboard Data Pendidikan Limbang', desc: 'Statistik enrolmen murid, bilangan guru, dan profil sekolah.', tag: 'Analitik', url: '#' },
            { name: 'Pelan Strategik PPD Limbang 2026-2030', desc: 'Muat turun dokumen rujukan hala tuju pendidikan daerah.', tag: 'Dokumen PDF', url: '#' },
            { name: 'Pelaporan Dialog Prestasi Daerah', desc: 'Borang pelaporan dan rumusan intervensi sekolah.', tag: 'Borang', url: '#' }
        ],
        downloads: [
            { title: 'Templat Pelan Intervensi Lima Langkah (PILL)', size: '420 KB • DOCX' },
            { title: 'Garis Panduan Pengurusan Data EMIS Sekolah', size: '1.2 MB • PDF' },
            { title: 'Takwim Dialog Prestasi PPD Limbang', size: '310 KB • PDF' }
        ]
    },
    {
        id: 'sektor-pembelajaran',
        title: 'Sektor Pembelajaran',
        shortTitle: 'Pembelajaran',
        tagline: 'Memperkasa Kurikulum, Pedagogi, Bimbingan SISC+ & Pendidikan Digital',
        color: 'emerald',
        badge: 'SPb',
        icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>`,
        description: 'Sektor Pembelajaran memberi tumpuan kepada kecemerlangan kurikulum, bimbingan instruksional oleh Pegawai SISC+, pendidikan khas, pemulihan khas, Pendidikan Islam serta pembudayaan sumber dan teknologi pendidikan.',
        units: [
            'Unit Bahasa & Sains Sosial',
            'Unit Sains, Matematik & TVET',
            'Unit Pendidikan Islam (UPI)',
            'Unit Pendidikan Khas & Pemulihan Khas',
            'Unit Sumber dan Teknologi Pendidikan (USTP)'
        ],
        services: [
            { name: 'Portal DELIMa KPM', desc: 'Pelantar pembelajaran digital rasmi untuk guru dan murid.', tag: 'Digital', url: 'https://d2.delima.edu.my' },
            { name: 'Jadual Bimbingan SISC+', desc: 'Semakan jadual lawatan bimbingan dan pementoran guru di sekolah.', tag: 'Bimbingan', url: '#' },
            { name: 'Bank Modul & Bahan PdP Limbang', desc: 'Koleksi modul berfokus SPM, literasi, dan numerasi daerah.', tag: 'Repositori', url: '#' },
            { name: 'Pelaporan Program TS25 & PLC', desc: 'Muat naik eviden Komuniti Pembelajaran Profesional sekolah.', tag: 'Pelaporan', url: '#' }
        ],
        downloads: [
            { title: 'Dokumen Standard Kurikulum & Pentaksiran (DSKP) Terkini', size: 'Pautan Rasmi' },
            { title: 'Instrumen Pencerapan PdPc Standard 4', size: '280 KB • XLSX' },
            { title: 'Borang Pelaporan Program Pemulihan Khas', size: '350 KB • PDF' }
        ]
    },
    {
        id: 'sektor-pengurusan-sekolah',
        title: 'Sektor Pengurusan Sekolah',
        shortTitle: 'Pengurusan Sekolah',
        tagline: 'Mengurus Operasi Sekolah, Penempatan Murid, Prasekolah & Kepimpinan (SIPartners+)',
        color: 'sky',
        badge: 'SPS',
        icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>`,
        description: 'Sektor Pengurusan Sekolah mengawal selia pengoperasian sekolah rendah, menengah, prasekolah, Tingkatan 6 dan institusi pendidikan swasta termasuk urusan pertukaran murid, pendaftaran Tahun 1 serta bimbingan kepimpinan sekolah.',
        units: [
            'Unit Prasekolah dan Rendah',
            'Unit Menengah dan Tingkatan 6',
            'Unit Pendidikan Swasta',
            'Bimbingan Kepimpinan Sekolah (SIPartners+)'
        ],
        services: [
            { name: 'Pendaftaran Tahun 1 & Prasekolah (idMe)', desc: 'Semakan dan pendaftaran kemasukan murid baharu secara dalam talian.', tag: 'Sistem KPM', url: '#' },
            { name: 'Permohonan Pertukaran Murid (P.U.A 275)', desc: 'Panduan dan muat turun borang pertukaran sekolah dalam/luar daerah.', tag: 'Perkhidmatan', url: '#' },
            { name: 'Sistem e-Operasi & e-GTukar', desc: 'Pengurusan maklumat guru, opsyen dan permohonan pertukaran guru.', tag: 'Guru', url: '#' },
            { name: 'Direktori Sekolah Daerah Limbang', desc: 'Senarai lengkap kod sekolah, alamat, dan maklumat perhubungan.', tag: 'Direktori', url: '#' }
        ],
        downloads: [
            { title: 'Borang Pertukaran Sekolah (Borang P.U.(A) 275)', size: '195 KB • PDF' },
            { title: 'Senarai Semak Pendaftaran Murid Bukan Warganegara', size: '240 KB • PDF' },
            { title: 'Borang Permohonan Cuti Peristiwa & Ganti Sekolah', size: '150 KB • DOCX' }
        ]
    },
    {
        id: 'sektor-pembangunan-murid',
        title: 'Sektor Pembangunan Murid',
        shortTitle: 'Pembangunan Murid',
        tagline: 'Membangun Sahsiah, Kebajikan, Kokurikulum & Bakat Murid Holistik',
        color: 'amber',
        badge: 'SPdM',
        icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>`,
        description: 'Sektor Pembangunan Murid menguruskan hal ehwal murid (HEM), bantuan kebajikan (RMT, KWAPM, BAP), pengurusan asrama, disiplin (SSDM), serta pembangunan bakat sukan dan kokurikulum peringkat daerah Limbang.',
        units: [
            'Unit Hal Ehwal Murid (HEM) & Bantuan',
            'Unit Pembangunan Bakat Murid (Sukan & Kokurikulum)',
            'Unit Pengurusan Asrama & Keselamatan (3K)',
            'Unit Disiplin, PPDa & Bina Insan'
        ],
        services: [
            { name: 'Aplikasi Pangkalan Data Murid (APDM / MOEIS)', desc: 'Pengurusan kehadiran harian murid dan maklumat bantuan.', tag: 'Sistem KPM', url: '#' },
            { name: 'Sistem Sahsiah Diri Murid (SSDM)', desc: 'Perekodan amalan baik dan pengurusan disiplin sekolah.', tag: 'HEM', url: '#' },
            { name: 'Takwim Kejohanan MSSD Limbang', desc: 'Jadual pertandingan sukan dan aktiviti koakademik daerah.', tag: 'Kokurikulum', url: '#' },
            { name: 'Pengurusan Bantuan Murid (BAP / RMT / KWAPM)', desc: 'Garis panduan kelayakan dan tuntutan bantuan kebajikan murid.', tag: 'Kebajikan', url: '#' }
        ],
        downloads: [
            { title: 'Borang Permohonan Bantuan Persekolahan (PB-1 & PB-2)', size: '310 KB • PDF' },
            { title: 'SOP Lawatan Murid & Aktiviti Luar Bilik Darjah', size: '480 KB • PDF' },
            { title: 'Borang Pengisytiharan Kesihatan Murid MSSD', size: '165 KB • PDF' }
        ]
    },
    {
        id: 'sektor-pentaksiran-peperiksaan',
        title: 'Sektor Pentaksiran dan Peperiksaan',
        shortTitle: 'Pentaksiran & Peperiksaan',
        tagline: 'Pengurusan Peperiksaan Awam, Pentaksiran Berasaskan Sekolah (PBS) & PBD',
        color: 'rose',
        badge: 'SPP',
        icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>`,
        description: 'Sektor Pentaksiran dan Peperiksaan memastikan kelancaran pendaftaran, pengendalian, dan keselamatan peperiksaan awam (SPM, STPM, MUET, SVM) serta menyelaras Pentaksiran Bilik Darjah (PBD) dan Ujian Akhir Sesi Akademik (UASA).',
        units: [
            'Unit Pengendalian Peperiksaan Awam (SPM / STPM / MUET)',
            'Unit Pentaksiran Berasaskan Sekolah (PBD / UASA)',
            'Unit Keselamatan & Logistik Peperiksaan',
            'Unit Pendaftaran Calon & Calon Persendirian'
        ],
        services: [
            { name: 'Sistem Pengurusan Pentaksiran Bersepadu (SPPB)', desc: 'Pengisian tahap penguasaan PBD, PAJSK dan SEGAK murid.', tag: 'Pentaksiran', url: '#' },
            { name: 'Pendaftaran Calon Persendirian SPM', desc: 'Maklumat tarikh tutup, yuran, dan prosedur pendaftaran calon.', tag: 'Awam', url: '#' },
            { name: 'e-Lembaga Peperiksaan (Salinan Keputusan)', desc: 'Permohonan salinan sijil peperiksaan yang hilang atau rosak.', tag: 'LPM', url: '#' },
            { name: 'Jadual Waktu & Taklimat Petugas Peperiksaan', desc: 'Rujukan Ketua Pengawas dan Pengawas Peperiksaan daerah Limbang.', tag: 'Petugas', url: '#' }
        ],
        downloads: [
            { title: 'Jadual Waktu Peperiksaan SPM Terkini', size: '520 KB • PDF' },
            { title: 'Borang Tuntutan Pengawas & Petugas Peperiksaan', size: '290 KB • XLSX' },
            { title: 'Garis Panduan Pelaksanaan UASA Sekolah', size: '890 KB • PDF' }
        ]
    },
    {
        id: 'sektor-psikologi-kaunseling',
        title: 'Sektor Psikologi dan Kaunseling',
        shortTitle: 'Psikologi & Kaunseling',
        tagline: 'Menyokong Kesejahteraan Emosi, Mental & Pembangunan Profesional Warga Pendidik',
        color: 'purple',
        badge: 'SPsK',
        icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>`,
        description: 'Sektor Psikologi dan Kaunseling menawarkan perkhidmatan kaunseling profesional, intervensi krisis, bimbingan kerjaya serta program kesejahteraan psikologi yang sulit dan berfokuskan kebajikan warga kerja PPD dan sekolah.',
        units: [
            'Perkhidmatan Kaunseling Individu & Kelompok',
            'Program Pengupayaan & Kesejahteraan Organisasi (AKRAB)',
            'Pentadbiran Ujian Psikometrik & Profil Personaliti',
            'Intervensi Krisis & Sokongan Psikososial'
        ],
        services: [
            { name: 'Tempahan Sesi Kaunseling (Sulit)', desc: 'Buat janji temu secara dalam talian atau bersemuka dengan Kaunselor Pendidikan Daerah.', tag: 'Janji Temu', action: "openModal('kaunseling')" },
            { name: 'Ujian Saringan Minda Sihat (DASS)', desc: 'Semakan kendiri tahap stres, kebimbangan dan kesejahteraan emosi.', tag: 'Kesejahteraan', url: '#' },
            { name: 'Program Rakan Pembimbing Perkhidmatan Awam (AKRAB)', desc: 'Aktiviti sokongan rakan sekerja di peringkat daerah Limbang.', tag: 'Komuniti', url: '#' },
            { name: 'Talian Sokongan Psikososial', desc: 'Hubungi talian bantuan segera untuk sokongan emosi warga pendidik.', tag: 'Bantuan', action: "copyText('085-211145', 'Talian SPsK PPD Limbang disalin!')" }
        ],
        downloads: [
            { title: 'Risalah Pengurusan Stres di Tempat Kerja', size: '1.1 MB • PDF' },
            { title: 'Borang Rujukan Perkhidmatan Kaunseling Organisasi', size: '180 KB • PDF' },
            { title: 'Panduan Kesejahteraan Mental Warga Sekolah', size: '640 KB • PDF' }
        ]
    },
    {
        id: 'sektor-pengurusan',
        title: 'Sektor Pengurusan',
        shortTitle: 'Pengurusan',
        tagline: 'Pengurusan Sumber Manusia, Kewangan, Pentadbiran Am, Aset & Pembangunan Fizikal',
        color: 'slate',
        badge: 'SPg',
        icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>`,
        description: 'Sektor Pengurusan merupakan tulang belakang pentadbiran PPD Limbang yang mengendalikan urusan perkhidmatan dan perjawatan (HRMIS), kewangan dan perakaunan, penyelenggaraan infrastruktur sekolah, perolehan, serta pengurusan aset kerajaan.',
        units: [
            'Unit Sumber Manusia & Latihan (SPLKPM / HRMIS)',
            'Unit Kewangan, Infrastruktur & Perolehan',
            'Unit Pentadbiran Am & Pengurusan Rekod',
            'Unit Pengurusan Aset & Stor Kerajaan'
        ],
        services: [
            { name: 'Sistem Maklumat Pengurusan Sumber Manusia (HRMIS)', desc: 'Permohonan cuti, pengisytiharan harta, dan penilaian prestasi (LNPT/MyPerformance).', tag: 'Sumber Manusia', url: '#' },
            { name: 'Sistem Pengurusan Latihan KPM (SPLKPM)', desc: 'Perekodan jam kredit kursus, bengkel, dan pembacaan buku.', tag: 'Latihan', url: '#' },
            { name: 'Semakan Status Tuntutan & Kewangan', desc: 'Panduan tuntutan perjalanan (TNT), elaun pindah, dan pesanan tempatan.', tag: 'Kewangan', url: '#' },
            { name: 'Laporan Kerosakan Fizikal Sekolah', desc: 'Saluran pelaporan penyelenggaraan bangunan dan kuarters guru.', tag: 'Infrastruktur', action: "openModal('aduan', 'Sektor Pengurusan')" }
        ],
        downloads: [
            { title: 'Borang Tuntutan Perjalanan Dalam Negeri (Lampiran A)', size: '215 KB • XLSX' },
            { title: 'Borang Permohonan Cuti Rehat Khas (CRK) / Cuti Tanpa Rekod', size: '140 KB • PDF' },
            { title: 'Borang Kebenaran Keluar Negara Atas Urusan Persendirian', size: '190 KB • DOCX' }
        ]
    },
    {
        id: 'ptis',
        title: 'PTIS',
        shortTitle: 'PTIS',
        tagline: 'Pengurusan Teknologi Maklumat, Sokongan ICT Sekolah & Transformasi Digital',
        color: 'cyan',
        badge: 'PTIS',
        icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>`,
        description: 'Pasukan Teknikal ICT Sekolah (PTIS) menyediakan sokongan teknikal rangkaian, penyelenggaraan perkakasan ICT, pengurusan akaun DELIMa, serta pemerkasaan keselamatan siber bagi PPD dan semua sekolah di daerah Limbang.',
        units: [
            'Meja Bantuan & Penyelenggaraan Perkakasan ICT',
            'Pengurusan Rangkaian & Talian Internet Sekolah (MyGov*Net)',
            'Pentadbiran Akaun DELIMa & E-mel Rasmi KPM',
            'Keselamatan Siber & Khidmat Nasihat Teknikal'
        ],
        services: [
            { name: 'Buka Tiket Aduan Kerosakan ICT (Helpdesk)', desc: 'Laporkan isu komputer, pencetak, rangkaian atau projektor sekolah.', tag: 'Sokongan Segera', action: "openModal('ptis')" },
            { name: 'Reset Kata Laluan ID DELIMa', desc: 'Permohonan penetapan semula kata laluan akaun guru dan murid.', tag: 'Akaun Digital', action: "openModal('ptis')" },
            { name: 'Pemantauan Talian Internet Sekolah', desc: 'Semakan status gangguan talian MyGov*Net & pelaporan SLA.', tag: 'Rangkaian', url: '#' },
            { name: 'Borang Pinjaman Peralatan ICT PPD', desc: 'Tempahan komputer riba, LCD projektor, dan sistem audio mesyuarat.', tag: 'Pinjaman', action: "openModal('ptis')" }
        ],
        downloads: [
            { title: 'Borang Aduan Kerosakan Aset ICT (KEW.PA-10)', size: '175 KB • PDF' },
            { title: 'Panduan Keselamatan Siber & Pengurusan Kata Laluan KPM', size: '780 KB • PDF' },
            { title: 'Senarai Semak Penyelenggaraan Makmal Komputer Sekolah', size: '210 KB • PDF' }
        ]
    }
];

// Pengumuman Terkini untuk Laman Utama
const ANNOUNCEMENTS = [
    {
        date: '23 Nov 2026',
        sector: 'Sektor Pentaksiran dan Peperiksaan',
        tabId: 'sektor-pentaksiran-peperiksaan',
        title: 'Taklimat Akhir Petugas & Ketua Pengawas Peperiksaan SPM Daerah Limbang',
        summary: 'Semua petugas yang dilantik dimohon menyemak jadual penempatan pusat peperiksaan dan melengkapkan borang pengesahan kehadiran.'
    },
    {
        date: '20 Nov 2026',
        sector: 'Sektor Perancangan',
        tabId: 'sektor-perancangan',
        title: 'Verifikasi Data Akhir Tahun EMIS & SKPM Kualiti@Sekolah',
        summary: 'Pentadbir sekolah diminta memastikan pengemaskinian data enrolmen dan pengisian skor SKPM diselesaikan sebelum tarikh tutup.'
    },
    {
        date: '18 Nov 2026',
        sector: 'PTIS',
        tabId: 'ptis',
        title: 'Penyelenggaraan Berjadual Talian Rangkaian & Kemas Kini ID DELIMa',
        summary: 'Guru Penyelaras Bestari (GPB) diminta menyemak status akaun murid Tahun 6 dan Tingkatan 5 bagi persediaan sesi baharu.'
    }
];

// Data statistik Laman Utama yang boleh dikemaskini selepas log masuk
const STATS_DATA = {
    sekolahRendah: 30,
    sekolahMenengah: 5,
    sektorUnit: 8
};

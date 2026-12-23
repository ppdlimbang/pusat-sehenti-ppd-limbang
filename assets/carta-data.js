/**
 * DATA CARTA ORGANISASI PPD LIMBANG
 * Dipaparkan oleh carta.html (tab Carta Organisasi).
 *
 * PENTING: carta yang disunting di laman web disimpan di Supabase (baris "carta").
 * Fail ini hanya carta asal: dipaparkan sebelum data Supabase dimuatkan, dan jika
 * Supabase belum diisi atau tidak dapat dihubungi.
 *
 * Cara mengemas kini:
 *  - parent : id kad yang dilapor kepada (null untuk ketua jabatan)
 *  - unit   : nama sektor atau unit. Untuk kad sektor / unit sahaja, biarkan name kosong.
 *  - name   : tulis "Kosong" untuk jawatan kosong.
 *  - Susunan dalam senarai ini ialah susunan kiri ke kanan dalam carta.
 */
window.CARTA_DATA = {
  title: "Pejabat Pendidikan Daerah Limbang",
  sub: "Carta organisasi · Disember 2026",
  people: [
    {"id":"r","parent":null,"unit":"","name":"Siti Mariam Binti Salleh","post":"Pegawai Pendidikan Daerah","grade":"DG13/DG14 (KUJ)","photo":""},
    {"id":"s1","parent":"r","unit":"Sektor Pengurusan","name":"Roznisa Binti Sapar","post":"PPT","grade":"N7","photo":""},
    {"id":"u11","parent":"s1","unit":"Unit Kewangan, Infrastruktur dan Perolehan","name":"","post":"","grade":"","photo":""},
    {"id":"k1","parent":"u11","unit":"","name":"Norrina Binti Nordani","post":"PPT","grade":"N6","photo":""},
    {"id":"k2","parent":"u11","unit":"","name":"Kosong","post":"PPT","grade":"N5","photo":""},
    {"id":"k3","parent":"u11","unit":"","name":"Alina Binti Kalong","post":"Pen. Akauntan","grade":"W5","photo":""},
    {"id":"k4","parent":"u11","unit":"","name":"Erwan Bin Haji Naim @ Haji Ahmad","post":"Pen. Jurutera","grade":"JA5","photo":""},
    {"id":"k5","parent":"u11","unit":"","name":"Rosnita Binti Drahman","post":"PT(P/O)","grade":"N3","photo":""},
    {"id":"k6","parent":"u11","unit":"","name":"Hasmaniza Binti Rasidi","post":"Pem. Akauntan","grade":"W5 (KUP)","photo":""},
    {"id":"k7","parent":"u11","unit":"","name":"Rokiah Binti Awang Damit","post":"PT (Kew.)","grade":"W3 (TBK)","photo":""},
    {"id":"k8","parent":"u11","unit":"","name":"Kartini Binti Ahkop @ Yakop","post":"PT(P/O)","grade":"N2 (TBK)","photo":""},
    {"id":"k9","parent":"u11","unit":"","name":"Umi Syamira Binti Kiprauih","post":"PT(P/O)","grade":"N2 (TBK)","photo":""},
    {"id":"u12","parent":"s1","unit":"Unit Sumber Manusia, ICT dan Pentadbiran Am","name":"","post":"","grade":"","photo":""},
    {"id":"m1","parent":"u12","unit":"","name":"Mohd Shahrizan Bin Zaini","post":"PPT","grade":"N5","photo":""},
    {"id":"m2","parent":"u12","unit":"","name":"Shafik Azizi Bin Rahman","post":"PPTM","grade":"FA5 (KUP)","photo":""},
    {"id":"m3","parent":"u12","unit":"","name":"Masinah Binti Awang","post":"PT(P/O)","grade":"N2","photo":""},
    {"id":"m4","parent":"u12","unit":"","name":"Mayani Binti Jasini","post":"PT(P/O)","grade":"N1","photo":""},
    {"id":"m5","parent":"u12","unit":"","name":"Eyang Anak Nawai","post":"PT(P/O)","grade":"N1","photo":""},
    {"id":"m6","parent":"u12","unit":"","name":"Tinah Binti Mat Dayang @ Mat","post":"PT(P/O)","grade":"N1","photo":""},
    {"id":"m7","parent":"u12","unit":"","name":"Nur Diana Binti Langgar@Jimun","post":"PT(P/O)","grade":"N1","photo":""},
    {"id":"m8","parent":"u12","unit":"","name":"Gracia John","post":"PT(P/O)","grade":"N1","photo":""},
    {"id":"m9","parent":"u12","unit":"","name":"Kosong","post":"PKP","grade":"N1","photo":""},
    {"id":"m10","parent":"u12","unit":"","name":"Jasmi Bin Radin","post":"Pem. Khidmat Am","grade":"H1","photo":""},
    {"id":"m11","parent":"u12","unit":"","name":"Alvin Kuleh Joseph","post":"Pem. Khidmat Am","grade":"H1","photo":""},
    {"id":"s2","parent":"r","unit":"Sektor Perancangan","name":"Suraya Binti Habibollah","post":"Timbalan PPD, PPP","grade":"DG12/DG13 (KUJ)","photo":""},
    {"id":"p1","parent":"s2","unit":"","name":"Marlina Binti Zaini","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"p2","parent":"s2","unit":"","name":"Mohamad Aliff bin Zakaria","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"s3","parent":"r","unit":"Sektor Pembelajaran","name":"Rosita Binti Rosli","post":"Timbalan PPD, PPP","grade":"DG12/DG13 (KUJ)","photo":""},
    {"id":"u31","parent":"s3","unit":"Unit Pengupayaan Pembangunan Akademik Sekolah","name":"","post":"","grade":"","photo":""},
    {"id":"a1","parent":"u31","unit":"","name":"Mariana Chung Chiew Phin","post":"SISC+ Bahasa","grade":"DG12/DG13 (KUJ)","photo":""},
    {"id":"a2","parent":"u31","unit":"","name":"Mary Ajang","post":"SISC+ Matematik dan Sains","grade":"DG12/DG13 (KUJ)","photo":""},
    {"id":"a3","parent":"u31","unit":"","name":"Selly Buja","post":"SISC+ TVET","grade":"DG12/DG13 (KUJ)","photo":""},
    {"id":"a4","parent":"u31","unit":"","name":"Kosong","post":"SISC+ Sains Sosial","grade":"DG12/DG13 (KUJ)","photo":""},
    {"id":"u32","parent":"s3","unit":"Unit Pendidikan Islam","name":"","post":"","grade":"","photo":""},
    {"id":"i1","parent":"u32","unit":"","name":"Ustaz Yusairy Bin Yahya","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"i2","parent":"u32","unit":"","name":"Noraqilah Binti Zulkifli Abd Rahman","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"u33","parent":"s3","unit":"Unit Pendidikan Khas","name":"","post":"","grade":"","photo":""},
    {"id":"x1","parent":"u33","unit":"","name":"Mohammad Zulkipli bin Perali","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"x2","parent":"u33","unit":"","name":"Mohamad Hirman Bin Apong","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"u34","parent":"s3","unit":"Unit Pemulihan Khas","name":"","post":"","grade":"","photo":""},
    {"id":"h1","parent":"u34","unit":"","name":"Mahani Binti Montel","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"h2","parent":"u34","unit":"","name":"Pamela Anak Lanie","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"h3","parent":"u34","unit":"","name":"Mohd Shahrol Bin Matrimau","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"u35","parent":"s3","unit":"Unit Sumber dan Teknologi Pendidikan","name":"","post":"","grade":"","photo":""},
    {"id":"t1","parent":"u35","unit":"","name":"Kosong","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"s4","parent":"r","unit":"Sektor Pengurusan Sekolah","name":"Ustazah Nooraizah Binti Junaidi","post":"Timbalan PPD, PPP","grade":"DG12/DG13 (KUJ)","photo":""},
    {"id":"u41","parent":"s4","unit":"Unit Pengupayaan Kepimpinan Sekolah","name":"","post":"","grade":"","photo":""},
    {"id":"l1","parent":"u41","unit":"","name":"Kosong","post":"SIP+","grade":"DG13/DG14 (KUJ)","photo":""},
    {"id":"l2","parent":"u41","unit":"","name":"Kosong","post":"SIP+","grade":"DG13/DG14 (KUJ)","photo":""},
    {"id":"u42","parent":"s4","unit":"Unit Prasekolah & Rendah","name":"","post":"","grade":"","photo":""},
    {"id":"e1","parent":"u42","unit":"","name":"Dayang Lelawati Binti Abang Jalil","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"e2","parent":"u42","unit":"","name":"Siti Naqiah Binti Lajim","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"e3","parent":"u42","unit":"","name":"Mohd Shahrin Bin Basni","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"u43","parent":"s4","unit":"Unit Menengah & Tingkatan 6","name":"","post":"","grade":"","photo":""},
    {"id":"n1","parent":"u43","unit":"","name":"Noor Azimah Binti Wahab","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"u44","parent":"s4","unit":"Unit Pendidikan Swasta","name":"","post":"","grade":"","photo":""},
    {"id":"w1","parent":"u44","unit":"","name":"Benjamin Yoe Ee Seng","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"s5","parent":"r","unit":"Sektor Pembangunan Murid","name":"Patrick Anak Lukong","post":"Timbalan PPD, PPP","grade":"DG12/DG13 (KUJ)","photo":""},
    {"id":"u51","parent":"s5","unit":"Unit Pembangunan Bakat Murid","name":"","post":"","grade":"","photo":""},
    {"id":"b1","parent":"u51","unit":"","name":"Sebastian Kody Duma","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"b2","parent":"u51","unit":"","name":"Haji Awang Zainalabidin Bin Usop","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"u52","parent":"s5","unit":"Unit Hal Ehwal Murid","name":"","post":"","grade":"","photo":""},
    {"id":"j1","parent":"u52","unit":"","name":"Asmayati Binti Ghazali","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"j2","parent":"u52","unit":"","name":"Kosong","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"u53","parent":"s1","unit":"Unit Khidmat Sokongan Profesional","name":"","post":"","grade":"","photo":""},
    {"id":"o1","parent":"u53","unit":"","name":"Dayangku Normalawati Binti Awang Baja","post":"PT(P/O)","grade":"N1","photo":""},
    {"id":"o2","parent":"u53","unit":"","name":"Siti Umi Amira Binti German","post":"PT(P/O)","grade":"N1","photo":""},
    {"id":"o3","parent":"u53","unit":"","name":"Masni Binti Momin","post":"PT(P/O)","grade":"N1","photo":""},
    {"id":"o4","parent":"u53","unit":"","name":"Vivien Unyang Anak Renol","post":"PT(P/O)","grade":"N1","photo":""},
    {"id":"s6","parent":"r","unit":"Sektor Psikologi & Kaunseling","name":"Wardah Wydia Jim Abdullah","post":"KOD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"s7","parent":"r","unit":"Sektor Pentaksiran dan Peperiksaan","name":"","post":"","grade":"","photo":""},
    {"id":"q1","parent":"s7","unit":"","name":"Serau Anak Bangit","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"q2","parent":"s7","unit":"","name":"Padrick Anak Elli","post":"Pen. Peg. PD, PPP","grade":"DG10/DG12 (KUJ)","photo":""},
    {"id":"s8","parent":"r","unit":"Pasukan Teknikal ICT Sekolah (PTIS)","name":"","post":"","grade":"","photo":""},
    {"id":"c1","parent":"s8","unit":"","name":"","post":"Penyelaras","grade":"","photo":""}
  ]
};

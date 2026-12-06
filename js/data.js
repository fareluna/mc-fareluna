// Data Portofolio Fareluna Nazwa Hafeiz (Bahasa Indonesia)

const PORTFOLIO = {
  experiences: [
    {
      id: "energi-nasional",
      featured: true,
      category: "mc",
      categoryLabel: "MC & Panggung",
      accent: "sky",
      year: "6 Nov 2026",
      location: "FT Universitas Lampung",
      role: "MC Formal",
      title: "Sosialisasi Kebijakan Energi Nasional",
      organizer: "Dewan Energi Nasional RI × FT Universitas Lampung",
      summary: "Memandu forum sosialisasi kebijakan energi tingkat nasional bersama Dewan Energi Nasional, instansi pemerintah, industri, dan pimpinan universitas.",
      story: "Memandu acara sosialisasi kebijakan energi tingkat nasional bertema Akselerasi Kapasitas Publik dalam Pemahaman KEN dan Isu Strategis serta Cadangan Penyangga Energi bersama perwakilan Dewan Energi Nasional, instansi pemerintah, pelaku industri, dan pimpinan Fakultas Teknik Universitas Lampung.",
      cover: "assets/images/den-1.jpg",
      coverPos: "center 32%",
      photos: [
        { src: "assets/images/den-1.jpg", caption: "Membawakan sesi pembukaan Sosialisasi Kebijakan Energi Nasional di FT Universitas Lampung." },
        { src: "assets/images/den-2.jpg", caption: "Memandu jalannya sesi di hadapan tamu undangan dan peserta pada 6 November 2026." }
      ]
    },
    {
      id: "eea-2026",
      featured: true,
      category: "mc",
      categoryLabel: "MC & Panggung",
      accent: "olivine",
      year: "27 Sep 2026",
      location: "GSG Universitas Lampung",
      role: "MC Seminar Nasional",
      title: "Seminar Nasional Electrical Engineering in Action (EEA) 2026",
      organizer: "HIMATRO Universitas Lampung",
      summary: "Kembali dipercaya memandu Seminar Nasional EEA 2026 di GSG Unila, dari sesi formal pembukaan sampai sesi interaktif bersama peserta.",
      story: "Memandu rangkaian Seminar Nasional Electrical Engineering in Action 2026 di Gedung Serba Guna Universitas Lampung bersama rekan MC. Membawakan sesi formal di podium utama hingga memandu segmen interaktif yang lebih cair di hadapan ratusan peserta.",
      cover: "assets/images/eea2026-1.jpg",
      coverPos: "center 38%",
      photos: [
        { src: "assets/images/eea2026-1.jpg", caption: "Memandu sesi formal Seminar Nasional EEA 2026 di panggung utama GSG Universitas Lampung." },
        { src: "assets/images/eea2026-2.jpg", caption: "Suasana panggung utama Seminar Nasional EEA 2026 di layar besar GSG Unila." },
        { src: "assets/images/eea2026-3.jpg", caption: "Membawakan segmen interaktif semi-formal bersama rekan MC." }
      ]
    },
    {
      id: "podcast-himatro",
      featured: true,
      category: "media",
      categoryLabel: "Media & Moderasi",
      accent: "peach",
      year: "2026",
      location: "YouTube Himatro Channel",
      role: "Host Podcast",
      title: "Podcast Sesi Cerdas HIMATRO",
      organizer: "Himpunan Mahasiswa Teknik Elektro Universitas Lampung",
      summary: "Memandu diskusi dan wawancara di kanal YouTube resmi Himatro Channel, mulai dari persiapan topik, daftar pertanyaan, hingga briefing narasumber.",
      story: "Memandu obrolan dan wawancara pada program Podcast Sesi Cerdas di kanal YouTube resmi Himatro Channel. Mulai dari menyiapkan topik, menyusun daftar pertanyaan, sampai briefing bersama narasumber agar diskusi soal inovasi teknologi dan perjalanan karier alumni tetap enak diikuti mahasiswa.",
      cover: "assets/images/podcast-1.jpg",
      coverPos: "center 22%",
      youtubeVideos: [
        {
          title: "#11 Mengenal MYOPHIM, Inovasi AI yang Lolos PIMNAS ke-39",
          channel: "Himatro Channel • Nov 2026",
          guest: "Bersama Dr. Ir. Muhammad Komarudin, S.T., M.T.",
          url: "https://www.youtube.com/watch?v=2p7YMbLHyvI&t=1156s",
          thumb: "assets/images/podcast-2.jpg"
        },
        {
          title: "#10 Beyond the Classroom: Perjalanan Alumni Teknik Elektro di Dunia Teknologi Drone",
          channel: "Himatro Channel • Sep 2026",
          guest: "Bersama Reza Aditya Rahadi (Drone Engineer & Certified UAV Pilot)",
          url: "https://youtu.be/P8mnn1AFtPw?si=qNQdMof9GALKh-fe",
          thumb: "assets/images/podcast-3.jpg"
        }
      ],
      photos: [
        { src: "assets/images/podcast-1.jpg", caption: "Memandu perbincangan pada Podcast Sesi Cerdas episode #10 bersama alumni Teknik Elektro." },
        { src: "assets/images/podcast-4.jpg", caption: "Membawakan sesi diskusi pada Podcast Sesi Cerdas episode #11 mengenai inovasi AI MYOPHIM." }
      ]
    },
    {
      id: "live-report-komdigi",
      featured: true,
      category: "media",
      categoryLabel: "Media & Moderasi",
      accent: "pink",
      year: "26 Jun 2026",
      location: "FX Sudirman, Jakarta",
      role: "Host Live Report",
      title: "Live Report Visitasi Perusahaan KOMDIGI",
      organizer: "HIMATRO Universitas Lampung",
      summary: "Membawakan laporan langsung di lapangan saat kunjungan industri ke KOMDIGI di FX Sudirman, Jakarta.",
      story: "Bertugas membawakan liputan langsung untuk kegiatan Visitasi Perusahaan HIMATRO Universitas Lampung di KOMDIGI, FX Sudirman, Jakarta pada 26 Juni 2026. Melaporkan suasana acara dan rangkuman kunjungan secara ringkas dan komunikatif langsung di depan kamera.",
      cover: "assets/images/live-report-cover.jpg",
      coverPos: "center 45%",
      localVideo: {
        src: "assets/videos/live-report-komdigi.mp4",
        poster: "assets/images/live-report-cover.jpg",
        caption: "Rekaman Live Report Visitasi Perusahaan KOMDIGI di FX Sudirman (26 Juni 2026)."
      },
      photos: []
    },
    {
      id: "eea-2025",
      featured: false,
      category: "mc",
      categoryLabel: "MC & Panggung",
      accent: "pink",
      year: "4 Okt 2025",
      location: "GSG Universitas Lampung",
      role: "MC Seminar Nasional",
      title: "Seminar Nasional Electrical Engineering in Action (EEA) 2025",
      organizer: "HIMATRO Universitas Lampung",
      summary: "Memandu Seminar Nasional EEA 2025 di GSG Unila, mulai dari sesi formal di podium utama hingga interaksi langsung bersama ratusan peserta.",
      story: "Bertugas sebagai MC untuk Seminar Nasional EEA 2025 di GSG Universitas Lampung dari sesi pembukaan sampai penutupan. Berkoordinasi bersama divisi acara, moderator, dan narasumber supaya perpindahan tiap sesi tetap mulus sementara interaksi bersama peserta tetap hidup.",
      cover: "assets/images/eea2025-2.jpg",
      coverPos: "center 24%",
      photos: [
        { src: "assets/images/eea2025-1.jpg", caption: "Membuka sesi formal Seminar Nasional EEA 2025 di podium utama GSG Universitas Lampung." },
        { src: "assets/images/eea2025-2.jpg", caption: "Berinteraksi langsung bersama peserta Seminar Nasional EEA 2025." },
        { src: "assets/images/eea2025-3.jpg", caption: "Memandu segmen panggung bersama rekan MC di GSG Universitas Lampung." }
      ]
    },
    {
      id: "arunika-2023",
      featured: false,
      category: "mc",
      categoryLabel: "MC & Panggung",
      accent: "maize",
      year: "Okt 2023",
      location: "GSG SMAN 2 Bandar Lampung",
      role: "MC Panggung Nasional",
      title: "Lomba Nasional Smanda Olympic 2023 (“Arunika”)",
      organizer: "SMA Negeri 2 Bandar Lampung",
      summary: "Memandu upacara pembukaan dalam balutan busana adat Lampung serta sesi utama panggung besar Lomba Nasional Smanda Olympic.",
      story: "Tampil sebagai MC di panggung utama GSG SMA Negeri 2 Bandar Lampung untuk perhelatan lomba tingkat nasional bertema Arunika. Membawakan upacara pembukaan dalam balutan busana adat Lampung sekaligus menjaga semangat peserta sepanjang rangkaian lomba.",
      cover: "assets/images/arunika-1.jpg",
      coverPos: "center 52%",
      portraitGallery: true,
      photos: [
        { src: "assets/images/arunika-1.jpg", caption: "Tampil di panggung utama Smanda Olympic 2023 Arunika dalam busana adat Lampung." },
        { src: "assets/images/arunika-2.jpg", caption: "Memandu sesi rangkaian lomba di GSG SMA Negeri 2 Bandar Lampung." }
      ]
    },
    {
      id: "tech-gen-amd",
      featured: false,
      category: "mc",
      categoryLabel: "MC & Panggung",
      accent: "sky",
      year: "Nov 2025",
      location: "Universitas Lampung",
      role: "MC Kuliah Umum",
      title: "Kuliah Umum TI Unila × AMD",
      organizer: "Teknik Informatika & Teknik Elektro Unila × AMD",
      summary: "Memandu kuliah umum teknologi bersama AMD di hadapan dosen dan mahasiswa di lingkungan Universitas Lampung.",
      story: "Menjadi MC pada kuliah umum teknologi kolaborasi kampus bersama AMD. Mengawal sesi pembukaan, pemaparan materi oleh pembicara, hingga tanya jawab bersama mahasiswa di ruang auditorium.",
      cover: "assets/images/amd-1.jpg",
      coverPos: "center 28%",
      localVideo: {
        src: "assets/videos/kuliah-umum-amd.mp4",
        poster: "assets/images/amd-video-poster.jpg",
        caption: "Cuplikan saat memandu sesi Kuliah Umum TI Unila × AMD."
      },
      photos: [
        { src: "assets/images/amd-1.jpg", caption: "Suasana saat memandu mahasiswa peserta Kuliah Umum TI Unila × AMD di ruang auditorium." }
      ]
    },
    {
      id: "hut-26-himatro",
      featured: false,
      category: "mc",
      categoryLabel: "MC & Panggung",
      accent: "peach",
      year: "2025",
      location: "Teknik Elektro Unila",
      role: "MC Semi-Formal & Hiburan",
      title: "Perayaan HUT ke-26 HIMATRO",
      organizer: "Himpunan Mahasiswa Teknik Elektro Universitas Lampung",
      summary: "Memandu perayaan ulang tahun ke-26 HIMATRO dari sesi seremonial siang hingga panggung hiburan malam.",
      story: "Memandu perayaan ulang tahun ke-26 HIMATRO bersama rekan MC, dari sesi pembukaan di siang hari hingga malam puncak hiburan. Suasana dibawa santai namun teratur agar seluruh peserta menikmati acara sampai selesai.",
      cover: "assets/images/hut-himatro-1.jpg",
      coverPos: "center 32%",
      photos: [
        { src: "assets/images/hut-himatro-1.jpg", caption: "Memandu sesi pembukaan perayaan HUT ke-26 HIMATRO bersama rekan MC." },
        { src: "assets/images/hut-himatro-2.jpg", caption: "Menghidupkan euforia peserta pada malam puncak HUT ke-26 HIMATRO." }
      ]
    },
    {
      id: "debat-pemira-2025",
      featured: false,
      category: "media",
      categoryLabel: "Media & Moderasi",
      accent: "maize",
      year: "2025",
      location: "Teknik Elektro Unila",
      role: "Moderator Debat",
      title: "Debat Pemilihan Raya (Pemira) 2025",
      organizer: "Jurusan Teknik Elektro Universitas Lampung",
      summary: "Memoderatori forum debat pasangan calon Pemira 2025 dengan pembawaan netral, tegas, dan disiplin waktu.",
      story: "Dipercaya menjadi moderator pada forum Debat Pemira 2025 di Jurusan Teknik Elektro Universitas Lampung. Mengawal sesi pemaparan visi, misi, dan tanya jawab antar pasangan calon agar diskusi tetap adil, kondusif, dan sesuai batas waktu.",
      cover: "assets/images/pemira-2.jpg",
      coverPos: "center 28%",
      photos: [
        { src: "assets/images/pemira-2.jpg", caption: "Memimpin jalannya Debat Pemilihan Raya (Pemira) 2025 antar pasangan calon." },
        { src: "assets/images/pemira-1.jpg", caption: "Mengawal sesi pemaparan visi dan misi kandidat di Jurusan Teknik Elektro Unila." }
      ]
    },
    {
      id: "fgd-forsima-online",
      featured: false,
      category: "media",
      categoryLabel: "Media & Moderasi",
      accent: "sky",
      year: "2025 - 2026",
      location: "Daring (Zoom Workplace)",
      role: "MC Daring",
      title: "Focus Group Discussion (FGD) FORSIMA Online",
      organizer: "HIMATRO Unila × HME Untirta & HME FT-UH",
      summary: "Memandu forum diskusi daring lintas universitas bersama HME Untirta dan HME Fakultas Teknik Universitas Hasanuddin.",
      story: "Memandu rangkaian pertemuan dan diskusi daring lintas kampus antara HIMATRO Universitas Lampung bersama HME Untirta serta HME FT Universitas Hasanuddin melalui Zoom. Menjaga alur obrolan virtual supaya suasana antar himpunan tetap akrab dan tertib.",
      cover: "assets/images/forsima-1.jpg",
      coverPos: "center 20%",
      photos: [
        { src: "assets/images/forsima-1.jpg", caption: "Memandu FGD FORSIMA Online bersama HME FT Universitas Hasanuddin." },
        { src: "assets/images/forsima-2.jpg", caption: "Memandu FGD FORSIMA Online kolaborasi HIMATRO Unila dan HME Untirta." }
      ]
    },
    {
      id: "novoclub-volunteer",
      featured: false,
      category: "sosial",
      categoryLabel: "Kegiatan Sosial",
      accent: "pink",
      year: "2026",
      location: "Lampung",
      role: "Volunteer & Fasilitator",
      title: "NovoClub Volunteer",
      organizer: "NovoClub",
      summary: "Terlibat langsung dalam kegiatan sosial NovoClub mendampingi anak-anak melalui aktivitas bermain dan belajar bersama.",
      story: "Berpartisipasi dalam kegiatan kerelawanan bersama NovoClub dengan mendampingi anak-anak dalam sesi aktivitas kreatif, permainan edukatif, dan interaksi hangat secara langsung.",
      cover: "assets/images/novoclub-1.jpg",
      coverPos: "center 25%",
      photos: [
        { src: "assets/images/novoclub-1.jpg", caption: "Mendampingi anak-anak pada sesi kegiatan sosial NovoClub Volunteer." },
        { src: "assets/images/novoclub-2.jpg", caption: "Berinteraksi dalam sesi aktivitas kreatif bersama peserta kegiatan." }
      ]
    },
    {
      id: "lampung-sikam",
      featured: false,
      category: "sosial",
      categoryLabel: "Kegiatan Sosial",
      accent: "olivine",
      year: "2025",
      location: "Lampung",
      role: "MC & Fasilitator",
      title: "Lampung Sikam Volunteer",
      organizer: "HIMATRO Unila × Etos Lampung",
      summary: "Memandu sesi edukasi ringan, obrolan ramah anak, dan permainan luar ruang dalam agenda pengabdian masyarakat.",
      story: "Ikut memandu kegiatan pengabdian masyarakat Lampung Sikam Volunteer bersama HIMATRO Unila dan Etos Lampung. Banyak diisi sesi obrolan ringan, kuis, dan permainan lapangan yang ramah anak bersama warga sekitar.",
      cover: "assets/images/sikam-1.jpg",
      coverPos: "center 25%",
      photos: [
        { src: "assets/images/sikam-1.jpg", caption: "Berbincang hangat dengan anak-anak setempat pada kegiatan Lampung Sikam Volunteer." },
        { src: "assets/images/sikam-2.jpg", caption: "Memandu permainan luar ruang bersama rekan MC." }
      ]
    },
    {
      id: "orphanage-mentorship",
      featured: false,
      category: "sosial",
      categoryLabel: "Kegiatan Sosial",
      accent: "peach",
      year: "2025",
      location: "Panti Asuhan Raudatul Aitam",
      role: "MC & Fasilitator Sosial",
      title: "Himatro Orphanage Mentorship & Encouragement",
      organizer: "HIMATRO Unila di Panti Asuhan Raudatul Aitam",
      summary: "Memandu kegiatan motivasi percaya diri dan sesi ice breaking hangat bersama adik-adik Panti Asuhan Raudatul Aitam.",
      story: "Memandu kegiatan sosial bertema Menabung Kepedulian di Panti Asuhan Raudatul Aitam Lampung. Selain membawakan jalannya acara, sesi juga diisi ice breaking dan pendampingan motivasi percaya diri bersama adik-adik panti.",
      cover: "assets/images/orphanage-1.jpg",
      coverPos: "center 32%",
      photos: [
        { src: "assets/images/orphanage-1.jpg", caption: "Foto bersama panitia dan adik-adik Panti Asuhan Raudatul Aitam." },
        { src: "assets/images/orphanage-2.jpg", caption: "Memandu sesi ice breaking ceria bersama rekan MC." },
        { src: "assets/images/orphanage-3.jpg", caption: "Momen kebersamaan pada agenda Himatro Orphanage Mentorship & Encouragement." }
      ]
    }
  ]
};

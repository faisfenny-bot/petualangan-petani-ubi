export interface StoryboardEntry {
  sceneNo: string;
  sceneName: string;
  objective: string;
  visual3D: string;
  narration: string;
  studentActivity: string;
  navigation: string;
  systemResponse: string;
  feedback: string;
}

export const STORYBOARD_DATA: StoryboardEntry[] = [
  {
    sceneNo: 'Scene 1',
    sceneName: 'Halaman Pembuka (Opening Scene)',
    objective: 'Membangun minat belajar & orientasi awal petualangan budidaya ubi.',
    visual3D: 'Panorama kebun ubi pedesaan 3D, bedengan tanah gembur, pepohonan, pagar bambu, dan karakter petani muda Raka melambai.',
    narration: 'Judul "PETUALANGAN PETANI UBI" — ajakan menjadi petani muda yang mandiri dan peduli lingkungan.',
    studentActivity: 'Mengamati dunia kebun 3D, memilih Mulai Petualangan, membaca Petunjuk, atau membuka Informasi MPI.',
    navigation: 'Tombol Mulai Petualangan, Petunjuk, Informasi.',
    systemResponse: 'Kamera bergeser halus menuju Peta Misi Kebun 3D atau membuka panel panduan/dokumen.',
    feedback: 'Sambutan interaktif dan efek suara klik lembut.',
  },
  {
    sceneNo: 'Scene 2',
    sceneName: 'Peta Petualangan Kebun 3D (Mission Hub)',
    objective: 'Mengenali alur 7 misi pembelajaran budidaya ubi secara sistematis.',
    visual3D: 'Tampilan atas-miring keseluruhan kebun 3D dengan 7 pos lokasi bertanda papan kayu dan jalur batu.',
    narration: 'Raka memperkenalkan 7 pos petualangan dari Gazebo Pengenalan hingga Area Panen.',
    studentActivity: 'Mengklik papan pos 3D atau tombol misi di dock bawah, mengatur nama siswa, memantau poin & lencana.',
    navigation: 'Penanda 3D Pos 1–7, Dock Pemilihan Misi, Tombol Evaluasi Akhir, Petunjuk, Informasi.',
    systemResponse: 'Kamera meluncur halus (damped glide) ke pos yang dipilih dan membuka ruang kerja misi.',
    feedback: 'Indikator bintang, progres persen, dan lencana pencapaian tersimpan di localStorage.',
  },
  {
    sceneNo: 'Scene 3',
    sceneName: 'Misi 1 — Gazebo Pengenalan Ubi',
    objective: 'TP 1: Memahami konsep dasar budidaya, manfaat pangan lokal, dan syarat tumbuh ubi.',
    visual3D: 'Gazebo kayu & keranjang panen berisi model 3D ubi ungu, ubi oranye, dan ubi putih.',
    narration: 'Pengantar manfaat ubi jalar sebagai pangan lokal sehat serta syarat tanah gembur dan cukup matahari.',
    studentActivity: 'Mengklik 3 jenis ubi di keranjang 3D dan menjawab tantangan pemahaman konsep dasar.',
    navigation: 'Tab Pengantar, Eksplorasi 3D, Tantangan, Kembali ke Peta, Lanjut Misi 2.',
    systemResponse: 'Menyorot varietas ubi yang diklik, menampilkan info gizi, dan menghitung poin misi.',
    feedback: 'Apresiasi ilmiah bila benar atau petunjuk konsep bila salah dengan kesempatan mencoba lagi.',
  },
  {
    sceneNo: 'Scene 4',
    sceneName: 'Misi 2 — Meja Anatomi Tanaman Ubi 3D',
    objective: 'TP 2: Mengidentifikasi daun, batang menjalar & buku, akar serabut, dan umbi akar.',
    visual3D: 'Penampang tanah 3D menampilkan bagian atas (daun jantung, batang berbuku) dan bawah tanah (akar serabut, umbi).',
    narration: 'Penjelasan fungsi fotosintesis daun, peran buku batang untuk stek, akar penyerap hara, dan umbi penyimpan pati.',
    studentActivity: 'Memutar model 3D, mengklik 4 bagian tanaman di 3D, lalu melakukan Drag & Drop mencocokkan bagian dengan fungsinya.',
    navigation: 'Kontrol putar 3D, zona klik 3D, area Drag & Drop, tombol Lanjut Misi 3.',
    systemResponse: 'Bagian tanaman yang diklik menyala/terangkat sedikit dan kartu anatominya terbuka.',
    feedback: 'Konfirmasi fungsi setiap organ dan penjelasan korektif jika pasangan belum tepat.',
  },
  {
    sceneNo: 'Scene 5',
    sceneName: 'Misi 3 — Petak Persiapan Kebun',
    objective: 'TP 3: Memahami langkah persiapan lahan (bersih gulma, gembur, bedengan, kompos) & urutan budidaya.',
    visual3D: 'Petak kebun dengan gulma, cangkul 3D, gundukan bedengan, dan karung kompos organik.',
    narration: 'Pentingnya tanah gembur, pembersihan gulma, dan pembuatan guludan berparit agar tidak tergenang.',
    studentActivity: 'Mengklik elemen persiapan lahan di 3D dan menyusun 5 tahapan budidaya secara berurutan (Drag & Drop).',
    navigation: 'Interaksi alat 3D, kartu urutan tahapan, tombol Periksa Urutan.',
    systemResponse: 'Gulma hilang dan bedengan tampak rapi gembur dengan kompos saat dieksplorasi.',
    feedback: 'Penjelasan mengapa setiap tahapan harus berurutan secara logis.',
  },
  {
    sceneNo: 'Scene 6',
    sceneName: 'Misi 4 — Rak Pembibitan & Penanaman Stek',
    objective: 'TP 3: Memilih bibit stek sehat (20–25 cm, 3–4 buku) dan mempraktikkan tanam miring 45°.',
    visual3D: 'Rak pembibitan berisi 4 model 3D bibit stek berbeda + bedengan simulasi sudut tanam.',
    narration: 'Kriteria bibit stek pucuk sehat dan teknik membenamkan 2–3 buku dengan kemiringan 45 derajat.',
    studentActivity: 'Menginspeksi 4 bibit 3D, memilih bibit optimal, dan memilih sudut/kedalaman tanam pada simulasi.',
    navigation: 'Klik bibit 3D, tombol simulasi sudut tanam, navigasi misi.',
    systemResponse: 'Bibit pilihan berpindah dan tertanam miring 45° di tanah 3D saat simulasi dijalankan.',
    feedback: 'Alasan ilmiah mengapa bibit terlalu pendek/layu gagal dan teknik 45° memperbanyak calon umbi.',
  },
  {
    sceneNo: 'Scene 7',
    sceneName: 'Misi 5 — Zona Perbandingan Lahan vs Karung',
    objective: 'TP 4 & TP 6: Membandingkan budidaya di lahan langsung dan media karung bekas ramah lingkungan.',
    visual3D: 'Tampilan 3D berdampingan: bedengan lahan di kiri dan planter karung berlubang drainase berlapis media di kanan.',
    narration: 'Solusi kreatif menanam di karung bekas pada lahan sempit serta perbedaan struktur dengan bedengan.',
    studentActivity: 'Mengamati 3D berdampingan, merakit urutan penyiapan karung, dan mengelompokkan pernyataan Lahan vs Karung.',
    navigation: 'Fokus kamera Lahan/Karung/Keduanya, rakit langkah karung, kuis klasifikasi.',
    systemResponse: 'Model karung 3D terisi lapisan tanah+kompos+sekam dan stek bertumbuh sesuai langkah siswa.',
    feedback: 'Penegasan nilai peduli lingkungan (daur ulang karung) dan kelebihan masing-masing metode.',
  },
  {
    sceneNo: 'Scene 8',
    sceneName: 'Misi 6 — Kebun Simulasi Perawatan & Masalah',
    objective: 'TP 5 & TP 6: Menentukan tindakan perawatan tepat menghadapi kekeringan, gulma/batang liar, genangan, dan hama.',
    visual3D: 'Petak tanaman ubi 3D dinamis yang berubah tampilan (daun layu/segar, gulma, genangan air, retak tanah & hama).',
    narration: 'Raka meminta bantuan mengambil keputusan perawatan pada 4 kasus nyata di kebun.',
    studentActivity: 'Menganalisis gejala visual 3D lalu memilih solusi perawatan pada 4 skenario berurutan.',
    navigation: 'Tombol pilihan tindakan, reset coba lagi, lanjut kasus berikutnya.',
    systemResponse: 'Visual 3D langsung merespons: tanah lembap gelap, gulma lenyap, air surut, atau tanah membumbun rapat.',
    feedback: 'Konsekuensi visual & penjelasan ilmiah dari setiap tindakan yang dipilih.',
  },
  {
    sceneNo: 'Scene 9',
    sceneName: 'Misi 7 — Area Panen Nusantara',
    objective: 'TP 3 & TP 6: Mengenali ciri siap panen, teknik menggali aman, dan siap menuju evaluasi.',
    visual3D: 'Tanaman ubi berdaun mulai menguning di umur 4 bulan, tanah retak, dan peti panen.',
    narration: 'Mengenali tanda siap panen dan cara menggali dari luar bedengan agar umbi tidak terluka.',
    studentActivity: 'Memeriksa ciri panen, melakukan simulasi pangkas batang & gali hati-hati di 3D, lalu masuk Asesmen Sumatif.',
    navigation: 'Aksi simulasi panen 3D, tombol Mulai Asesmen Sumatif.',
    systemResponse: 'Umbi-umbi ubi ungu dan oranye terangkat utuh ke dalam keranjang panen 3D dengan efek animasi.',
    feedback: 'Apresiasi ketelitian dan ajakan merefleksikan nilai kerja keras.',
  },
  {
    sceneNo: 'Scene 10',
    sceneName: 'Asesmen Sumatif, Refleksi & Sertifikat',
    objective: 'Mengukur ketercapaian seluruh TP 1–TP 6 dan merefleksikan sikap petani muda.',
    visual3D: 'Latar kebun 3D tetap hidup di belakang panel evaluasi & sertifikat prestasi.',
    narration: 'Evaluasi akhir 10 soal (PG, Benar/Salah, Urutan) + refleksi karakter + rapor capaian per TP.',
    studentActivity: 'Menjawab 10 soal evaluasi, mengisi refleksi sikap, mencetak/menyimpan sertifikat, atau mengulang materi yang perlu diperkuat.',
    navigation: 'Navigasi soal 1–10, kirim evaluasi, cetak sertifikat, kembali ke Peta Misi.',
    systemResponse: 'Menghitung skor aktual, jumlah benar/salah, persentase per TP, dan rekomendasi misi ulang.',
    feedback: 'Rapor objektif, rekomendasi belajar terarah, dan penghargaan Sertifikat Petani Ubi Muda.',
  },
];

export const FEATURE_TEST_CHECKLIST = [
  'Halaman pembuka 3D, Peta Misi 3D, 7 Misi Interaktif, Asesmen Sumatif, Petunjuk, dan Informasi MPI dapat dibuka lancar.',
  'Seluruh tombol navigasi, kembali/lanjut, pemilihan misi, mute audio, dan reset progres berfungsi nyata tanpa tombol dekoratif.',
  'Kontrol kamera 3D (OrbitControls: putar, zoom, geser halus dengan damping) dan klik/sentuh objek 3D (raycasting) berjalan pada desktop & layar sentuh.',
  'Aktivitas Drag-and-Drop (dengan alternatif klik-untuk-menempatkan untuk aksesibilitas smartphone) berfungsi pada Misi 2 dan Misi 3.',
  'Simulasi penanaman 45 derajat (Misi 4), perakitan media karung (Misi 5), perawatan 4 kasus dengan perubahan visual 3D langsung (Misi 6), dan panen aman (Misi 7) merespons tindakan peserta didik.',
  'Umpan balik otomatis bersifat mendidik (apresiasi + alasan ilmiah saat benar, petunjuk + kesempatan mengulang saat salah).',
  'Nilai asesmen sumatif dihitung otomatis murni dari jawaban aktual siswa, lengkap dengan rincian benar/salah dan rekomendasi per Tujuan Pembelajaran.',
  'Progres misi, poin, bintang, lencana, hasil evaluasi, dan refleksi tersimpan otomatis melalui localStorage.',
];

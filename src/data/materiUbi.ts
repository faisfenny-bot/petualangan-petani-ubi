import {
  AnatomyPartInfo,
  CareScenario,
  ComparisonStatement,
  CultivationStageItem,
  LearningObjective,
  MissionDefinition,
  SackStepItem,
  SeedlingCandidate,
  SummativeQuestion,
  VarietySpecimen,
} from '../types/mpi';

export const LEARNING_OBJECTIVES: LearningObjective[] = [
  {
    id: 'tp-1',
    code: 'TP 1',
    title: 'Konsep Dasar Budidaya Ubi',
    description: 'Memahami pengertian, manfaat pangan lokal, serta syarat tumbuh dasar tanaman ubi jalar.',
    missionIds: [1],
  },
  {
    id: 'tp-2',
    code: 'TP 2',
    title: 'Karakteristik & Bagian Tanaman Ubi',
    description: 'Mengidentifikasi daun, batang menjalar dengan buku, akar serabut, dan umbi sebagai penyimpan cadangan makanan.',
    missionIds: [2],
  },
  {
    id: 'tp-3',
    code: 'TP 3',
    title: 'Tahapan Budidaya Ubi Secara Runtut',
    description: 'Memahami alur budidaya dari persiapan lahan, pemilihan bibit stek, penanaman, perawatan, hingga panen.',
    missionIds: [3, 4, 7],
  },
  {
    id: 'tp-4',
    code: 'TP 4',
    title: 'Budidaya di Lahan Langsung vs Media Karung',
    description: 'Membandingkan penerapan, persiapan media, kelebihan, dan teknik menanam ubi di lahan bedengan dan karung bekas.',
    missionIds: [5],
  },
  {
    id: 'tp-5',
    code: 'TP 5',
    title: 'Pemecahan Masalah & Keputusan Perawatan',
    description: 'Menentukan tindakan perawatan tepat untuk masalah kekeringan, gulma, batang liar, genangan air, dan hama.',
    missionIds: [6],
  },
  {
    id: 'tp-6',
    code: 'TP 6',
    title: 'Karakter Petani Muda Bertanggung Jawab',
    description: 'Menunjukkan sikap tanggung jawab, mandiri, disiplin, peduli lingkungan, dan kerja sama selama kegiatan budidaya.',
    missionIds: [5, 6, 7],
  },
];

export const MISSIONS: MissionDefinition[] = [
  {
    id: 1,
    shortTitle: 'Kenali Ubi',
    title: 'Misi 1: Mengenal Tanaman Ubi',
    locationName: 'Gazebo Pengenalan Kebun',
    objectiveCodes: ['TP 1'],
    introNarration:
      'Halo, aku Raka! Selamat datang di Kebun Ubi Nusantara. Sebelum memegang cangkul, ayo pahami mengapa ubi jalar menjadi tanaman pangan lokal andalan yang mudah dibudidayakan di sekolah maupun rumah.',
    corePoints: [
      {
        heading: 'Apa itu Ubi Jalar?',
        detail: 'Ubi jalar (Ipomoea batatas) adalah tanaman budidaya penghasil umbi akar yang kaya karbohidrat, serat, vitamin A (terutama ubi oranye), dan antioksidan (ubi ungu).',
      },
      {
        heading: 'Syarat Tumbuh Sederhana',
        detail: 'Tumbuh optimal di tanah gembur dengan drainase baik, cukup sinar matahari (6–8 jam/hari), serta tidak tergenang air.',
      },
      {
        heading: 'Nilai Ekonomi & Ketahanan Pangan',
        detail: 'Selain umbinya diolah menjadi pangan sehat, daun mudanya juga bisa dimanfaatkan sebagai sayuran dan sisa tanamannya menjadi pakan atau kompos.',
      },
    ],
    explorationPrompt: 'Klik keranjang hasil panen di Gazebo 3D untuk mengamati ragam varietas ubi jalar (ungu, oranye/madu, dan putih).',
    challengeTitle: 'Uji Pemahaman Konsep Dasar Budidaya Ubi',
    badgeId: 'badge-kenal',
    badgeName: 'Sahabat Pangan Lokal',
    maxPoints: 100,
  },
  {
    id: 2,
    shortTitle: 'Anatomi Ubi',
    title: 'Misi 2: Karakteristik & Bagian Tanaman Ubi',
    locationName: 'Meja Anatomi Tanaman 3D',
    objectiveCodes: ['TP 2'],
    introNarration:
      'Setiap bagian tanaman ubi punya tugas unik! Putar model tanaman ubi 3D di meja pengamatan, lalu klik daun, batang, akar, dan umbinya untuk melihat rahasia di balik permukaan tanah.',
    corePoints: [
      {
        heading: 'Daun Berbentuk Jantung / Menjari',
        detail: 'Berfungsi sebagai dapur fotosintesis yang menghasilkan energi (karbohidrat) untuk disalurkan ke umbi.',
      },
      {
        heading: 'Batang Menjalar Berbuku-buku',
        detail: 'Batang lunak menjalar memiliki ruas dan buku (nodus). Dari buku inilah tunas baru dan akar bisa tumbuh—itulah mengapa ubi diperbanyak dengan stek batang.',
      },
      {
        heading: 'Akar Serabut & Umbi Akar',
        detail: 'Akar serabut menyerap air dan mineral, sedangkan sebagian akar berkembang membesar menjadi umbi tempat cadangan makanan.',
      },
    ],
    explorationPrompt: 'Klik keempat bagian tanaman ubi langsung pada model 3D (Daun, Batang, Akar, Umbi) hingga semua teridentifikasi.',
    challengeTitle: 'Cocokkan Bagian Tanaman & Fungsinya (Drag & Drop)',
    badgeId: 'badge-anatomi',
    badgeName: 'Penjelajah Anatomi Ubi',
    maxPoints: 120,
  },
  {
    id: 3,
    shortTitle: 'Siapkan Kebun',
    title: 'Misi 3: Mempersiapkan Kebun Ubi',
    locationName: 'Petak Persiapan Lahan',
    objectiveCodes: ['TP 3'],
    introNarration:
      'Umbi yang besar dan mulus lahir dari tanah yang gembur! Mari bersihkan gulma, gemburkan tanah, buat bedengan, dan susun tahapan budidaya ubi secara berurutan.',
    corePoints: [
      {
        heading: 'Pembersihan & Penggemburan Tanah',
        detail: 'Bersihkan rumput liar (gulma) dan batu agar tidak menghambat pembesaran umbi, lalu cangkul tanah sedalam 20–30 cm hingga gembur.',
      },
      {
        heading: 'Pembuatan Bedengan / Guludan',
        detail: 'Tanah dinaikkan membentuk guludan setinggi 30–40 cm dengan parit di sisi kiri-kanan supaya air hujan mudah mengalir dan umbi tidak busuk.',
      },
      {
        heading: 'Pupuk Dasar Organik',
        detail: 'Campurkan kompos atau pupuk kandang matang agar struktur tanah tetap poros dan kaya unsur hara.',
      },
    ],
    explorationPrompt: 'Klik alat dan elemen di Petak Lahan 3D (Gulma, Cangkul/Bedengan, Kompos) untuk mempraktikkan persiapan lahan.',
    challengeTitle: 'Urutkan 5 Tahapan Budidaya Ubi Secara Runtut',
    badgeId: 'badge-lahan',
    badgeName: 'Arsitek Kebun Gembur',
    maxPoints: 120,
  },
  {
    id: 4,
    shortTitle: 'Bibit & Tanam',
    title: 'Misi 4: Memilih Bibit & Melakukan Penanaman',
    locationName: 'Rak Pembibitan Stek',
    objectiveCodes: ['TP 3'],
    introNarration:
      'Budidaya ubi jalar umumnya menggunakan stek batang atau pucuk, bukan biji. Ayo periksa 4 contoh bibit di rak pembibitan 3D dan praktikkan cara menanam yang benar!',
    corePoints: [
      {
        heading: 'Ciri Bibit Stek Berkualitas',
        detail: 'Pilih stek pucuk atau batang muda yang sehat, bebas hama/penyakit, panjang 20–25 cm, dan memiliki 3–4 buku (ruas).',
      },
      {
        heading: 'Cara Penanaman yang Tepat',
        detail: 'Tanam stek miring sekitar 45 derajat (atau mendatar) dengan membenamkan 2–3 buku ke dalam tanah gembur agar calon akar dan umbi tumbuh banyak.',
      },
      {
        heading: 'Waktu & Penyiraman Awal',
        detail: 'Penanaman sebaiknya dilakukan pagi atau sore hari agar stek tidak layu terik matahari, lalu siram secukupnya.',
      },
    ],
    explorationPrompt: 'Klik keempat bibit pada Rak Pembibitan 3D untuk menginspeksi panjang, jumlah buku, dan kesehatannya.',
    challengeTitle: 'Pilih Bibit Stek Terbaik & Simulasi Penanaman 45 Derajat',
    badgeId: 'badge-bibit',
    badgeName: 'Selektor Bibit Unggul',
    maxPoints: 120,
  },
  {
    id: 5,
    shortTitle: 'Lahan vs Karung',
    title: 'Misi 5: Menanam Ubi di Lahan & Karung',
    locationName: 'Zona Perbandingan Lahan & Karung',
    objectiveCodes: ['TP 4', 'TP 6'],
    introNarration:
      'Tidak punya kebun luas di rumah? Tenang! Ubi juga bisa ditanam dalam karung bekas. Bandingkan model 3D bedengan lahan dan media karung, lalu rakit sendiri media karungmu.',
    corePoints: [
      {
        heading: 'Budidaya di Lahan Langsung',
        detail: 'Cocok untuk skala luas/kebun sekolah. Menggunakan bedengan dan parit drainase, kapasitas tanaman banyak, kelembapan tanah lebih stabil.',
      },
      {
        heading: 'Budidaya di Media Karung',
        detail: 'Solusi kreatif lahan sempit dan ramah lingkungan (daur ulang karung beras/pakan). Wajib diberi lubang drainase di bawah dan sisi karung.',
      },
      {
        heading: 'Komposisi Media Karung',
        detail: 'Campuran tanah gembur, pupuk kompos/kandang matang, dan sekam bakar (perbandingan 2:1:1) agar media tetap ringan dan tidak memadat.',
      },
    ],
    explorationPrompt: 'Putar dan klik model Bedengan Lahan serta Karung Bekas di panggung 3D untuk melihat perbedaan struktur medianya.',
    challengeTitle: 'Simulasi Merakit Media Karung & Membandingkan Metode',
    badgeId: 'badge-karung',
    badgeName: 'Inovator Karung Hijau',
    maxPoints: 140,
  },
  {
    id: 6,
    shortTitle: 'Rawat Kebun',
    title: 'Misi 6: Merawat Tanaman Ubi',
    locationName: 'Kebun Simulasi Perawatan',
    objectiveCodes: ['TP 5', 'TP 6'],
    introNarration:
      'Kebun ubi kita menghadapi beberapa tantangan lapangan! Amati kondisi tanaman di viewport 3D dan pilih tindakan perawatan paling tepat untuk menyelamatkan hasil panen.',
    corePoints: [
      {
        heading: 'Penyiraman & Pengaturan Air',
        detail: 'Siram teratur pada fase awal pertumbuhan dan musim kering, namun cegah genangan air agar umbi tidak membusuk.',
      },
      {
        heading: 'Penyiangan, Pembumbunan & Pembalikan Batang',
        detail: 'Cabut gulma, timbun kembali pangkal batang (pembumbunan), dan balikkan batang menjalar setiap 2–3 minggu agar akar liar tidak mencuri nutrisi sehingga fokus membesarkan umbi utama.',
      },
      {
        heading: 'Pemupukan Susulan & Pengendalian Hama',
        detail: 'Berikan pupuk organik susulan serta jaga kebersihan kebun dan pembumbunan rapat untuk mencegah hama boleng/lanas (Cylas formicarius).',
      },
    ],
    explorationPrompt: 'Amati perubahan visual tanah, gulma, daun, dan batang di petak 3D pada setiap kasus sebelum mengambil keputusan.',
    challengeTitle: 'Selesaikan 4 Kasus Pemecahan Masalah Kebun 3D',
    badgeId: 'badge-rawat',
    badgeName: 'Dokter Kebun Peduli',
    maxPoints: 160,
  },
  {
    id: 7,
    shortTitle: 'Panen & Evaluasi',
    title: 'Misi 7: Memanen & Merefleksikan Petualangan',
    locationName: 'Area Panen Nusantara',
    objectiveCodes: ['TP 3', 'TP 6'],
    introNarration:
      'Empat bulan berlalu dengan penuh disiplin dan tanggung jawab! Daun mulai menguning dan tanah di pangkal batang tampak retak pertanda umbi padat. Ayo panen dan selesaikan evaluasi akhir!',
    corePoints: [
      {
        heading: 'Ciri Ubi Siap Panen',
        detail: 'Berumur sekitar 3,5–4,5 bulan (tergantung varietas), daun bagian bawah mulai menguning, dan permukaan guludan retak karena umbi membesar.',
      },
      {
        heading: 'Teknik Panen Hati-hati',
        detail: 'Pangkas batang terlebih dahulu, lalu gali tanah dari sisi luar bedengan secara perlahan (atau buka/rebahkan karung) agar umbi tidak tergores cangkul dan cepat membusuk.',
      },
      {
        heading: 'Refleksi Nilai Petani Muda',
        detail: 'Budidaya melatih kemandirian, disiplin merawat setiap hari, tanggung jawab menyelesaikan tugas, kerja sama, dan kepedulian terhadap lingkungan.',
      },
    ],
    explorationPrompt: 'Klik tanaman siap panen dan keranjang di 3D untuk mempraktikkan urutan panen aman sebelum menuju Asesmen Sumatif.',
    challengeTitle: 'Simulasi Panen Aman + Menuju Asesmen Sumatif',
    badgeId: 'badge-panen',
    badgeName: 'Petani Muda Mandiri',
    maxPoints: 140,
  },
];

export const VARIETY_SPECIMENS: VarietySpecimen[] = [
  {
    id: 'ubi-ungu',
    name: 'Ubi Jalar Ungu',
    fleshColor: '#7E22CE',
    highlight: 'Kaya antosianin (antioksidan alami)',
    benefit: 'Cocok untuk olahan pangan sehat seperti kue tradisional, kolak, dan tepung ubi ungu.',
  },
  {
    id: 'ubi-oranye',
    name: 'Ubi Jalar Oranye / Madu',
    fleshColor: '#EA580C',
    highlight: 'Tinggi beta-karoten (pro-vitamin A) dan manis alami',
    benefit: 'Baik untuk kesehatan mata serta sangat diminati sebagai ubi panggang dan keripik.',
  },
  {
    id: 'ubi-putih',
    name: 'Ubi Jalar Putih / Kuning Cerah',
    fleshColor: '#EAB308',
    highlight: 'Tekstur pulen padat dan sumber karbohidrat tinggi',
    benefit: 'Cocok direbus, dikukus, atau digoreng sebagai pengganti nasi yang mengenyangkan.',
  },
];

export const ANATOMY_PARTS: AnatomyPartInfo[] = [
  {
    id: 'daun',
    name: 'Daun Ubi',
    characteristic: 'Berbentuk menyerupai jantung hingga menjari, berwarna hijau segar saat sehat, tumbuh berselang-seling pada batang.',
    functionText: 'Melakukan fotosintesis untuk mengubah cahaya matahari, air, dan CO2 menjadi cadangan karbohidrat.',
    cultivationTip: 'Jika daun menguning saat masih muda (umur 1–2 bulan), periksa kelembapan tanah dan kecukupan hara organik.',
    colorHex: '#15803D',
  },
  {
    id: 'batang',
    name: 'Batang Menjalar & Buku',
    characteristic: 'Lunak, bergetah, tumbuh menjalar di permukaan tanah, serta memiliki ruas dan buku (nodus) tempat daun bertumbuh.',
    functionText: 'Menyalurkan hasil fotosintesis dari daun ke umbi sekaligus menjadi bahan utama perbanyakan vegetatif (stek batang).',
    cultivationTip: 'Saat perawatan, batang yang menjalar perlu dibalik secara berkala agar buku-buku di bagian tengah tidak membentuk akar dan umbi kecil yang memecah nutrisi.',
    colorHex: '#65A30D',
  },
  {
    id: 'akar',
    name: 'Akar Serabut',
    characteristic: 'Tumbuh halus menyebar di lapisan tanah gembur dari pangkal stek batang maupun buku yang menyentuh tanah lembap.',
    functionText: 'Menyerap air serta unsur hara/mineral dari tanah untuk menopang pertumbuhan seluruh tanaman.',
    cultivationTip: 'Tanah yang gembur dan tidak tergenang membuat akar bernapas lancar dan cepat berkembang.',
    colorHex: '#A16207',
  },
  {
    id: 'umbi',
    name: 'Umbi Akar',
    characteristic: 'Bagian akar yang membengkak membesar di dalam tanah dengan kulit ungu, merah kecokelatan, atau krem serta daging padat.',
    functionText: 'Menyimpan cadangan makanan (pati/karbohidrat) hasil fotosintesis yang kelak dipanen sebagai bahan pangan.',
    cultivationTip: 'Pembumbunan (menimbun pangkal batang dengan tanah gembur) membantu umbi tumbuh besar, tertutup aman dari sinar matahari dan hama.',
    colorHex: '#9A3412',
  },
];

export const CULTIVATION_STAGES: CultivationStageItem[] = [
  {
    id: 'stage-1',
    order: 1,
    title: 'Persiapan Lahan / Media Tanam',
    summary: 'Membersihkan gulma, menggemburkan tanah, memberi kompos dasar, dan membuat bedengan atau menyiapkan karung berlubang drainase.',
  },
  {
    id: 'stage-2',
    order: 2,
    title: 'Pemilihan Bibit Stek Sehat',
    summary: 'Memilih stek pucuk/batang sepanjang 20–25 cm dengan 3–4 buku dari induk sehat dan bebas hama.',
  },
  {
    id: 'stage-3',
    order: 3,
    title: 'Penanaman Stek Batang',
    summary: 'Menanam stek miring sekitar 45 derajat dengan 2–3 buku terbenam tanah gembur, lalu menyiram secukupnya.',
  },
  {
    id: 'stage-4',
    order: 4,
    title: 'Perawatan Berkala Tanaman',
    summary: 'Menyiram teratur, menyiangi gulma, membalik batang menjalar, membumbun pangkal tanaman, dan mengendalikan hama.',
  },
  {
    id: 'stage-5',
    order: 5,
    title: 'Panen Tepat Umur',
    summary: 'Memanen di umur 3,5–4,5 bulan saat daun menguning dan tanah retak dengan menggali perlahan agar umbi tidak tergores.',
  },
];

export const SEEDLING_CANDIDATES: SeedlingCandidate[] = [
  {
    id: 'bibit-ideal',
    label: 'Stek Pucuk Hijau Segar',
    lengthCm: '22 cm',
    nodes: '4 buku (ruas)',
    condition: 'Batang kokoh, daun pucuk segar, bebas bercak penyakit dan hama.',
    isOptimal: true,
    feedbackCorrect:
      'Tepat sekali! Stek pucuk sepanjang 20–25 cm dengan 3–4 buku yang sehat memiliki cadangan pertumbuhan terbaik untuk segera membentuk akar dan daun baru.',
    feedbackWrong: '',
  },
  {
    id: 'bibit-pendek',
    label: 'Potongan Batang Pendek',
    lengthCm: '8 cm',
    nodes: '1 buku',
    condition: 'Terlalu pendek, hanya memiliki satu ruas daun.',
    isOptimal: false,
    feedbackCorrect: '',
    feedbackWrong:
      'Kurang tepat. Stek yang panjangnya hanya 8 cm (1 buku) mudah kering dan sulit membentuk cukup akar saat ditanam. Pilih stek sepanjang 20–25 cm dengan 3–4 buku.',
  },
  {
    id: 'bibit-layu',
    label: 'Stek Batang Layu & Berlubang',
    lengthCm: '21 cm',
    nodes: '3 buku',
    condition: 'Batang layu kecokelatan dan terlihat bekas gerekan hama.',
    isOptimal: false,
    feedbackCorrect: '',
    feedbackWrong:
      'Hati-hati! Meski panjangnya cukup, stek yang layu dan berlubang berisiko membawa hama lanas/penyakit ke kebunmu. Selalu pilih bibit yang segar dan bebas hama.',
  },
  {
    id: 'bibit-tua-kering',
    label: 'Pangkal Batang Keras Kering',
    lengthCm: '15 cm',
    nodes: '2 buku kering',
    condition: 'Bagian pangkal sudah mengeras dan daunnya rontok.',
    isOptimal: false,
    feedbackCorrect: '',
    feedbackWrong:
      'Belum optimal. Bagian batang yang sudah kering dan rontok daunnya tumbuh jauh lebih lambat dibanding stek pucuk muda yang segar dan memiliki 3–4 buku.',
  },
];

export const SACK_PLANTING_STEPS: SackStepItem[] = [
  {
    id: 'sack-1',
    order: 1,
    title: 'Lubangi Dasar & Sisi Bawah Karung',
    detail: 'Buat 6–8 lubang drainase berdiameter 1 cm agar kelebihan air dapat keluar dan akar tidak membusuk.',
  },
  {
    id: 'sack-2',
    order: 2,
    title: 'Campur & Isi Media Poros (2:1:1)',
    detail: 'Masukkan campuran tanah gembur, pupuk kompos/kandang matang, dan sekam bakar hingga 3/4 tinggi karung.',
  },
  {
    id: 'sack-3',
    order: 3,
    title: 'Tanam Stek Miring 45 Derajat',
    detail: 'Benamkan 2–3 buku stek pucuk sehat ke dalam media karung dengan bagian pucuk menghadap ke atas.',
  },
  {
    id: 'sack-4',
    order: 4,
    title: 'Siram Secukupnya & Letakkan di Area Terang',
    detail: 'Siram hingga media lembap merata (tidak becek) dan tempatkan karung di area yang mendapat sinar matahari penuh.',
  },
];

export const COMPARISON_STATEMENTS: ComparisonStatement[] = [
  {
    id: 'cmp-1',
    text: 'Cocok diterapkan di pekarangan rumah atau halaman sekolah yang lahannya sempit/bersemen.',
    target: 'karung',
    explanation: 'Media karung hanya membutuhkan ruang kecil dan dapat diletakkan di sudut halaman yang terkena matahari.',
  },
  {
    id: 'cmp-2',
    text: 'Menggunakan bedengan/guludan setinggi 30–40 cm dengan parit drainase di kanan-kiri.',
    target: 'lahan',
    explanation: 'Penanaman di lahan langsung memerlukan guludan dan parit agar air hujan tidak menggenangi umbi.',
  },
  {
    id: 'cmp-3',
    text: 'Memanfaatkan karung bekas beras/pakan sehingga mengurangi limbah plastik sekaligus hemat biaya.',
    target: 'karung',
    explanation: 'Menggunakan karung bekas adalah praktik daur ulang yang peduli lingkungan.',
  },
  {
    id: 'cmp-4',
    text: 'Memudahkan saat panen karena karung tinggal direbahkan atau dibuka tanpa risiko umbi tergores cangkul.',
    target: 'karung',
    explanation: 'Di karung, media gembur mudah dibongkar dengan tangan sehingga umbi tetap mulus.',
  },
  {
    id: 'cmp-5',
    text: 'Kapasitas produksi lebih banyak dalam satu hamparan dan kelembapan tanah lebih stabil secara alami.',
    target: 'lahan',
    explanation: 'Lahan terbuka mampu menampung lebih banyak tanaman dan volume tanahnya menjaga suhu akar tetap stabil.',
  },
];

export const CARE_SCENARIOS: CareScenario[] = [
  {
    id: 'care-1',
    title: 'Kasus 1: Tanah Kering & Daun Mulai Layu',
    visualState: 'dry',
    problemSummary:
      'Sudah 4 hari tidak turun hujan. Tanah di guludan tampak retak kering berwarna pucat dan daun ubi mulai terkulai lemas.',
    symptomClue: 'Tanaman kekurangan air pada fase pembentukan umbi awal.',
    options: [
      {
        id: 'c1-water',
        label: 'Siram air secukupnya pada pagi/sore hari hingga tanah lembap merata',
        isCorrect: true,
        resultingState: 'healthy',
        feedback:
          'Benar dan sigap! Penyiraman pada pagi atau sore hari mengembalikan kelembapan tanah secara efektif tanpa penguapan berlebihan, sehingga daun kembali segar untuk berfotosintesis.',
      },
      {
        id: 'c1-fertilizer',
        label: 'Tambahkan pupuk kimia dosis tinggi tanpa menyiram air',
        isCorrect: false,
        resultingState: 'dry',
        feedback:
          'Kurang tepat. Pupuk tanpa air justru tidak dapat diserap akar dan berisiko membuat akar "terbakar" atau semakin layu. Kembalikan kelembapan tanah terlebih dahulu dengan penyiraman.',
      },
      {
        id: 'c1-prune',
        label: 'Pangkas semua daun yang layu agar tanaman tidak haus',
        isCorrect: false,
        resultingState: 'dry',
        feedback:
          'Hati-hati! Daun dibutuhkan untuk fotosintesis membentuk umbi. Jika dipangkas semua, tanaman kehilangan sumber energinya. Solusinya adalah menyiram air secukupnya.',
      },
    ],
  },
  {
    id: 'care-2',
    title: 'Kasus 2: Gulma Rimbun & Batang Menjalar Berakar Liar',
    visualState: 'weedy',
    problemSummary:
      'Rumput liar tumbuh di sekitar bedengan, sementara batang ubi menjalar panjang dan buku-bukunya menancapkan akar ke tanah di banyak tempat.',
    symptomClue: 'Nutrisi terbagi ke gulma dan umbi kecil-kecil yang tumbuh di sepanjang batang liar.',
    options: [
      {
        id: 'c2-weed-flip',
        label: 'Siangi gulma, balikkan batang menjalar agar akar liar lepas, lalu bumbun pangkal utama',
        isCorrect: true,
        resultingState: 'healthy',
        feedback:
          'Pilihan sangat tepat! Menyiangi gulma menghentikan persaingan nutrisi, sedangkan membalik batang memfokuskan hasil fotosintesis ke umbi utama di pangkal tanaman agar besar dan padat.',
      },
      {
        id: 'c2-leave',
        label: 'Biarkan saja agar semakin banyak akar yang tumbuh di mana-mana',
        isCorrect: false,
        resultingState: 'weedy',
        feedback:
          'Kurang tepat. Jika akar liar di ruas tengah dibiarkan menancap, energi tanaman terpecah menjadi banyak umbi kecil seukuran jari, bukan umbi utama yang besar.',
      },
      {
        id: 'c2-flood',
        label: 'Genangi seluruh bedengan dengan air agar gulma mati tenggelam',
        isCorrect: false,
        resultingState: 'waterlogged',
        feedback:
          'Berbahaya! Ubi jalar tidak tahan genangan air. Menggenangi bedengan memang bisa mengganggu gulma, tetapi justru membuat umbi ubi cepat membusuk.',
      },
    ],
  },
  {
    id: 'care-3',
    title: 'Kasus 3: Hujan Deras & Air Menggenangi Bedengan',
    visualState: 'waterlogged',
    problemSummary:
      'Setelah hujan lebat, parit di samping bedengan tersumbat sampah daun sehingga air menggenang di sekitar perakaran ubi.',
    symptomClue: 'Akar kekurangan oksigen dan kulit umbi terancam busuk lunak.',
    options: [
      {
        id: 'c3-drain',
        label: 'Bersihkan saluran parit drainase dan perbaiki ketinggian guludan agar air cepat surut',
        isCorrect: true,
        resultingState: 'healthy',
        feedback:
          'Cermat sekali! Drainase yang lancar sangat penting bagi tanaman umbi-umbian agar akar tetap memperoleh oksigen dan umbi terhindar dari pembusukan.',
      },
      {
        id: 'c3-water-more',
        label: 'Tambahkan penyiraman dan tutup bedengan dengan plastik rapat',
        isCorrect: false,
        resultingState: 'waterlogged',
        feedback:
          'Kurang tepat. Menambah air dan menutup rapat justru meningkatkan kelembapan berlebih dan memicu jamur pembusuk umbi. Fokus utama adalah mengalirkan air keluar melalui parit.',
      },
      {
        id: 'c3-harvest-early',
        label: 'Cabut seluruh tanaman meski baru berumur 1,5 bulan',
        isCorrect: false,
        resultingState: 'waterlogged',
        feedback:
          'Terlalu cepat! Di umur 1,5 bulan umbi belum terbentuk sempurna. Perbaiki drainase secepatnya agar tanaman tetap tumbuh hingga masa panen.',
      },
    ],
  },
  {
    id: 'care-4',
    title: 'Kasus 4: Umbi Retak Terbuka & Serangan Hama Lanas (Boleng)',
    visualState: 'pest',
    problemSummary:
      'Sebagian tanah guludan pecah sehingga pangkal umbi menyembul ke permukaan dan mulai didekati kumbang kecil penggerek umbi (lanas).',
    symptomClue: 'Umbi yang tidak tertutup tanah rentan dimasuki hama penggerek sehingga rasanya pahit.',
    options: [
      {
        id: 'c4-mound',
        label: 'Lakukan pembumbunan tanah rapat menutup pangkal umbi dan jaga kebersihan kebun',
        isCorrect: true,
        resultingState: 'healthy',
        feedback:
          'Hebat! Pembumbunan menutup celah tanah sehingga kumbang lanas tidak bisa bertelur langsung pada umbi, sekaligus memberi ruang gembur bagi pembesaran umbi tanpa pestisida berlebihan.',
      },
      {
        id: 'c4-expose',
        label: 'Buka lebih banyak tanah di sekitar umbi agar terkena sinar matahari langsung',
        isCorrect: false,
        resultingState: 'pest',
        feedback:
          'Keliru. Umbi yang terbuka ke permukaan akan berwarna kehijauan, mengeras, dan sangat mudah diserang hama boleng/lanas. Umbi harus tertutup tanah gembur melalui pembumbunan.',
      },
      {
        id: 'c4-ignore',
        label: 'Biarkan retakan tanah terbuka sampai waktu panen tiba',
        isCorrect: false,
        resultingState: 'pest',
        feedback:
          'Sayang sekali jika dibiarkan. Retakan tanah menjadi pintu masuk hama lanas yang merusak daging umbi sehingga tidak layak konsumsi. Segera tutup dengan tanah gembur!',
      },
    ],
  },
];

export const SUMMATIVE_QUESTIONS: SummativeQuestion[] = [
  {
    id: 'q1',
    type: 'mcq',
    objectiveCode: 'TP 1',
    topicLabel: 'Konsep Dasar Budidaya Ubi',
    prompt: 'Manakah kondisi lingkungan yang paling sesuai agar tanaman ubi jalar tumbuh subur dan menghasilkan umbi berkualitas?',
    options: [
      'Tanah gembur dengan drainase lancar dan mendapat sinar matahari 6–8 jam/hari',
      'Tanah liat yang selalu tergenang air sepanjang hari di bawah pohon rindang',
      'Tanah berbatu keras tanpa sinar matahari dan tanpa pupuk organik',
      'Lahan rawa yang terendam air agar akar tidak pernah kering',
    ],
    correctIndex: 0,
    explanationCorrect:
      'Tepat! Ubi jalar membutuhkan tanah gembur berdrainase baik agar umbi leluasa membesar tanpa membusuk, serta cahaya matahari penuh untuk fotosintesis.',
    explanationHint:
      'Ingat kembali syarat tumbuh ubi jalar: umbi berkembang di dalam tanah sehingga butuh tanah gembur yang tidak tergenang air dan cukup cahaya matahari.',
  },
  {
    id: 'q2',
    type: 'mcq',
    objectiveCode: 'TP 2',
    topicLabel: 'Bagian Tanaman Ubi & Fungsinya',
    prompt: 'Bagian tanaman ubi jalar yang berfungsi menyimpan cadangan makanan hasil fotosintesis dalam bentuk karbohidrat adalah...',
    options: [
      'Batang menjalar',
      'Umbi akar',
      'Daun berbentuk jantung',
      'Bunga dan biji',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Benar! Daun melakukan fotosintesis, batang menyalurkan hasilnya, dan sebagian akar membesar menjadi umbi akar sebagai tempat menyimpan cadangan karbohidrat.',
    explanationHint:
      'Perhatikan perbedaan fungsi: daun tempat membuat makanan (fotosintesis), sedangkan bagian yang membengkak di bawah tanah adalah tempat penyimpanannya.',
  },
  {
    id: 'q3',
    type: 'tf',
    objectiveCode: 'TP 2',
    topicLabel: 'Karakteristik Batang Ubi',
    prompt: 'Pernyataan: Batang tanaman ubi jalar memiliki buku-buku (nodus) yang dapat menumbuhkan akar dan tunas baru sehingga cocok diperbanyak dengan stek batang.',
    tfAnswer: true,
    explanationCorrect:
      'Benar! Keberadaan buku-buku pada batang menjalar menjadi kunci mengapa ubi jalar praktis diperbanyak menggunakan stek batang atau pucuk.',
    explanationHint:
      'Ingat kembali pengamatan di Meja Anatomi 3D: dari buku-buku batang inilah akar dan tunas baru muncul saat ditanam di tanah lembap.',
  },
  {
    id: 'q4',
    type: 'order',
    objectiveCode: 'TP 3',
    topicLabel: 'Urutan Tahapan Budidaya Ubi',
    prompt: 'Susunlah tahapan budidaya ubi jalar berikut ini dari awal hingga akhir secara runtut!',
    orderItems: [
      'Memanen umbi saat umur 3,5–4,5 bulan',
      'Memilih bibit stek batang sehat (20–25 cm)',
      'Mempersiapkan lahan gembur dan bedengan',
      'Merawat tanaman (menyiram, menyiangi, membalik batang)',
      'Menanam stek miring 45 derajat',
    ],
    correctOrder: [
      'Mempersiapkan lahan gembur dan bedengan',
      'Memilih bibit stek batang sehat (20–25 cm)',
      'Menanam stek miring 45 derajat',
      'Merawat tanaman (menyiram, menyiangi, membalik batang)',
      'Memanen umbi saat umur 3,5–4,5 bulan',
    ],
    explanationCorrect:
      'Sempurna! Urutan logis budidaya dimulai dari persiapan media/lahan, seleksi bibit sehat, penanaman yang benar, perawatan rutin, hingga panen.',
    explanationHint:
      'Pikirkan alurnya secara alami: sebelum menanam bibit, tempat tumbuhnya (lahan) harus disiapkan terlebih dahulu, lalu dirawat hingga siap panen.',
  },
  {
    id: 'q5',
    type: 'mcq',
    objectiveCode: 'TP 3',
    topicLabel: 'Pemilihan Bibit & Penanaman',
    prompt: 'Saat menanam stek batang ubi jalar sepanjang 20–25 cm (3–4 buku), cara penanaman yang dianjurkan adalah...',
    options: [
      'Diletakkan seluruhnya di atas tanah tanpa ditimbun agar terkena angin',
      'Ditanam miring sekitar 45 derajat dengan 2–3 buku terbenam tanah gembur',
      'Ditancapkan terbalik dengan pucuk muda berada di dasar lubang',
      'Direndam di dalam ember berisi air selama 2 bulan penuh',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Tepat! Menanam miring 45 derajat dengan 2–3 buku terbenam membuat akar dan calon umbi tumbuh lebih banyak dan tersebar baik di lapisan tanah gembur.',
    explanationHint:
      'Agar akar cepat tumbuh dari buku batang dan pucuk tetap mendapat cahaya, berapa banyak buku yang harus tertanam dan bagaimana kemiringannya?',
  },
  {
    id: 'q6',
    type: 'mcq',
    objectiveCode: 'TP 4',
    topicLabel: 'Budidaya di Media Karung',
    prompt: 'Langkah paling penting sebelum memasukkan campuran tanah dan kompos ke dalam karung bekas untuk menanam ubi adalah...',
    options: [
      'Mengecat seluruh bagian luar karung dengan cat minyak agar kedap air',
      'Membuat lubang-lubang drainase di bagian bawah dan sisi karung',
      'Mengisi karung dengan batu kerikil padat sampai penuh',
      'Melipat karung hingga tingginya hanya tersisa 10 cm',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Benar! Lubang drainase mencegah air siraman atau air hujan mengendap di dasar karung sehingga akar tetap sehat dan umbi tidak membusuk.',
    explanationHint:
      'Tanaman ubi tidak tahan genangan air. Apa yang harus dibuat pada karung plastik/bekas agar air berlebih bisa keluar?',
  },
  {
    id: 'q7',
    type: 'tf',
    objectiveCode: 'TP 4',
    topicLabel: 'Perbandingan Lahan vs Karung',
    prompt: 'Pernyataan: Budidaya ubi di media karung sangat membantu siswa yang tinggal di area berlahan sempit dan memudahkan proses panen tanpa melukai umbi.',
    tfAnswer: true,
    explanationCorrect:
      'Benar! Media karung fleksibel ditempatkan di pekarangan terbatas dan mudah dibuka saat panen sehingga umbi tetap utuh.',
    explanationHint:
      'Bandingkan ruang yang dibutuhkan bedengan terbuka dengan karung bekas yang bisa disusun di sudut halaman sekolah atau rumah.',
  },
  {
    id: 'q8',
    type: 'mcq',
    objectiveCode: 'TP 5',
    topicLabel: 'Pemecahan Masalah Perawatan',
    prompt: 'Mengapa batang ubi jalar yang menjalar perlu dibalik secara berkala selama masa perawatan?',
    options: [
      'Agar batang tidak patah saat terkena tiupan angin kencang',
      'Agar buku-buku batang di bagian tengah tidak berakar liar dan memecah nutrisi umbi utama',
      'Supaya daun berubah warna menjadi ungu lebih cepat',
      'Agar gulma tumbuh semakin lebat menutupi tanah bedengan',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Analisis yang tepat! Membalik batang melepas akar liar pada buku di tengah batang sehingga seluruh hasil fotosintesis terfokus membesarkan umbi utama.',
    explanationHint:
      'Ingat kasus di Kebun Perawatan 3D: jika akar liar tumbuh di banyak titik sepanjang batang, apa dampaknya pada ukuran umbi utama?',
  },
  {
    id: 'q9',
    type: 'mcq',
    objectiveCode: 'TP 5',
    topicLabel: 'Pengendalian Hama & Panen',
    prompt: 'Saat menjelang panen, tanah guludan retak dan sebagian umbi menyembul. Tindakan tepat sekaligus ciri siap panen yang benar adalah...',
    options: [
      'Biarkan umbi terbuka sampai dimakan hama, lalu panen saat umur 1 bulan',
      'Lakukan pembumbunan menutup retakan tanah agar aman dari hama lanas, dan panen saat daun menguning di umur ±4 bulan',
      'Siram air hingga menggenang untuk mengusir hama penggerek umbi',
      'Tebang seluruh batang saat umur 2 bulan dan biarkan umbi di tanah selama setahun',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Sangat tepat! Pembumbunan melindungi umbi dari hama lanas/boleng, dan tanda panen ideal adalah daun mulai menguning pada umur sekitar 3,5–4,5 bulan.',
    explanationHint:
      'Perhatikan dua hal: cara melindungi umbi yang menyembul dari hama lanas (pembumbunan) serta umur panen ideal ubi jalar.',
  },
  {
    id: 'q10',
    type: 'mcq',
    objectiveCode: 'TP 6',
    topicLabel: 'Sikap & Karakter Petani Muda',
    prompt: 'Kelompok kelas VII sepakat menanam ubi menggunakan karung bekas dan kompos daun kantin sekolah, serta membagi jadwal piket menyiram. Sikap yang ditunjukkan adalah...',
    options: [
      'Ketergantungan penuh pada orang lain dan boros bahan',
      'Peduli lingkungan, disiplin, bertanggung jawab, dan mampu bekerja sama',
      'Mengabaikan kebersihan lingkungan demi hasil instan',
      'Bekerja sendiri tanpa mau berdiskusi dengan teman kelompok',
    ],
    correctIndex: 1,
    explanationCorrect:
      'Luar biasa! Memanfaatkan karung bekas dan kompos mencerminkan kepedulian lingkungan, sedangkan piket terjadwal menunjukkan disiplin, tanggung jawab, dan kerja sama.',
    explanationHint:
      'Amati nilai positif dari daur ulang karung/kompos serta pembagian jadwal piket bersama kelompok.',
  },
];

export const BADGE_DEFINITIONS: Record<
  string,
  { name: string; description: string; colorClass: string }
> = {
  'badge-kenal': {
    name: 'Sahabat Pangan Lokal',
    description: 'Mengenal konsep dasar budidaya & keragaman ubi jalar.',
    colorClass: 'text-amber-700 bg-amber-50 border-amber-200',
  },
  'badge-anatomi': {
    name: 'Penjelajah Anatomi Ubi',
    description: 'Mengidentifikasi seluruh bagian tanaman ubi dan fungsinya di 3D.',
    colorClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  },
  'badge-lahan': {
    name: 'Arsitek Kebun Gembur',
    description: 'Menyusun tahapan budidaya dan mempraktikkan olah lahan.',
    colorClass: 'text-orange-700 bg-orange-50 border-orange-200',
  },
  'badge-bibit': {
    name: 'Selektor Bibit Unggul',
    description: 'Memilih stek sehat 20–25 cm dan menanam miring 45 derajat.',
    colorClass: 'text-lime-700 bg-lime-50 border-lime-200',
  },
  'badge-karung': {
    name: 'Inovator Karung Hijau',
    description: 'Merakit media tanam karung ramah lingkungan dan membandingkan metode.',
    colorClass: 'text-teal-700 bg-teal-50 border-teal-200',
  },
  'badge-rawat': {
    name: 'Dokter Kebun Peduli',
    description: 'Menyelesaikan 4 kasus permasalahan perawatan tanaman ubi.',
    colorClass: 'text-sky-700 bg-sky-50 border-sky-200',
  },
  'badge-panen': {
    name: 'Petani Muda Mandiri',
    description: 'Memanen umbi dengan teknik aman dan menyelesaikan seluruh misi.',
    colorClass: 'text-rose-700 bg-rose-50 border-rose-200',
  },
};

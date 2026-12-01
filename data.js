// =========================================================
//  DATA RUMAH ADAT INDONESIA (38 provinsi)
//  Untuk menambah rumah adat, salin satu objek { ... } lalu ubah isinya.
//
//  Kolom:
//  nama, namaLain (boleh kosong), provinsi, provinsiLain (opsional),
//  suku, wilayah, gaya (bentuk ilustrasi), bahan, fungsi,
//  deskripsi, ciri [daftar], bagian [daftar, opsional], makna, fakta
//
//  Pilihan "gaya": gonjong, pelana, panggung, limas, joglo, curam,
//  perahu, panjang, kerucut, bulat, terbuka, menara, seribu,
//  nias, karo, rakit
// =========================================================
const dataRumah = [
  // =================== SUMATERA ===================
  {
    nama: "Krong Bade", namaLain: "Rumoh Aceh", provinsi: "Aceh", suku: "Aceh", wilayah: "Sumatera", gaya: "panggung",
    bahan: "Kayu, papan, dan atap daun rumbia",
    fungsi: "Tempat tinggal keluarga",
    deskripsi: "Rumah adat Aceh berupa rumah panggung tinggi yang memanjang dari timur ke barat dan seluruhnya terbuat dari kayu.",
    ciri: ["Rumah panggung dengan tinggi kolong sekitar 2–3 meter", "Bangunan memanjang dari arah timur ke barat", "Tangga masuk di bagian depan dengan anak tangga berjumlah ganjil", "Dinding dihiasi ukiran bermotif flora"],
    bagian: ["Seuramoe keue (serambi depan)", "Seuramoe teungoh (serambi tengah)", "Seuramoe likot (serambi belakang)", "Rumoh dapu (dapur)"],
    makna: "Arah bangunan yang memanjang timur–barat dipercaya berkaitan dengan arah kiblat. Tangga berjumlah ganjil juga dikaitkan dengan nilai religius masyarakat Aceh.",
    fakta: "Kolong Krong Bade biasa dipakai untuk menyimpan hasil panen, menenun, atau tempat beraktivitas di siang hari."
  },
  {
    nama: "Rumah Bolon", namaLain: "Ruma Bolon", provinsi: "Sumatera Utara", suku: "Batak Toba", wilayah: "Sumatera", gaya: "pelana",
    bahan: "Kayu, ijuk, dan bambu",
    fungsi: "Tempat tinggal beberapa keluarga",
    deskripsi: "Rumah adat Batak Toba berbentuk panggung persegi panjang dengan atap pelana tinggi yang melengkung di kedua ujungnya.",
    ciri: ["Rumah panggung dengan tiang kayu besar", "Atap pelana tinggi dari ijuk, melengkung di kedua ujung", "Ruang dalam tanpa sekat", "Ornamen gorga berwarna merah, putih, dan hitam"],
    bagian: ["Jabu Bolon (ruang keluarga besar)", "Jabu Parsakitan (ruang musyawarah)", "Kolong (kandang ternak)"],
    makna: "Tiga warna gorga melambangkan banyak hal dalam kosmologi Batak: merah untuk keberanian, putih untuk kesucian, dan hitam untuk kepemimpinan dan kekuatan.",
    fakta: "Pada masa lalu, satu Rumah Bolon bisa dihuni beberapa keluarga sekaligus tanpa sekat dinding."
  },
  {
    nama: "Omo Sebua", namaLain: "Rumah besar Nias", provinsi: "Sumatera Utara", suku: "Nias", wilayah: "Sumatera", gaya: "nias",
    bahan: "Kayu keras (ulin dan kayu hitam), batu, dan rumbia",
    fungsi: "Rumah kepala adat atau bangsawan",
    deskripsi: "Rumah adat Nias yang paling megah, berdiri di tengah desa sebagai tempat tinggal kepala adat. Atapnya sangat tinggi, bisa mencapai sekitar 16 meter.",
    ciri: ["Bertumpu pada tiang-tiang kayu besar yang diletakkan di atas batu", "Ada tiang-tiang miring (diagonal) yang saling silang untuk memperkuat bangunan", "Atap sangat tinggi dan curam dengan bagian depan menjorok", "Satu-satunya jalan masuk adalah tangga sempit menuju pintu kecil"],
    bagian: ["Tiang tegak dan tiang diagonal penyangga", "Ruang utama di lantai atas", "Tangga dan pintu masuk sempit"],
    makna: "Desainnya yang sulit dimasuki dahulu berfungsi sebagai pertahanan, karena pada masa lalu sering terjadi perang antardesa di Nias.",
    fakta: "Saat gempa besar Nias tahun 2005, banyak rumah tradisional Nias tetap berdiri, karena tiang diagonal dan sambungan kayunya lentur menahan guncangan."
  },
  {
    nama: "Omo Hada", namaLain: "Rumah rakyat Nias", provinsi: "Sumatera Utara", suku: "Nias", wilayah: "Sumatera", gaya: "nias",
    bahan: "Kayu, bambu, dan rumbia",
    fungsi: "Tempat tinggal masyarakat Nias",
    deskripsi: "Rumah tradisional masyarakat Nias pada umumnya. Bentuknya mirip Omo Sebua tetapi ukurannya lebih kecil, dan biasanya berjajar rapi di sepanjang jalan desa.",
    ciri: ["Rumah panggung dengan tiang tegak dan tiang miring", "Berjajar saling berdampingan di kiri-kanan jalan desa", "Atap tinggi dan curam dari rumbia", "Di Nias Selatan bentuknya persegi panjang, di Nias Utara ada yang berbentuk oval"],
    makna: "Susunan rumah yang berjajar dan saling berhadapan mencerminkan kehidupan masyarakat Nias yang komunal dan saling menjaga.",
    fakta: "Desa adat Bawömataluo di Nias Selatan terkenal dengan deretan Omo Hada dan tradisi lompat batu (fahombo)."
  },
  {
    nama: "Siwaluh Jabu", namaLain: "Rumah adat Karo", provinsi: "Sumatera Utara", suku: "Karo", wilayah: "Sumatera", gaya: "karo",
    bahan: "Kayu, bambu, dan ijuk",
    fungsi: "Tempat tinggal delapan keluarga",
    deskripsi: "Rumah adat suku Karo berbentuk panggung besar dengan atap bertingkat dari ijuk, dihuni oleh beberapa keluarga sekaligus.",
    ciri: ["Rumah panggung besar tanpa sekat", "Atap ijuk bertingkat dengan ujung berhias kepala kerbau", "Dibangun tanpa paku, menggunakan pasak dan ikatan", "Dapur dipakai bersama oleh dua keluarga"],
    makna: "\"Siwaluh jabu\" berarti delapan keluarga. Pembagian ruang di dalamnya mengikuti aturan kekerabatan adat Karo.",
    fakta: "Desa Lingga di Kabupaten Karo terkenal sebagai salah satu desa dengan Siwaluh Jabu yang masih terjaga."
  },
  {
    nama: "Rumah Gadang", namaLain: "Rumah Bagonjong", provinsi: "Sumatera Barat", suku: "Minangkabau", wilayah: "Sumatera", gaya: "gonjong",
    bahan: "Kayu dan ijuk",
    fungsi: "Tempat tinggal keluarga besar dan pusat kegiatan adat",
    deskripsi: "Rumah adat suku Minangkabau yang terkenal dengan atap runcing melengkung ke atas, disebut gonjong.",
    ciri: ["Atap gonjong runcing menyerupai tanduk kerbau", "Rumah panggung memanjang", "Dinding penuh ukiran bermotif alam", "Lantai di kedua ujung bisa lebih tinggi (anjuang)"],
    bagian: ["Biliak (kamar)", "Anjuang (ruang di ujung rumah)", "Rangkiang (lumbung padi di halaman)", "Dapur di bagian belakang"],
    makna: "Ukiran motif alam mencerminkan falsafah Minangkabau \"alam takambang jadi guru\": alam yang terbentang menjadi guru kehidupan.",
    fakta: "Rumah Gadang dihuni keluarga besar dari garis keturunan ibu (matrilineal). Kamar-kamarnya diperuntukkan bagi anak perempuan yang sudah menikah."
  },
  {
    nama: "Selaso Jatuh Kembar", provinsi: "Riau", suku: "Melayu", wilayah: "Sumatera", gaya: "panggung",
    bahan: "Kayu",
    fungsi: "Balai pertemuan dan musyawarah adat",
    deskripsi: "Bangunan adat Melayu Riau yang tidak dipakai sebagai tempat tinggal, melainkan untuk pertemuan dan acara adat.",
    ciri: ["Memiliki dua selasar (selaso) di bagian depan", "Berbentuk rumah panggung", "Ujung atap dihiasi ornamen selembayung", "Ruang tengah luas tanpa kamar"],
    makna: "Selasar yang terbuka menunjukkan keterbukaan masyarakat Melayu dalam bermusyawarah.",
    fakta: "\"Selaso jatuh\" berarti selasar yang lantainya lebih rendah dari lantai ruang tengah."
  },
  {
    nama: "Belah Bubung", namaLain: "Rumah Rabung", provinsi: "Kepulauan Riau", suku: "Melayu", wilayah: "Sumatera", gaya: "pelana",
    bahan: "Kayu, bambu, dan daun nipah atau rumbia",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah adat Melayu Kepulauan Riau yang dinamai dari bentuk atapnya yang tampak seperti terbelah.",
    ciri: ["Atap tampak terbelah dua", "Berbentuk rumah panggung", "Terbuat dari bahan alam", "Dihiasi ukiran khas Melayu"],
    makna: "Rumah panggung menyesuaikan dengan kondisi wilayah kepulauan yang dekat dengan laut dan sungai.",
    fakta: "Rumah Belah Bubung juga dikenal dengan sebutan Rumah Rabung atau Rumah Bubung Melayu."
  },
  {
    nama: "Rumah Limas Potong", provinsi: "Kepulauan Riau", suku: "Melayu", wilayah: "Sumatera", gaya: "limas",
    bahan: "Kayu dan seng",
    fungsi: "Tempat tinggal dan acara adat",
    deskripsi: "Rumah panggung khas Melayu Kepulauan Riau dengan atap limas yang ujungnya terpotong.",
    ciri: ["Rumah panggung dengan dinding papan tegak", "Atap limas dengan lima bubungan", "Atap sering berwarna merah", "Tangga di bagian depan"],
    makna: "Bentuk panggung menjaga rumah dari air pasang dan kelembapan di daerah pesisir.",
    fakta: "Rumah Limas Potong sering disebut sebagai salah satu rumah adat resmi Provinsi Kepulauan Riau."
  },
  {
    nama: "Kajang Leko", namaLain: "Rumah Panggung Jambi", provinsi: "Jambi", suku: "Melayu Jambi", wilayah: "Sumatera", gaya: "perahu",
    bahan: "Kayu",
    fungsi: "Tempat tinggal dan musyawarah",
    deskripsi: "Rumah adat Jambi berbentuk panggung dengan bubungan atap melengkung seperti perahu.",
    ciri: ["Ujung bubungan atap melengkung ke atas", "Berbentuk rumah panggung", "Terbagi atas beberapa ruangan dengan fungsi berbeda", "Dinding dihiasi ukiran bermotif flora"],
    makna: "Atap berbentuk perahu mencerminkan kedekatan masyarakat Melayu Jambi dengan sungai sebagai jalur kehidupan.",
    fakta: "Bentuk atap Kajang Leko dikenal dengan sebutan \"gajah mabuk\"."
  },
  {
    nama: "Rumah Limas", namaLain: "Rumah Bari", provinsi: "Sumatera Selatan", suku: "Palembang", wilayah: "Sumatera", gaya: "limas",
    bahan: "Kayu unglen dan kayu tembesu",
    fungsi: "Tempat tinggal dan tempat acara adat",
    deskripsi: "Rumah adat Palembang yang namanya diambil dari atapnya yang berbentuk limas.",
    ciri: ["Atap berbentuk limas", "Lantai bertingkat-tingkat (kekijing)", "Hampir seluruhnya terbuat dari kayu", "Ukiran berwarna emas dan merah"],
    bagian: ["Pagar tenggalung (ruang depan)", "Kekijing (lantai bertingkat)", "Gegajah (ruang utama)", "Dapur di bagian belakang"],
    makna: "Tingkatan lantai kekijing melambangkan susunan sosial dalam masyarakat Palembang.",
    fakta: "Tingkatan lantai menentukan tempat duduk tamu dalam acara adat sesuai kedudukannya."
  },
  {
    nama: "Rumah Rakit", provinsi: "Kepulauan Bangka Belitung", suku: "Melayu Bangka", wilayah: "Sumatera", gaya: "rakit",
    bahan: "Bambu besar, kayu, dan daun nipah",
    fungsi: "Tempat tinggal masyarakat tepi sungai",
    deskripsi: "Rumah yang dibangun di atas rakit dan mengapung di sungai. Gaya bangunannya memadukan unsur Melayu dengan sedikit pengaruh Tionghoa.",
    ciri: ["Mengapung di atas rakit bambu atau balok kayu", "Dinding papan atau anyaman bambu", "Atap daun nipah diikat rotan", "Diikat ke tiang di tepi sungai agar tidak hanyut"],
    makna: "Rumah Rakit menunjukkan cara masyarakat beradaptasi dengan kehidupan di sungai.",
    fakta: "Rumah rakit dipercaya sudah ada sejak masa Sriwijaya, dan dahulu juga dipakai sebagai gudang barang dagangan."
  },
  {
    nama: "Bubungan Lima", provinsi: "Bengkulu", suku: "Melayu Bengkulu", wilayah: "Sumatera", gaya: "limas",
    bahan: "Kayu medang kemuning dan papan",
    fungsi: "Acara adat dan tempat tinggal",
    deskripsi: "Rumah adat Bengkulu berbentuk panggung yang namanya merujuk pada bentuk bubungan atapnya.",
    ciri: ["Berbentuk rumah panggung", "Tiang-tiang kayu yang kokoh", "Atap bubungan yang khas", "Tangga di bagian depan"],
    makna: "Bentuk panggung membantu rumah tetap aman dari banjir dan binatang buas.",
    fakta: "Rumah Bubungan Lima umumnya dibangun dari kayu medang kemuning yang dikenal kuat."
  },
  {
    nama: "Nuwo Sesat", namaLain: "Sesat Balai Agung", provinsi: "Lampung", suku: "Lampung", wilayah: "Sumatera", gaya: "panggung",
    bahan: "Kayu",
    fungsi: "Balai pertemuan adat",
    deskripsi: "Bangunan adat Lampung yang menjadi tempat para pemuka adat (penyimbang) bermusyawarah.",
    ciri: ["Berbentuk rumah panggung", "Ruang dalam yang luas", "Dihiasi ornamen khas Lampung", "Dilengkapi tangga masuk di depan"],
    makna: "Nuwo Sesat melambangkan persatuan dan musyawarah dalam masyarakat adat Lampung.",
    fakta: "Kata \"sesat\" dalam Nuwo Sesat merujuk pada balai adat, bukan berarti tersesat."
  },

  // =================== JAWA ===================
  {
    nama: "Rumah Kebaya", namaLain: "Rumah Bapang", provinsi: "DKI Jakarta", suku: "Betawi", wilayah: "Jawa", gaya: "limas",
    bahan: "Kayu dan genteng",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah adat Betawi yang atapnya menyerupai lipatan kain kebaya bila dilihat dari samping.",
    ciri: ["Atap mirip lipatan kebaya", "Teras depan yang luas (langkan)", "Terdapat balai-balai untuk menerima tamu", "Ukiran gigi balang di lisplang atap"],
    bagian: ["Langkan (teras depan)", "Paseban (ruang tamu)", "Ruang tengah (pangkeng)", "Dapur"],
    makna: "Ukiran gigi balang melambangkan kejujuran, kerja keras, dan keuletan.",
    fakta: "Teras yang luas mencerminkan sifat masyarakat Betawi yang terbuka terhadap tamu."
  },
  {
    nama: "Sulah Nyanda", namaLain: "Rumah Baduy", provinsi: "Banten", suku: "Baduy", wilayah: "Jawa", gaya: "pelana",
    bahan: "Bambu, kayu, dan ijuk atau daun kiray",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah adat masyarakat Baduy berupa rumah panggung sederhana dari bahan alam, dibangun secara gotong royong.",
    ciri: ["Rumah panggung dari bambu", "Dibangun tanpa paku", "Bentuknya seragam antar rumah", "Tiang bertumpu pada batu tanpa meratakan tanah"],
    bagian: ["Sosoro (teras depan)", "Tepas (ruang tengah)", "Imah (ruang dalam dan dapur)"],
    makna: "Masyarakat Baduy tidak meratakan tanah saat membangun rumah sebagai wujud menjaga alam apa adanya.",
    fakta: "Masyarakat Baduy membangun rumah tanpa paku, dengan pasak dan ikatan tali."
  },
  {
    nama: "Imah Julang Ngapak", provinsi: "Jawa Barat", suku: "Sunda", wilayah: "Jawa", gaya: "pelana",
    bahan: "Bambu, kayu, dan ijuk",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah adat Sunda dengan atap melebar di kedua sisi seperti burung yang mengepakkan sayap.",
    ciri: ["Atap melebar seperti sayap burung", "Rumah panggung rendah", "Menggunakan bambu, kayu, dan ijuk", "Ujung bubungan dihiasi cagak gunting"],
    makna: "Bentuk panggung rendah dalam rumah Sunda melambangkan keseimbangan antara dunia atas dan dunia bawah.",
    fakta: "\"Julang ngapak\" berarti burung julang yang sedang mengepakkan sayap."
  },
  {
    nama: "Keraton Kasepuhan", provinsi: "Jawa Barat", suku: "Sunda-Cirebon", wilayah: "Jawa", gaya: "limas",
    bahan: "Batu bata, kayu, dan genteng",
    fungsi: "Istana Kesultanan Cirebon",
    deskripsi: "Peninggalan Kesultanan Cirebon yang sering disebut sebagai rumah adat Jawa Barat. Merupakan perluasan dari Keraton Pakungwati.",
    ciri: ["Kompleks istana dengan banyak bangunan", "Pintu gerbang dan tembok bata merah", "Dinding dihiasi piring keramik", "Perpaduan gaya Jawa, Islam, Tionghoa, dan Eropa"],
    makna: "Perpaduan berbagai gaya menunjukkan Cirebon sebagai kota pelabuhan yang terbuka terhadap banyak budaya.",
    fakta: "Keraton Kasepuhan masih berdiri dan bisa dikunjungi di Kota Cirebon."
  },
  {
    nama: "Joglo", namaLain: "Omah Joglo", provinsi: "Jawa Tengah", suku: "Jawa", wilayah: "Jawa", gaya: "joglo",
    bahan: "Kayu jati dan genteng",
    fungsi: "Tempat tinggal dan menerima tamu",
    deskripsi: "Rumah tradisional Jawa dengan atap tinggi bersusun yang ditopang empat tiang utama.",
    ciri: ["Atap tinggi bersusun di bagian tengah", "Ditopang empat tiang utama (soko guru)", "Pendapa terbuka di bagian depan", "Ukiran kayu jati di bagian dalam"],
    bagian: ["Pendapa (ruang terbuka untuk tamu)", "Pringgitan (ruang pertunjukan wayang)", "Dalem (ruang keluarga)", "Senthong (tiga kamar di belakang)"],
    makna: "Empat soko guru dikaitkan dengan empat arah mata angin dan keseimbangan hidup.",
    fakta: "Dahulu rumah joglo umumnya dimiliki kalangan bangsawan atau orang berada, karena butuh banyak kayu berkualitas."
  },
  {
    nama: "Joglo Pencu", namaLain: "Rumah Kudus", provinsi: "Jawa Tengah", suku: "Jawa", wilayah: "Jawa", gaya: "joglo",
    bahan: "Kayu jati",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah adat khas Kudus dengan atap joglo yang menjulang lancip (pencu) dan ukiran kayu yang sangat rumit.",
    ciri: ["Atap joglo menjulang lancip", "Hampir seluruh dinding berukir", "Terbuat dari kayu jati pilihan", "Bangunan dapat dibongkar-pasang"],
    makna: "Ukirannya memadukan motif Hindu, Islam, Tionghoa, dan Eropa, cerminan keragaman budaya di Kudus.",
    fakta: "Karena dibangun dengan sistem bongkar-pasang, ada rumah Kudus yang dipindahkan utuh ke tempat lain."
  },
  {
    nama: "Bangsal Kencono", provinsi: "DI Yogyakarta", suku: "Jawa", wilayah: "Jawa", gaya: "joglo",
    bahan: "Kayu jati",
    fungsi: "Bangunan utama keraton untuk upacara",
    deskripsi: "Bangunan utama di Keraton Yogyakarta dengan arsitektur joglo yang megah.",
    ciri: ["Bergaya joglo", "Ditopang banyak tiang kayu", "Ornamen berwarna emas", "Lantai marmer yang ditinggikan"],
    makna: "Ornamen di Bangsal Kencono memadukan unsur Hindu, Buddha, Islam, dan Jawa.",
    fakta: "Bangsal Kencono berada di kompleks Keraton Yogyakarta dan digunakan untuk upacara kerajaan."
  },
  {
    nama: "Rumah Osing", provinsi: "Jawa Timur", suku: "Osing", wilayah: "Jawa", gaya: "limas",
    bahan: "Kayu",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah adat suku Osing di Banyuwangi yang dibedakan dari jumlah sisi atapnya.",
    ciri: ["Terbuat dari kayu", "Ada tiga jenis: tikel balung, crocogan, dan baresan", "Dinding papan kayu berukir", "Halaman luas di depan rumah"],
    bagian: ["Bale (ruang tamu)", "Jrumah (ruang keluarga dan kamar)", "Pawon (dapur)"],
    makna: "Jenis atap menunjukkan kemampuan ekonomi dan perjalanan hidup pemiliknya.",
    fakta: "Desa Kemiren di Banyuwangi dikenal sebagai desa adat Osing dengan rumah-rumah tradisional yang terjaga."
  },
  {
    nama: "Tanean Lanjhang", namaLain: "Halaman panjang", provinsi: "Jawa Timur", suku: "Madura", wilayah: "Jawa", gaya: "limas",
    bahan: "Kayu, bambu, dan genteng",
    fungsi: "Permukiman satu keluarga besar",
    deskripsi: "Permukiman tradisional Madura berupa deretan rumah yang berjajar mengelilingi satu halaman panjang.",
    ciri: ["Rumah-rumah berjajar dari barat ke timur", "Halaman panjang di tengah (tanean)", "Ada langgar (musala) di ujung barat", "Dapur dan kandang di sisi seberang"],
    bagian: ["Roma (rumah tinggal)", "Langgar (musala)", "Dhapor (dapur)", "Kandang ternak"],
    makna: "Rumah orang tua berada paling barat, lalu anak-anak perempuannya di sebelah timur. Susunan ini menjaga ikatan keluarga besar.",
    fakta: "\"Tanean lanjhang\" dalam bahasa Madura berarti halaman panjang."
  },

  // =================== BALI & NUSA TENGGARA ===================
  {
    nama: "Rumah Adat Bali", namaLain: "Gapura Candi Bentar", provinsi: "Bali", suku: "Bali", wilayah: "Bali & Nusa Tenggara", gaya: "limas",
    bahan: "Batu bata, batu paras, kayu, dan alang-alang",
    fungsi: "Kompleks tempat tinggal keluarga",
    deskripsi: "Bukan satu bangunan, melainkan kompleks beberapa bale dalam satu pekarangan yang dikelilingi tembok.",
    ciri: ["Terdiri atas beberapa bangunan (bale)", "Tata letak mengikuti Asta Kosala Kosali", "Pintu masuk berupa gapura candi bentar", "Ada pura keluarga (sanggah/merajan)"],
    bagian: ["Sanggah/merajan (tempat sembahyang)", "Bale meten (kamar kepala keluarga)", "Bale dangin (upacara adat)", "Bale dauh (ruang tamu)", "Paon (dapur)", "Jineng (lumbung)"],
    makna: "Tata letaknya mengikuti konsep Tri Hita Karana: hubungan harmonis antara manusia dengan Tuhan, sesama manusia, dan alam.",
    fakta: "Asta Kosala Kosali mengatur tata letak bangunan, bahkan ukurannya disesuaikan dengan ukuran tubuh pemilik rumah."
  },
  {
    nama: "Bale Tani", namaLain: "Rumah Sasak", provinsi: "Nusa Tenggara Barat", suku: "Sasak", wilayah: "Bali & Nusa Tenggara", gaya: "limas",
    bahan: "Bambu, tanah liat, dan alang-alang",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah adat suku Sasak di Lombok dengan atap alang-alang dan lantai tanah.",
    ciri: ["Atap dari alang-alang yang rendah", "Lantai dari tanah liat", "Dinding anyaman bambu (bedek)", "Pintu masuk rendah sehingga tamu harus menunduk"],
    makna: "Pintu yang rendah membuat tamu menunduk sebagai tanda hormat kepada pemilik rumah.",
    fakta: "Di Desa Sade, lantai rumah dipel dengan kotoran kerbau agar kuat dan tidak berdebu."
  },
  {
    nama: "Dalam Loka", provinsi: "Nusa Tenggara Barat", suku: "Samawa (Sumbawa)", wilayah: "Bali & Nusa Tenggara", gaya: "panggung",
    bahan: "Kayu",
    fungsi: "Istana Kesultanan Sumbawa",
    deskripsi: "Bekas istana Kesultanan Sumbawa berupa rumah panggung kayu yang besar.",
    ciri: ["Rumah panggung berukuran besar", "Ditopang 99 tiang", "Hanya memiliki satu pintu utama", "Dahulu menjadi pusat pemerintahan"],
    makna: "Jumlah 99 tiang melambangkan 99 nama Allah (Asmaul Husna).",
    fakta: "Istana Dalam Loka dibangun pada masa Sultan Muhammad Jalaluddin III sekitar tahun 1885."
  },
  {
    nama: "Mbaru Niang", provinsi: "Nusa Tenggara Timur", suku: "Manggarai", wilayah: "Bali & Nusa Tenggara", gaya: "kerucut",
    bahan: "Kayu, bambu, dan ijuk",
    fungsi: "Tempat tinggal beberapa keluarga",
    deskripsi: "Rumah adat berbentuk kerucut tinggi di Desa Wae Rebo, Manggarai, yang terletak di pegunungan.",
    ciri: ["Berbentuk kerucut dengan atap ijuk hingga ke tanah", "Terdiri dari lima tingkat", "Dihuni enam sampai delapan keluarga", "Di Wae Rebo hanya ada tujuh rumah"],
    bagian: ["Lutur (tempat tinggal keluarga)", "Lobo (penyimpanan bahan makanan)", "Lentar (penyimpanan benih)", "Lempa rae (cadangan makanan)", "Hekang kode (tempat sesajian)"],
    makna: "Tujuh rumah di Wae Rebo dipercaya melambangkan penghormatan kepada tujuh arah puncak gunung di sekitarnya.",
    fakta: "Wae Rebo meraih UNESCO Asia-Pacific Award for Cultural Heritage Conservation tahun 2012."
  },
  {
    nama: "Uma Mbatangu", namaLain: "Rumah Menara Sumba", provinsi: "Nusa Tenggara Timur", suku: "Sumba", wilayah: "Bali & Nusa Tenggara", gaya: "menara",
    bahan: "Kayu, bambu, dan alang-alang",
    fungsi: "Tempat tinggal dan menyimpan pusaka",
    deskripsi: "Rumah adat Sumba dengan atap menjulang tinggi seperti menara di bagian tengah.",
    ciri: ["Atap menara yang tinggi", "Berbentuk rumah panggung", "Atap dari alang-alang", "Tanduk kerbau atau rahang babi dipajang di dalam"],
    bagian: ["Kolong (kandang ternak)", "Ruang tengah (tempat tinggal)", "Menara (menyimpan pusaka)"],
    makna: "Tiga tingkat rumah melambangkan dunia bawah, dunia manusia, dan dunia roh.",
    fakta: "Menara atap dipercaya sebagai tempat roh leluhur (marapu) dan tempat menyimpan benda pusaka."
  },
  {
    nama: "Rumah Musalaki", provinsi: "Nusa Tenggara Timur", suku: "Lio (Ende)", wilayah: "Bali & Nusa Tenggara", gaya: "curam",
    bahan: "Kayu, bambu, alang-alang, dan batu",
    fungsi: "Rumah kepala adat dan tempat ritual",
    deskripsi: "Rumah tinggal kepala suku (mosalaki) masyarakat Lio di Ende sekaligus tempat upacara adat dan keagamaan.",
    ciri: ["Berdiri di atas pondasi batu besar", "Atap tinggi dari alang-alang", "Dihiasi ukiran khas Lio", "Hanya kepala adat yang tinggal di dalamnya"],
    makna: "\"Mosalaki\" berarti pemimpin adat, sehingga rumah ini melambangkan kepemimpinan dalam masyarakat Lio.",
    fakta: "Rumah Musalaki sering disebut sebagai rumah adat resmi Provinsi Nusa Tenggara Timur."
  },
  {
    nama: "Lopo", namaLain: "Ume Lopo", provinsi: "Nusa Tenggara Timur", suku: "Atoni (Dawan)", wilayah: "Bali & Nusa Tenggara", gaya: "kerucut",
    bahan: "Kayu, bambu, dan alang-alang",
    fungsi: "Lumbung dan tempat berkumpul",
    deskripsi: "Bangunan tradisional masyarakat Atoni di Pulau Timor berbentuk bulat dengan atap kerucut yang hampir menyentuh tanah.",
    ciri: ["Berbentuk bulat dengan atap kerucut", "Bagian bawah terbuka tanpa dinding", "Bagian atas dipakai menyimpan hasil panen", "Ditopang empat tiang utama"],
    makna: "Bagian bawah yang terbuka menjadi tempat musyawarah dan menerima tamu, melambangkan keterbukaan.",
    fakta: "Selain Lopo, masyarakat Atoni juga memiliki Ume Kbubu, rumah bulat tertutup untuk tempat tinggal."
  },

  // =================== KALIMANTAN ===================
  {
    nama: "Rumah Panjang", namaLain: "Rumah Radakng", provinsi: "Kalimantan Barat", suku: "Dayak", wilayah: "Kalimantan", gaya: "panjang",
    bahan: "Kayu ulin dan kayu lainnya",
    fungsi: "Tempat tinggal bersama",
    deskripsi: "Rumah panjang suku Dayak di Kalimantan Barat yang dihuni banyak keluarga di bawah satu atap.",
    ciri: ["Bangunannya sangat panjang, bisa lebih dari 100 meter", "Rumah panggung yang tinggi", "Dihuni banyak keluarga sekaligus", "Tangga dari satu batang kayu"],
    makna: "Rumah Panjang menjadi pusat kehidupan sosial dan simbol kebersamaan masyarakat Dayak.",
    fakta: "Rumah Radakng di Pontianak merupakan replika rumah panjang yang termasuk salah satu terbesar di Indonesia."
  },
  {
    nama: "Rumah Betang", provinsi: "Kalimantan Tengah", suku: "Dayak Ngaju", wilayah: "Kalimantan", gaya: "panjang",
    bahan: "Kayu ulin",
    fungsi: "Tempat tinggal bersama",
    deskripsi: "Rumah panjang suku Dayak di Kalimantan Tengah yang ditopang tiang-tiang tinggi.",
    ciri: ["Rumah panggung dengan tiang tinggi", "Bangunan memanjang dari hulu ke hilir sungai", "Dapat menampung hingga sekitar 150 orang", "Ada patung kayu (sapundu) di halaman"],
    makna: "Tinggal bersama di Rumah Betang menanamkan nilai gotong royong dan musyawarah.",
    fakta: "Tiang yang tinggi melindungi penghuni dari banjir dan serangan binatang buas."
  },
  {
    nama: "Bubungan Tinggi", namaLain: "Rumah Banjar", provinsi: "Kalimantan Selatan", suku: "Banjar", wilayah: "Kalimantan", gaya: "curam",
    bahan: "Kayu ulin",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah adat Banjar dengan atap yang sangat curam dan menjulang tinggi.",
    ciri: ["Atap curam sekitar 45 derajat", "Rumah panggung dari kayu ulin", "Tangga di bagian depan", "Lantai bertingkat dari depan ke belakang"],
    makna: "Atap yang curam mampu mengalirkan air hujan deras dengan cepat.",
    fakta: "Kayu ulin dikenal sebagai kayu besi karena sangat kuat dan semakin keras bila terkena air."
  },
  {
    nama: "Lamin", provinsi: "Kalimantan Timur", suku: "Dayak Kenyah", wilayah: "Kalimantan", gaya: "panjang",
    bahan: "Kayu ulin",
    fungsi: "Tempat tinggal bersama",
    deskripsi: "Rumah panjang suku Dayak di Kalimantan Timur yang penuh ukiran dan lukisan berwarna.",
    ciri: ["Rumah panggung memanjang", "Ukiran dan lukisan warna-warni", "Hiasan kepala naga di atap", "Patung kayu (totem) di halaman"],
    makna: "Warna kuning, merah, biru, dan putih pada ukirannya masing-masing memiliki makna simbolis bagi masyarakat Dayak.",
    fakta: "Satu Lamin dapat menampung puluhan keluarga."
  },
  {
    nama: "Rumah Baloy", provinsi: "Kalimantan Utara", suku: "Tidung", wilayah: "Kalimantan", gaya: "panggung",
    bahan: "Kayu ulin",
    fungsi: "Balai adat dan tempat tinggal",
    deskripsi: "Rumah adat suku Tidung berbentuk panggung dari kayu ulin.",
    ciri: ["Rumah panggung dari kayu ulin", "Menghadap ke arah utara", "Pintu utama berada di sisi selatan", "Ornamen khas suku Tidung"],
    makna: "Arah bangunan yang khas mencerminkan tradisi dan kepercayaan masyarakat Tidung.",
    fakta: "Rumah Baloy menjadi simbol budaya suku Tidung, salah satu suku asli Kalimantan Utara."
  },

  // =================== SULAWESI ===================
  {
    nama: "Walewangko", namaLain: "Rumah Pewaris", provinsi: "Sulawesi Utara", suku: "Minahasa", wilayah: "Sulawesi", gaya: "panggung",
    bahan: "Kayu",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah adat Minahasa berupa rumah panggung kayu yang kokoh.",
    ciri: ["Berbentuk rumah panggung", "Dua tangga di bagian depan", "Tiang kayu besar tanpa sambungan", "Terbuat dari kayu"],
    makna: "Dua tangga di kiri dan kanan dikaitkan dengan kepercayaan untuk menolak roh jahat.",
    fakta: "Walewangko juga dikenal dengan sebutan Rumah Pewaris."
  },
  {
    nama: "Dulohupa", provinsi: "Gorontalo", suku: "Gorontalo", wilayah: "Sulawesi", gaya: "panggung",
    bahan: "Kayu",
    fungsi: "Balai musyawarah adat",
    deskripsi: "Bangunan adat Gorontalo berbentuk panggung yang digunakan untuk bermusyawarah.",
    ciri: ["Berbentuk rumah panggung", "Tangga di kedua sisi depan (tolitihu)", "Atap bergaya pelana", "Tiang kayu sekaligus menjadi hiasan"],
    makna: "Dulohupa melambangkan budaya musyawarah untuk mufakat masyarakat Gorontalo.",
    fakta: "Kata \"dulohupa\" berarti mufakat atau musyawarah."
  },
  {
    nama: "Souraja", namaLain: "Banua Mbaso", provinsi: "Sulawesi Tengah", suku: "Kaili", wilayah: "Sulawesi", gaya: "limas",
    bahan: "Kayu",
    fungsi: "Tempat tinggal raja atau bangsawan",
    deskripsi: "Rumah adat suku Kaili di Sulawesi Tengah yang dahulu menjadi tempat tinggal raja dan keluarga bangsawan.",
    ciri: ["Rumah panggung besar", "Atap berbentuk piramida", "Ukiran kayu di dinding dan lisplang", "Terdiri atas tiga ruang utama"],
    bagian: ["Lonta karavana (ruang depan untuk tamu)", "Lonta tatangana (ruang tengah)", "Lonta rarana (ruang belakang)"],
    makna: "Pembagian ruang dari depan ke belakang mencerminkan aturan adat dalam menerima tamu.",
    fakta: "Souraja di Kota Palu kini dijadikan cagar budaya."
  },
  {
    nama: "Tambi", provinsi: "Sulawesi Tengah", suku: "Lore", wilayah: "Sulawesi", gaya: "curam",
    bahan: "Kayu, bambu, dan ijuk atau rumbia",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah adat Sulawesi Tengah dengan atap menjulang yang hampir menyentuh tanah.",
    ciri: ["Atap curam hampir menyentuh tanah", "Rumah panggung rendah", "Tangga di bagian depan", "Hanya ada satu ruang utama"],
    makna: "Bentuk atap yang besar melindungi penghuni dari panas dan hujan pegunungan.",
    fakta: "Atap Tambi yang sangat lebar sekaligus berfungsi sebagai dinding."
  },
  {
    nama: "Rumah Boyang", provinsi: "Sulawesi Barat", suku: "Mandar", wilayah: "Sulawesi", gaya: "panggung",
    bahan: "Kayu dan batu",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah adat suku Mandar berupa rumah panggung kayu yang tiangnya bertumpu pada batu.",
    ciri: ["Berbentuk rumah panggung", "Tiang bertumpu pada batu datar", "Tangga di bagian depan", "Atap berbentuk prisma"],
    makna: "Jumlah anak tangga dan susunan atap menunjukkan status sosial pemilik rumah.",
    fakta: "Ada Boyang Adaq untuk kaum bangsawan dan Boyang Beasa untuk masyarakat biasa."
  },
  {
    nama: "Tongkonan", provinsi: "Sulawesi Selatan", suku: "Toraja", wilayah: "Sulawesi", gaya: "perahu",
    bahan: "Kayu dan bambu",
    fungsi: "Rumah keluarga dan pusat upacara adat",
    deskripsi: "Rumah adat Toraja dengan atap melengkung besar yang menyerupai perahu.",
    ciri: ["Atap melengkung seperti perahu", "Deretan tanduk kerbau di bagian depan", "Ukiran berwarna merah, hitam, kuning, dan putih", "Selalu menghadap ke utara"],
    bagian: ["Tongkonan (rumah utama)", "Alang sura (lumbung padi di depannya)", "Halaman untuk upacara"],
    makna: "Tongkonan menjadi simbol asal-usul keluarga. Nama ini berasal dari kata \"tongkon\" yang berarti duduk atau berkumpul.",
    fakta: "Banyaknya tanduk kerbau yang dipajang menunjukkan status sosial dan banyaknya upacara yang pernah digelar keluarga."
  },
  {
    nama: "Rumah Bugis", namaLain: "Saoraja dan Bola", provinsi: "Sulawesi Selatan", suku: "Bugis", wilayah: "Sulawesi", gaya: "pelana",
    bahan: "Kayu",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah panggung kayu suku Bugis yang dapat dibongkar dan dipindahkan tanpa merusak bangunan.",
    ciri: ["Rumah panggung dari kayu", "Dibangun tanpa paku", "Bagian segitiga di depan atap disebut timpa laja", "Dapat dibongkar-pasang dan dipindahkan"],
    bagian: ["Rakkeang (loteng untuk menyimpan padi)", "Ale bola (ruang tinggal)", "Awa bola (kolong rumah)"],
    makna: "Tiga tingkat rumah melambangkan dunia atas, dunia tengah, dan dunia bawah. Saoraja untuk bangsawan, Bola untuk rakyat biasa.",
    fakta: "Jumlah susunan timpa laja menunjukkan status sosial pemilik rumah."
  },
  {
    nama: "Banua Tada", provinsi: "Sulawesi Tenggara", suku: "Buton", wilayah: "Sulawesi", gaya: "panggung",
    bahan: "Kayu",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah adat Buton berbentuk panggung yang dibangun dengan sistem pasak tanpa paku.",
    ciri: ["Berbentuk rumah panggung", "Terbuat dari kayu", "Dibangun dengan sistem pasak", "Ada tiga tingkatan sesuai status pemilik"],
    makna: "Tingkatan rumah mencerminkan susunan sosial masyarakat Kesultanan Buton.",
    fakta: "\"Banua tada\" berarti rumah siku."
  },
  {
    nama: "Malige", namaLain: "Kamali", provinsi: "Sulawesi Tenggara", suku: "Buton", wilayah: "Sulawesi", gaya: "limas",
    bahan: "Kayu",
    fungsi: "Istana Sultan Buton",
    deskripsi: "Istana Kesultanan Buton berupa rumah panggung kayu bertingkat empat.",
    ciri: ["Bangunan kayu empat lantai", "Dibangun tanpa paku", "Rumah panggung besar", "Lantai atas lebih lebar dari lantai bawah"],
    makna: "Malige menjadi lambang kejayaan dan kewibawaan Kesultanan Buton.",
    fakta: "Seluruh bangunan Malige disambung dengan pasak kayu, bukan paku."
  },

  // =================== MALUKU & PAPUA ===================
  {
    nama: "Baileo", provinsi: "Maluku", suku: "Maluku", wilayah: "Maluku & Papua", gaya: "terbuka",
    bahan: "Kayu dan daun sagu",
    fungsi: "Balai pertemuan masyarakat",
    deskripsi: "Bangunan adat Maluku yang berfungsi sebagai balai pertemuan masyarakat, bukan tempat tinggal.",
    ciri: ["Bangunan terbuka tanpa dinding", "Lantai ditinggikan", "Ditopang sembilan tiang di depan dan belakang", "Ada batu pamali di depan bangunan"],
    makna: "Tanpa dinding melambangkan keterbukaan, dan lantai yang tinggi melambangkan derajat roh leluhur.",
    fakta: "Batu pamali di depan Baileo dipakai sebagai tempat meletakkan sesaji."
  },
  {
    nama: "Sasadu", provinsi: "Maluku Utara", suku: "Sahu", wilayah: "Maluku & Papua", gaya: "terbuka",
    bahan: "Kayu, bambu, dan daun sagu",
    fungsi: "Balai pertemuan adat",
    deskripsi: "Rumah adat suku Sahu di Halmahera Barat berupa bangunan terbuka tanpa dinding.",
    ciri: ["Tanpa dinding", "Atap dari daun sagu", "Ujung atap dihiasi kain merah, putih, dan hitam", "Digunakan untuk pesta dan acara adat"],
    makna: "Bangunan yang terbuka melambangkan keterbukaan masyarakat Sahu terhadap siapa saja.",
    fakta: "Sasadu menjadi tempat pesta adat syukuran hasil panen."
  },
  {
    nama: "Kariwari", provinsi: "Papua", suku: "Tobati-Enggros", wilayah: "Maluku & Papua", gaya: "kerucut",
    bahan: "Kayu, bambu, dan daun sagu",
    fungsi: "Tempat pendidikan anak laki-laki",
    deskripsi: "Rumah adat di sekitar Teluk Youtefa dan Danau Sentani berbentuk segi delapan dengan atap kerucut tinggi.",
    ciri: ["Berbentuk segi delapan", "Atap berbentuk kerucut", "Terdiri dari tiga lantai", "Khusus untuk laki-laki"],
    bagian: ["Lantai 1: tempat belajar remaja laki-laki", "Lantai 2: ruang pertemuan para tetua", "Lantai 3: tempat berdoa"],
    makna: "Bentuk kerucut yang menjulang dipercaya mendekatkan diri kepada leluhur.",
    fakta: "Di Kariwari, anak laki-laki belajar keterampilan hidup seperti berburu dan membuat perahu."
  },
  {
    nama: "Rumah Kaki Seribu", namaLain: "Mod Aki Aksa / Igkojei", provinsi: "Papua Barat", provinsiLain: ["Papua Barat Daya"], suku: "Arfak", wilayah: "Maluku & Papua", gaya: "seribu",
    bahan: "Kayu, rotan, dan alang-alang",
    fungsi: "Tempat tinggal",
    deskripsi: "Rumah adat suku Arfak berbentuk panggung yang ditopang sangat banyak tiang kecil.",
    ciri: ["Ditopang banyak tiang kecil", "Rumah panggung setinggi 1–1,5 meter", "Atap dari alang-alang", "Lantai dari anyaman rotan"],
    makna: "Tiang yang banyak membuat rumah stabil di tanah yang tidak rata, sekaligus melindungi dari binatang buas dan musuh.",
    fakta: "Rumah ini sering disebut rumah adat Papua Barat dan Papua Barat Daya, karena Papua Barat Daya baru dimekarkan dari Papua Barat pada 2022."
  },
  {
    nama: "Honai", provinsi: "Papua Pegunungan", suku: "Dani", wilayah: "Maluku & Papua", gaya: "bulat",
    bahan: "Kayu dan jerami",
    fungsi: "Tempat tinggal kaum laki-laki",
    deskripsi: "Rumah adat di pegunungan Papua berbentuk bulat dengan atap jerami seperti kubah.",
    ciri: ["Berbentuk bulat dengan atap kubah dari jerami", "Tidak memiliki jendela", "Pintu masuknya kecil dan pendek", "Tinggi sekitar 2,5 meter"],
    bagian: ["Lantai bawah (tempat tidur dan api unggun)", "Lantai atas (tempat tidur dan menyimpan barang)"],
    makna: "Bentuk bulat tanpa jendela menjaga suhu tetap hangat di pegunungan yang dingin.",
    fakta: "Honai untuk laki-laki, rumah untuk perempuan disebut Ebei, dan kandang babi disebut Wamai."
  },
  {
    nama: "Karapao", provinsi: "Papua Tengah", suku: "Kamoro", wilayah: "Maluku & Papua", gaya: "panjang",
    bahan: "Kayu, bambu, dan daun sagu",
    fungsi: "Rumah upacara adat",
    deskripsi: "Rumah adat suku Kamoro di pesisir Mimika yang digunakan untuk upacara adat, terutama upacara inisiasi anak laki-laki.",
    ciri: ["Bangunan panjang dari bahan alam", "Dibangun khusus untuk upacara adat", "Dihiasi ukiran khas Kamoro", "Dibangun bersama-sama oleh warga"],
    makna: "Karapao melambangkan peralihan anak laki-laki menuju kedewasaan dalam adat Kamoro.",
    fakta: "Suku Kamoro dikenal sebagai pemahat kayu yang terampil, dan ukirannya sering menghiasi bangunan adat."
  },
  {
    nama: "Rumah Jew", namaLain: "Rumah Bujang Asmat", provinsi: "Papua Selatan", suku: "Asmat", wilayah: "Maluku & Papua", gaya: "panjang",
    bahan: "Kayu, rotan, dan daun sagu",
    fungsi: "Rumah pendidikan dan musyawarah laki-laki",
    deskripsi: "Rumah adat suku Asmat berbentuk panjang yang khusus untuk laki-laki yang belum menikah.",
    ciri: ["Berukuran sekitar 15 x 10 meter", "Dibangun tanpa paku, diikat dengan rotan", "Perempuan dan anak-anak dilarang masuk", "Banyak pintu dan tungku api di dalamnya"],
    makna: "Rumah Jew menjadi pusat pendidikan adat, tempat para pemuda belajar dari para tetua.",
    fakta: "Rumah Jew juga menjadi tempat menyimpan ukiran dan senjata, karena suku Asmat terkenal dengan seni ukirnya."
  }
];

// ---------- WILAYAH ----------
const daftarWilayah = [
  { nama: "Sumatera", ikon: "🌴", warna: "#2b2417" },
  { nama: "Jawa", ikon: "🌋", warna: "#33201a" },
  { nama: "Bali & Nusa Tenggara", ikon: "🌺", warna: "#2f1c18" },
  { nama: "Kalimantan", ikon: "🌳", warna: "#1f2619" },
  { nama: "Sulawesi", ikon: "🐚", warna: "#1d2326" },
  { nama: "Maluku & Papua", ikon: "🦜", warna: "#2a1f26" }
];

// ---------- GLOSARIUM ----------
const glosarium = [
  { istilah: "Rumah panggung", arti: "Rumah yang lantainya ditinggikan di atas tiang-tiang. Melindungi penghuni dari banjir, kelembapan tanah, dan binatang." },
  { istilah: "Kolong", arti: "Ruang kosong di bawah rumah panggung. Sering dipakai untuk menyimpan kayu, alat, atau memelihara ternak." },
  { istilah: "Gonjong", arti: "Ujung atap yang runcing dan melengkung ke atas, ciri khas Rumah Gadang Minangkabau." },
  { istilah: "Soko guru", arti: "Empat tiang utama di tengah rumah joglo yang menopang atap paling tinggi." },
  { istilah: "Pendapa", arti: "Bagian depan rumah joglo yang terbuka, dipakai untuk menerima tamu dan acara." },
  { istilah: "Ijuk", arti: "Serat hitam dari pohon aren. Kuat dan tahan air, sering dipakai sebagai penutup atap." },
  { istilah: "Kayu ulin", arti: "Kayu khas Kalimantan yang sangat keras dan awet, dijuluki kayu besi." },
  { istilah: "Gorga", arti: "Ukiran atau lukisan ornamen khas Batak dengan warna merah, putih, dan hitam." },
  { istilah: "Rangkiang", arti: "Lumbung padi di halaman Rumah Gadang untuk menyimpan hasil panen." },
  { istilah: "Pasak", arti: "Batang kayu kecil untuk menyambung bagian rumah tanpa menggunakan paku." },
  { istilah: "Alang-alang", arti: "Rumput tinggi yang dikeringkan dan dipakai sebagai atap. Banyak dipakai di Lombok, Sumba, dan Timor." },
  { istilah: "Timpa laja", arti: "Bidang segitiga di depan atap rumah Bugis. Jumlah susunannya menunjukkan status sosial pemilik." },
  { istilah: "Asta Kosala Kosali", arti: "Aturan tata letak dan ukuran bangunan tradisional Bali, mirip fengsui." },
  { istilah: "Selembayung", arti: "Hiasan yang menjulang di ujung atap rumah Melayu, sering bermotif tumbuhan." },
  { istilah: "Marapu", arti: "Kepercayaan asli masyarakat Sumba yang memuliakan roh leluhur." },
  { istilah: "Kekijing", arti: "Lantai bertingkat-tingkat di dalam Rumah Limas Palembang." }
];
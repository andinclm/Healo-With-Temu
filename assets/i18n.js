// =====================================================================
//  HEALO with TEMU – pilihan bahasa (Indonesia / English)
//  Cara kerja singkat:
//  1. Bahasa disimpan di localStorage dengan kunci "healo-lang" ("id" atau "en").
//  2. Kalau bahasa = "en", semua teks Indonesia di halaman dicari di kamus EN
//     di bawah, lalu diganti dengan terjemahan Inggrisnya.
//  3. MutationObserver ikut menerjemahkan teks yang muncul belakangan
//     (pertanyaan PCL-5, hasil skrining, balasan TEMU, dll.).
//  4. Tombol bahasa otomatis ditambahkan di menu atas setiap halaman.
//  Data yang dikirim ke spreadsheet guru BK TIDAK berubah (tetap kode & angka).
// =====================================================================
(function () {
  const KEY = 'healo-lang';

  // Bahasa bisa dipaksa lewat link, misalnya ...netlify.app/?lang=en
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl === 'en' || fromUrl === 'id') { try { localStorage.setItem(KEY, fromUrl); } catch (e) {} }

  let lang = 'id';
  try { lang = localStorage.getItem(KEY) || 'id'; } catch (e) {}
  window.healoLang = () => lang;          // dipakai chat.js untuk memberi tahu AI bahasa jawaban
  document.documentElement.lang = lang;

  // Sembunyikan halaman sebentar saat bahasa Inggris, supaya teks Indonesia tidak "berkedip".
  const hide = document.createElement('style');
  hide.textContent = `
    html.i18n-pending body{visibility:hidden}
    .lang-switch{margin-left:auto;display:inline-flex;align-items:center;gap:.35rem;border:2px solid currentColor;
      border-radius:999px;padding:.35rem .9rem;font:inherit;font-weight:800;background:#fff;color:#15484C;cursor:pointer;white-space:nowrap}
    .lang-switch:hover{background:#FFF6E5}`;
  document.head.appendChild(hide);
  if (lang === 'en') document.documentElement.classList.add('i18n-pending');

  // -------------------------------------------------------------------
  //  KAMUS: teks Indonesia (persis seperti di halaman)  ->  teks Inggris
  //  Tambahkan baris baru di sini kalau ada teks yang belum terjemah.
  // -------------------------------------------------------------------
  const EN = {
    // ===== judul tab & menu =====
    'Beranda · HEALO with TEMU': 'Home · HEALO with TEMU',
    'Edukasi PTSD · HEALO with TEMU': 'PTSD Education · HEALO with TEMU',
    'Skrining PCL-5 · HEALO with TEMU': 'PCL-5 Screening · HEALO with TEMU',
    'Tanya TEMU · HEALO with TEMU': 'Ask TEMU · HEALO with TEMU',
    'Pusat Bantuan · HEALO with TEMU': 'Help Center · HEALO with TEMU',
    'Menu utama': 'Main menu',
    'Beranda': 'Home',
    'Edukasi PTSD': 'PTSD Education',
    'Skrining': 'Screening',
    'Tanya TEMU': 'Ask TEMU',
    'Pusat Bantuan': 'Help Center',

    // ===== Beranda (index.html) =====
    'Banyak remaja menyimpan beban setelah mengalami peristiwa berat tanpa memahami apa yang sedang dirasakan dan ke mana harus mencari pertolongan. HEALO hadir untuk membantumu mengenali gejala trauma, mendeteksi tanda awal PTSD melalui skrining PCL-5, dan terhubung dengan guru BK, psikolog, serta Puskesmas mitra.':
      'Many teens carry a heavy burden after a hard experience, without knowing what they feel or where to get help. HEALO helps you recognize trauma symptoms, spot early signs of PTSD with the PCL-5 screening, and connect with school counselors, psychologists, and partner health centers (Puskesmas).',
    'Mulai skrining': 'Start screening',
    'Pelajari PTSD': 'Learn about PTSD',
    'TEMU, landak maskot HEALO, membawa bendera Find Your Feeling': 'TEMU, the HEALO hedgehog mascot, holding a Find Your Feeling flag',
    'Empat fitur untuk mendampingimu': 'Four features to support you',
    'Perbedaan stres sehari-hari, peristiwa traumatis, dan PTSD dijelaskan dengan bahasa yang mudah dipahami.':
      'The difference between everyday stress, traumatic events, and PTSD, explained in simple words.',
    'Skrining PCL-5': 'PCL-5 Screening',
    'Dua puluh pertanyaan singkat untuk mengenali gejala awal. Hasilnya bukan diagnosis.':
      'Twenty short questions to spot early symptoms. The result is not a diagnosis.',
    'Teman bercerita berbasis AI untuk bertanya seputar perasaan, trauma, dan kesehatan mental.':
      'An AI buddy you can talk to about feelings, trauma, and mental health.',
    'Kontak guru BK, Puskesmas mitra, psikolog, dan layanan krisis 24 jam.':
      'Contacts for school counselors, partner health centers, psychologists, and 24-hour crisis services.',
    'Meminta bantuan bukanlah tanda kelemahan': 'Asking for help is not a sign of weakness',
    'Banyak di antara kita memilih memendam masalah sendirian. HEALO dirancang agar kamu dapat memahami perasaanmu secara pribadi dan mengetahui langkah yang tepat ketika membutuhkan dukungan.':
      'Many of us choose to keep our problems to ourselves. HEALO is designed so you can understand your feelings privately and know the right next step when you need support.',
    'Skor skrining dihitung di perangkatmu. Untuk siswa SMA Negeri 1 dan SMA Negeri 3 Surakarta, hasilnya dikirim hanya ke guru BK sekolah masing-masing agar dapat ditindaklanjuti.':
      'Your screening score is calculated on your device. For students of SMA Negeri 1 and SMA Negeri 3 Surakarta, the result is sent only to their own school counselor for follow-up.',
    'Lihat Pusat Bantuan': 'See the Help Center',
    'TEMU melompat gembira': 'TEMU jumping happily',
    'Bekerja sama dengan': 'In partnership with',
    'Logo Dinas Kesehatan Kota Surakarta': 'Surakarta City Health Office logo',
    'Logo Puskesmas Ngoresan': 'Ngoresan Health Center logo',
    'Logo Puskesmas Sibela': 'Sibela Health Center logo',
    'Logo Puskesmas Pucangsawit': 'Pucangsawit Health Center logo',
    'Logo SMA Negeri 1 Surakarta': 'SMA Negeri 1 Surakarta logo',
    'Logo SMA Negeri 3 Surakarta': 'SMA Negeri 3 Surakarta logo',
    'Logo Puskesmas': 'Health center logo',
    'Dinas Kesehatan Kota Surakarta': 'Surakarta City Health Office',
    'Mendukung program': 'Supporting the',
    'Kota Surakarta': 'program, Surakarta City',
    'Temukan Perasaanmu – Find Your Feelings': 'Find Your Feelings',
    'HEALO adalah media edukasi dan skrining awal,': 'HEALO is an education and early screening tool,',
    'bukan alat diagnosis': 'not a diagnostic tool',
    '. Diagnosis hanya dapat ditegakkan oleh psikolog atau psikiater. Dalam keadaan darurat, hubungi':
      '. Only a psychologist or psychiatrist can make a diagnosis. In an emergency, call',
    'atau buka': 'or open',
    'Bekerja sama dengan Dinas Kesehatan Kota Surakarta, Puskesmas Ngoresan, Sibela, dan Pucangsawit, serta SMA Negeri 1 dan SMA Negeri 3 Surakarta. Mendukung program Posyandu Plus 6 SPM Kota Surakarta.':
      'In partnership with the Surakarta City Health Office, Ngoresan, Sibela, and Pucangsawit Health Centers, and SMA Negeri 1 and SMA Negeri 3 Surakarta. Supporting the Posyandu Plus 6 SPM program of Surakarta City.',
    'Dikembangkan oleh Dewi Queen (SMA Negeri 3 Surakarta), Velina Anggia Putri (SMA Negeri 1 Surakarta), dan Adelia Putri Sofie Ana (SMA Negeri 1 Surakarta), 2026.':
      'Developed by Dewi Queen (SMA Negeri 3 Surakarta), Velina Anggia Putri (SMA Negeri 1 Surakarta), and Adelia Putri Sofie Ana (SMA Negeri 1 Surakarta), 2026.',

    // ===== Edukasi (edukasi.html) =====
    'Kenali perbedaan stres biasa, pengalaman traumatis, dan PTSD agar kamu mengetahui kapan perlu mencari bantuan.':
      'Learn the difference between everyday stress, a traumatic experience, and PTSD, so you know when to ask for help.',
    'Stres sehari-hari': 'Everyday stress',
    'Reaksi wajar terhadap tekanan, misalnya ujian, tugas yang menumpuk, atau konflik dengan teman. Biasanya mereda setelah masalah selesai atau setelah kita beristirahat.':
      'A normal reaction to pressure, like exams, piles of homework, or a fight with a friend. It usually fades once the problem is solved or after we rest.',
    'Peristiwa traumatis': 'Traumatic event',
    'Mengalami atau menyaksikan kejadian yang mengancam nyawa, cedera serius, atau kekerasan seksual. Contohnya adalah kecelakaan berat, bencana alam, kekerasan, atau kehilangan orang tercinta secara mendadak.':
      'Going through or witnessing something life-threatening, a serious injury, or sexual violence. For example a bad accident, a natural disaster, violence, or suddenly losing a loved one.',
    'Gangguan stres pascatrauma: gejala setelah peristiwa traumatis yang berlangsung':
      'Post-traumatic stress disorder: symptoms after a traumatic event that last',
    'lebih dari satu bulan': 'more than one month',
    'dan mengganggu kehidupan sehari-hari, misalnya belajar, tidur, atau berteman.':
      'and disrupt daily life, such as studying, sleeping, or making friends.',
    'Penting:': 'Important:',
    'gagal ujian atau ditegur guru memang dapat menimbulkan stres, tetapi tidak termasuk peristiwa traumatis menurut definisi PTSD. Selain itu, tidak semua orang yang mengalami trauma akan mengalami PTSD. Banyak orang pulih berkat dukungan dari lingkungan sekitarnya.':
      'failing an exam or being scolded by a teacher can be stressful, but it is not a traumatic event under the PTSD definition. Also, not everyone who experiences trauma develops PTSD. Many people recover thanks to support from the people around them.',
    'Empat kelompok gejala PTSD (DSM-5)': 'The four PTSD symptom groups (DSM-5)',
    'Kelompok B': 'Group B', 'Kelompok C': 'Group C', 'Kelompok D': 'Group D', 'Kelompok E': 'Group E',
    'Ingatan yang mengganggu': 'Intrusive memories',
    'Ingatan tentang kejadian muncul tiba-tiba, mimpi buruk, perasaan seolah kejadian terulang (':
      'Memories of the event pop up suddenly, nightmares, feeling as if it is happening again (',
    '), atau jantung berdebar saat teringat.': '), or a racing heart when reminded of it.',
    'Menghindar': 'Avoidance',
    'Berusaha tidak memikirkan kejadian tersebut, atau menghindari orang, tempat, dan percakapan yang mengingatkan pada kejadian itu.':
      'Trying not to think about the event, or avoiding people, places, and conversations that remind you of it.',
    'Perubahan pikiran dan suasana hati': 'Changes in thoughts and mood',
    'Menyalahkan diri sendiri, merasa takut atau malu terus-menerus, kehilangan minat pada hal yang dulu disukai, atau merasa jauh dari orang lain.':
      'Blaming yourself, constantly feeling afraid or ashamed, losing interest in things you used to enjoy, or feeling distant from others.',
    'Mudah waspada dan bereaksi': 'Always on alert and reactive',
    'Mudah marah atau terkejut, selalu siaga, sulit berkonsentrasi, sulit tidur, atau melakukan hal yang berisiko.':
      'Easily angry or startled, always on guard, trouble concentrating, trouble sleeping, or doing risky things.',
    'Stres biasa atau perlu bantuan?': 'Everyday stress or time to get help?',
    'Yang dirasakan': 'What you feel',
    'Masih wajar': 'Still normal',
    'Sebaiknya mencari bantuan': 'Better get help',
    'Lama gejala': 'How long it lasts',
    'Beberapa hari hingga beberapa minggu, dan semakin lama semakin ringan': 'A few days to a few weeks, and it gets lighter over time',
    'Lebih dari satu bulan, atau semakin berat': 'More than a month, or getting worse',
    'Kegiatan sehari-hari': 'Daily activities',
    'Masih dapat bersekolah, tidur, dan bergaul': 'You can still go to school, sleep, and hang out',
    'Nilai menurun, sering tidak masuk sekolah, sulit tidur, atau menarik diri': 'Grades drop, often missing school, trouble sleeping, or withdrawing',
    'Pikiran tentang kejadian': 'Thoughts about the event',
    'Sesekali teringat, tetapi dapat dialihkan': 'Comes to mind sometimes, but you can move on',
    'Terus muncul tanpa diinginkan, hingga terasa seperti terulang': 'Keeps coming back uninvited, until it feels like it is happening again',
    'Keselamatan': 'Safety',
    'Tidak ada pikiran menyakiti diri': 'No thoughts of self-harm',
    'Ada pikiran menyakiti diri: segera hubungi bantuan': 'Thoughts of self-harm: get help right away',
    'Mitos dan fakta': 'Myths and facts',
    '"Orang yang mengalami PTSD adalah orang yang lemah."': '"People with PTSD are weak."',
    'Fakta: PTSD adalah reaksi otak dan tubuh terhadap kejadian yang sangat berat. Siapa pun dapat mengalaminya, dan PTSD dapat ditangani.':
      'Fact: PTSD is the brain and body reacting to something extremely hard. It can happen to anyone, and it can be treated.',
    '"Jika skor skrining tinggi, berarti pasti PTSD."': '"A high screening score means you definitely have PTSD."',
    'Fakta: skrining hanya memberikan sinyal awal. Diagnosis hanya dapat ditegakkan oleh psikolog atau psikiater melalui wawancara klinis.':
      'Fact: screening only gives an early signal. Only a psychologist or psychiatrist can diagnose PTSD, through a clinical interview.',
    '"Bercerita kepada orang lain justru memperparah keadaan."': '"Talking to others only makes things worse."',
    'Fakta: bercerita kepada orang yang dipercaya dan tenaga profesional justru membantu pemulihan.':
      'Fact: talking to people you trust and to professionals actually helps recovery.',
    '"Trauma akan hilang dengan sendirinya jika dilupakan."': '"Trauma goes away by itself if you just forget it."',
    'Fakta: menghindari ingatan terus-menerus justru dapat membuat gejala bertahan. Penanganan yang tepat membantu pemulihan.':
      'Fact: constantly avoiding memories can actually make symptoms last longer. The right support helps recovery.',
    'Coba skrining PCL-5': 'Try the PCL-5 screening',

    // ===== Skrining (skrining.html) =====
    'PTSD Checklist for DSM-5: 20 pertanyaan tentang perasaanmu dalam': 'PTSD Checklist for DSM-5: 20 questions about how you have felt in the',
    'satu bulan terakhir': 'past month',
    '. Pengisian membutuhkan sekitar 5–10 menit.': '. It takes about 5–10 minutes.',
    '1. Persetujuan': '1. Consent', '2. Sekolah': '2. School', '3. Kejadian': '3. Event', '4. Pertanyaan': '4. Questions', '5. Hasil': '5. Result',
    'Sebelum mulai': 'Before you start',
    'Skrining ini': 'This screening is',
    'bukan diagnosis': 'not a diagnosis',
    '. Hasilnya hanya sinyal awal untuk membantumu memutuskan perlu atau tidaknya berbicara dengan tenaga profesional.':
      '. The result is only an early signal to help you decide whether to talk to a professional.',
    'HEALO ditujukan untuk pengguna berusia': 'HEALO is meant for users aged',
    '18 tahun ke atas': '18 and over',
    ', sesuai pedoman alat ukur PCL-5.': ', following the PCL-5 guidelines.',
    'Skor dihitung langsung di perangkat ini. Jika kamu siswa': 'Your score is calculated right on this device. If you are a student at',
    'atau': 'or',
    ', hasil skrining (nama, kelas, jawaban, dan skor) dikirim': ', your screening result (name, class, answers, and score) is sent',
    'hanya ke guru BK sekolahmu': 'only to your school counselor',
    'untuk tindak lanjut, dan bila perlu dirujuk ke Puskesmas mitra. Data sekolah satu tidak bisa dilihat sekolah lain.':
      'for follow-up, and referred to a partner health center if needed. One school cannot see another school\'s data.',
    'Jika kamu memilih': 'If you choose',
    'Umum / sekolah lain': 'General / other school',
    ', hasilmu': ', your result is',
    'tidak dikirim atau disimpan': 'not sent or stored',
    'di mana pun.': 'anywhere.',
    'Beberapa pertanyaan mungkin membuatmu teringat hal yang berat. Kamu boleh berhenti kapan saja dan membuka':
      'Some questions may remind you of difficult things. You can stop anytime and open the',
    'Saya memahami penjelasan di atas, berusia 18 tahun ke atas, dan bersedia melanjutkan.':
      'I understand the information above, I am 18 or older, and I agree to continue.',
    'Lanjut': 'Next',
    'Asal sekolah': 'Your school',
    'Kamu siswa dari sekolah mana?': 'Which school are you from?',
    'Hasil dikirim ke guru BK SMAN 1': 'Result sent to the SMAN 1 counselor',
    'Hasil dikirim ke guru BK SMAN 3': 'Result sent to the SMAN 3 counselor',
    'Hasil tidak dikirim ke mana pun': 'Result is not sent anywhere',
    'Nama lengkap': 'Full name',
    'Kelas': 'Class',
    'contoh: XI-3': 'e.g. XI-3',
    'Saya setuju hasil skrining saya dikirim ke guru BK': 'I agree that my screening result is sent to the counselor at',
    'sekolah saya': 'my school',
    'untuk tindak lanjut yang dijaga kerahasiaannya.': 'for confidential follow-up.',
    'Kembali': 'Back',
    'Kejadian yang paling mengganggumu': 'The event that bothers you most',
    'Pilih satu kejadian yang paling membuatmu tertekan:': 'Choose the one event that has upset you the most:',
    'Bencana alam (gempa, banjir, kebakaran, dll.)': 'Natural disaster (earthquake, flood, fire, etc.)',
    'Kecelakaan serius': 'Serious accident',
    'Kekerasan fisik atau ancaman kekerasan': 'Physical violence or threat of violence',
    'Kekerasan atau pelecehan seksual': 'Sexual violence or harassment',
    'Penyakit atau cedera yang mengancam nyawa': 'Life-threatening illness or injury',
    'Kematian mendadak orang yang dicintai': 'Sudden death of a loved one',
    'Kejadian sangat menekan lainnya': 'Another very stressful event',
    'Saya tidak pernah mengalami kejadian seperti di atas': 'I have never experienced any event like these',
    'Saya tidak ingin menyebutkan': 'I prefer not to say',
    'TEMU duduk': 'TEMU sitting',
    'Terima kasih sudah jujur': 'Thank you for being honest',
    'Karena kamu belum pernah mengalami peristiwa traumatis, skrining PCL-5 tidak perlu diisi. PCL-5 khusus menanyakan dampak dari kejadian traumatis.':
      'Since you have not experienced a traumatic event, you do not need to take the PCL-5. The PCL-5 only asks about the effects of a traumatic event.',
    'Jika kamu sedang merasa stres, cemas, atau sedih, perasaan itu tetap penting. Kamu dapat bercerita kepada TEMU, membaca materi edukasi, atau berbicara dengan guru BK.':
      'If you feel stressed, anxious, or sad, those feelings still matter. You can talk to TEMU, read the education page, or talk to your school counselor.',
    'Bercerita dengan TEMU': 'Talk to TEMU',
    'Baca edukasi': 'Read the education page',
    'Dalam satu bulan terakhir, seberapa terganggu kamu oleh hal berikut?': 'In the past month, how much were you bothered by:',
    'Semua pertanyaan wajib dijawab.': 'All questions are required.',
    'Lihat hasil': 'See result',
    'Buka Pusat Bantuan': 'Open Help Center',
    'Ulangi skrining': 'Retake screening',

    // 20 pertanyaan PCL-5 (versi Inggris resmi PCL-5, Weathers et al., 2013)
    'Ingatan yang berulang, mengganggu, dan tidak diinginkan tentang kejadian tersebut?': 'Repeated, disturbing, and unwanted memories of the stressful experience?',
    'Mimpi buruk yang berulang tentang kejadian tersebut?': 'Repeated, disturbing dreams of the stressful experience?',
    'Tiba-tiba merasa atau bertindak seolah-olah kejadian itu benar-benar terjadi lagi (seperti kembali ke saat itu dan mengalaminya lagi)?': 'Suddenly feeling or acting as if the stressful experience were actually happening again (as if you were actually back there reliving it)?',
    'Merasa sangat terganggu atau sedih ketika ada sesuatu yang mengingatkanmu pada kejadian tersebut?': 'Feeling very upset when something reminded you of the stressful experience?',
    'Mengalami reaksi fisik yang kuat ketika ada sesuatu yang mengingatkanmu pada kejadian tersebut (misalnya jantung berdebar, sulit bernapas, berkeringat)?': 'Having strong physical reactions when something reminded you of the stressful experience (for example, heart pounding, trouble breathing, sweating)?',
    'Menghindari ingatan, pikiran, atau perasaan yang berhubungan dengan kejadian tersebut?': 'Avoiding memories, thoughts, or feelings related to the stressful experience?',
    'Menghindari hal-hal di sekitarmu yang mengingatkan pada kejadian tersebut (misalnya orang, tempat, percakapan, kegiatan, benda, atau situasi)?': 'Avoiding external reminders of the stressful experience (for example, people, places, conversations, activities, objects, or situations)?',
    'Sulit mengingat bagian-bagian penting dari kejadian tersebut?': 'Trouble remembering important parts of the stressful experience?',
    'Memiliki keyakinan negatif yang kuat tentang dirimu, orang lain, atau dunia (misalnya berpikir: "Aku orang jahat", "Ada yang sangat salah denganku", "Tidak ada yang bisa dipercaya", "Dunia ini sepenuhnya berbahaya")?': 'Having strong negative beliefs about yourself, other people, or the world (for example, having thoughts such as: I am bad, there is something seriously wrong with me, no one can be trusted, the world is completely dangerous)?',
    'Menyalahkan diri sendiri atau orang lain atas kejadian tersebut atau hal yang terjadi setelahnya?': 'Blaming yourself or someone else for the stressful experience or what happened after it?',
    'Memiliki perasaan negatif yang kuat seperti takut, ngeri, marah, bersalah, atau malu?': 'Having strong negative feelings such as fear, horror, anger, guilt, or shame?',
    'Kehilangan minat pada kegiatan yang dulu kamu sukai?': 'Loss of interest in activities that you used to enjoy?',
    'Merasa jauh atau terputus dari orang lain?': 'Feeling distant or cut off from other people?',
    'Sulit merasakan perasaan positif (misalnya tidak bisa merasa bahagia atau merasa sayang kepada orang-orang terdekat)?': 'Trouble experiencing positive feelings (for example, being unable to feel happiness or have loving feelings for people close to you)?',
    'Mudah tersinggung, meledak-ledak karena marah, atau bertindak agresif?': 'Irritable behavior, angry outbursts, or acting aggressively?',
    'Terlalu banyak mengambil risiko atau melakukan hal-hal yang bisa membahayakan dirimu?': 'Taking too many risks or doing things that could cause you harm?',
    'Merasa sangat siaga, selalu waspada, atau berjaga-jaga?': 'Being "superalert" or watchful or on guard?',
    'Mudah terkejut atau kaget?': 'Feeling jumpy or easily startled?',
    'Sulit berkonsentrasi?': 'Having difficulty concentrating?',
    'Sulit tidur atau sering terbangun di malam hari?': 'Trouble falling or staying asleep?',
    'Tidak sama sekali': 'Not at all', 'Sedikit': 'A little bit', 'Sedang': 'Moderately', 'Cukup berat': 'Quite a bit', 'Sangat berat': 'Extremely',

    // hasil skrining
    'B · Ingatan mengganggu': 'B · Intrusive memories',
    'C · Menghindar': 'C · Avoidance',
    'D · Pikiran & suasana hati': 'D · Thoughts & mood',
    'E · Waspada & reaksi': 'E · Alertness & reactions',
    'Perlu tindak lanjut': 'Needs follow-up',
    'Di bawah ambang batas': 'Below threshold',
    'Skor total PCL-5': 'Total PCL-5 score',
    'Ini bukan diagnosis.': 'This is not a diagnosis.',
    'PCL-5 adalah alat skrining. Hanya psikolog atau psikiater yang dapat menegakkan diagnosis PTSD melalui pemeriksaan langsung.':
      'The PCL-5 is a screening tool. Only a psychologist or psychiatrist can diagnose PTSD through a direct assessment.',
    'Cetak / simpan hasil': 'Print / save result',
    'Terima kasih sudah jujur pada dirimu sendiri. Kamu tidak sendirian. Mari ambil langkah berikutnya bersama guru BK.':
      'Thank you for being honest with yourself. You are not alone. Let\'s take the next step together with your school counselor.',
    'Terima kasih sudah meluangkan waktu untuk mengenali perasaanmu hari ini.': 'Thank you for taking the time to understand your feelings today.',
    'Keselamatanmu yang utama': 'Your safety comes first',
    'Jawabanmu menunjukkan kamu mungkin sering melakukan hal yang berisiko atau bisa membahayakan dirimu. Tolong bicarakan ini dengan seseorang sekarang.':
      'Your answers show you may often do risky things or things that could hurt you. Please talk to someone about this now.',
    'Darurat:': 'Emergency:',
    '· Healing119 Kemenkes:': '· Healing119 (Ministry of Health):',
    ') · atau temui guru BK.': ') · or see your school counselor.',
    'Silakan pilih asal sekolahmu terlebih dahulu.': 'Please choose your school first.',
    'Isi nama lengkapmu agar guru BK dapat menindaklanjuti.': 'Fill in your full name so the counselor can follow up.',
    'Isi kelasmu, misalnya XI-3.': 'Fill in your class, e.g. XI-3.',
    'Centang persetujuan pengiriman hasil ke guru BK, atau pilih "Umum / sekolah lain" jika tidak ingin hasilmu dikirim.':
      'Tick the box to agree to send your result to the counselor, or choose "General / other school" if you do not want it sent.',
    'Silakan pilih salah satu jawaban terlebih dahulu.': 'Please choose one answer first.',
    'Coba kirim lagi': 'Try sending again',
    'Kamu juga bisa mencetak/menyimpan hasil ini dan menunjukkannya langsung ke guru BK.': 'You can also print/save this result and show it to your counselor in person.',

    // ===== Tanya TEMU (temu.html + chat.js) =====
    'Teman bercerita berbasis AI tentang perasaan, stres, dan trauma.': 'An AI buddy to talk to about feelings, stress, and trauma.',
    'Sebelum memulai:': 'Before you start:',
    'TEMU adalah AI, bukan psikolog, dan tidak bisa mendiagnosis. Jangan menuliskan nama lengkap, alamat, atau data pribadi lain, karena pesanmu diproses oleh layanan AI (Google Gemini). Jika kamu dalam bahaya, segera hubungi':
      'TEMU is an AI, not a psychologist, and cannot diagnose. Don\'t write your full name, address, or other personal data, because your messages are processed by an AI service (Google Gemini). If you are in danger, call',
    'Contoh pertanyaan': 'Example questions',
    'Apa perbedaan stres dan trauma?': 'What\'s the difference between stress and trauma?',
    'Saya sering bermimpi buruk setelah kecelakaan. Apakah itu wajar?': 'I keep having nightmares after an accident. Is that normal?',
    'Bagaimana cara bercerita kepada guru BK?': 'How do I talk to my school counselor?',
    'Apa itu PCL-5?': 'What is the PCL-5?',
    'Siapa yang membuat HEALO?': 'Who made HEALO?',
    'Halo! Senang bertemu denganmu.': 'Hi! Nice to meet you.',
    'Tulis pesan untuk TEMU': 'Write a message to TEMU',
    'Tulis pesanmu untuk TEMU...': 'Write your message to TEMU...',
    'Kirim': 'Send',
    'Halo, aku TEMU! 🦔\nAku dapat menemanimu berbincang tentang perasaan, stres, trauma, atau cara mencari bantuan. Aku bukan psikolog dan tidak dapat mendiagnosis, tetapi aku siap mendengarkan. Apa yang ingin kamu ceritakan hari ini?':
      'Hi, I\'m TEMU! 🦔\nI can chat with you about feelings, stress, trauma, or how to get help. I\'m not a psychologist and I can\'t diagnose, but I\'m here to listen. What would you like to share today?',
    'TEMU siap mendengarkan.': 'TEMU is ready to listen.',
    'TEMU sedang berpikir...': 'TEMU is thinking...',
    'TEMU sudah menjawab!': 'TEMU has replied!',
    'Senang bisa memperkenalkan HEALO!': 'Happy to introduce HEALO!',
    'Keselamatanmu yang utama. TEMU tetap di sini.': 'Your safety comes first. TEMU is still here.',
    'Maaf, TEMU sedang mengalami gangguan.': 'Sorry, TEMU is having some trouble.',
    'TEMU belum dapat terhubung.': 'TEMU can\'t connect yet.',
    'Maaf, TEMU belum dapat menjawab saat ini. Silakan coba beberapa saat lagi.': 'Sorry, TEMU can\'t answer right now. Please try again in a moment.',
    'Maaf, TEMU tidak dapat terhubung. Fitur AI hanya aktif setelah HEALO dipasang di Netlify (lihat README). Sambil menunggu, kamu bisa membaca materi Edukasi atau membuka Pusat Bantuan.':
      'Sorry, TEMU can\'t connect. The AI feature only works once HEALO is deployed on Netlify (see README). Meanwhile, you can read the Education page or open the Help Center.',
    'Terima kasih sudah mau bercerita. Tampaknya kamu sedang menghadapi masa yang sangat berat, dan keselamatanmu yang paling penting.\n\nTolong hubungi bantuan sekarang juga:\n• Darurat: 112\n• Healing119 Kemenkes: 119 ekstensi 8 (healing119.id)\n• Atau temui guru BK, orang tua, atau orang dewasa yang kamu percaya, dan usahakan tidak sendirian untuk sementara.\n\nKamu tidak harus menghadapinya sendirian. Aku tetap di sini jika kamu ingin melanjutkan percakapan.':
      'Thank you for sharing. It sounds like you are going through a really hard time, and your safety matters most.\n\nPlease reach out for help right now:\n• Emergency: 112\n• Healing119 (Ministry of Health): 119 ext. 8 (healing119.id)\n• Or see your school counselor, a parent, or an adult you trust, and try not to be alone for now.\n\nYou don\'t have to face this alone. I\'m still here if you want to keep talking.',
    "HEALO with TEMU dikembangkan oleh tiga siswa:\n• Dewi Queen (SMA Negeri 3 Surakarta)\n• Velina Anggia Putri (SMA Negeri 1 Surakarta)\n• Adelia Putri Sofie Ana (SMA Negeri 1 Surakarta)\n\nHEALO dibuat karena banyak remaja mengalami peristiwa berat, tetapi belum memahami gejala trauma dan tidak tahu ke mana harus mencari pertolongan. Melalui edukasi PTSD, skrining awal PCL-5, TEMU sebagai teman bercerita, dan Pusat Bantuan, HEALO membantu siswa mengenali perasaannya sejak dini dan terhubung dengan guru BK, psikolog, serta Puskesmas.\n\nHEALO bekerja sama dengan Dinas Kesehatan Kota Surakarta serta Puskesmas Ngoresan, Sibela, dan Pucangsawit, dan mendukung program Posyandu Plus 6 SPM Kota Surakarta. Isinya telah divalidasi oleh tiga psikolog: Hastuti Rifayani, M.Psi., Psikolog; Nasri Ika Yuliati, M.Psi., Psikolog; dan Fera Harikna, M.Psi., Psikolog.":
      "HEALO with TEMU was developed by three students:\n• Dewi Queen (SMA Negeri 3 Surakarta)\n• Velina Anggia Putri (SMA Negeri 1 Surakarta)\n• Adelia Putri Sofie Ana (SMA Negeri 1 Surakarta)\n\nWe made HEALO because many teens go through hard experiences but don't understand trauma symptoms or know where to get help. With PTSD education, early PCL-5 screening, TEMU as a chat buddy, and the Help Center, HEALO helps students recognize their feelings early and connect with school counselors, psychologists, and health centers.\n\nHEALO works with the Surakarta City Health Office and the Ngoresan, Sibela, and Pucangsawit Health Centers, and supports Surakarta's Posyandu Plus 6 SPM program. Its content was validated by three psychologists: Hastuti Rifayani, M.Psi., Psikolog; Nasri Ika Yuliati, M.Psi., Psikolog; and Fera Harikna, M.Psi., Psikolog.",

    // ===== Pusat Bantuan (bantuan.html) =====
    'Kamu tidak harus menghadapinya sendirian. Pilihlah bantuan yang paling nyaman bagimu.': 'You don\'t have to face it alone. Choose the help that feels most comfortable for you.',
    'Dalam bahaya atau ingin menyakiti diri sendiri?': 'In danger or thinking of hurting yourself?',
    'Segera hubungi layanan berikut, atau minta orang terdekat menemanimu ke IGD rumah sakit terdekat.': 'Contact these services right away, or ask someone close to take you to the nearest hospital ER.',
    'Darurat (polisi, ambulans, pemadam)': 'Emergency (police, ambulance, fire)',
    'Healing119 – layanan dukungan kesehatan jiwa & pencegahan bunuh diri Kemenkes': 'Healing119 – Ministry of Health mental health & suicide prevention line',
    '119 ekstensi 8': '119 ext. 8',
    'Halo Kemenkes (24 jam)': 'Halo Kemenkes (24 hours)',
    'Guru BK sekolahmu': 'Your school counselor',
    'Guru BK adalah tempat terdekat untuk mulai bercerita. Hasil skrining HEALO siswa SMAN 1 dan SMAN 3 Surakarta diterima oleh guru BK di bawah ini.':
      'Your school counselor is the closest place to start talking. HEALO screening results from SMAN 1 and SMAN 3 Surakarta go to the counselors below.',
    'Guru BK SMA Negeri 1 Surakarta': 'School counselor, SMA Negeri 1 Surakarta',
    'Guru BK SMA Negeri 3 Surakarta': 'School counselor, SMA Negeri 3 Surakarta',
    'Chat WhatsApp': 'WhatsApp chat',
    'Telepon': 'Call',
    'Psikolog mitra': 'Partner psychologists',
    'Tiga psikolog yang menjadi ahli uji (validator) HEALO dan dapat dihubungi untuk konsultasi atau rujukan lanjutan.':
      'Three psychologists who validated HEALO and can be contacted for consultation or further referral.',
    'Ahli uji HEALO': 'HEALO validator',
    'Puskesmas mitra': 'Partner health centers (Puskesmas)',
    'Layanan kesehatan jiwa terdekat yang bekerja sama dengan HEALO, di bawah Dinas Kesehatan Kota Surakarta.':
      'Nearby mental health services working with HEALO, under the Surakarta City Health Office.',
    'Datang ke loket pendaftaran dan sampaikan ingin': 'Go to the registration desk and say you want a',
    'konsultasi kesehatan jiwa / psikologi': 'mental health / psychology consultation',
    'Buka di Maps': 'Open in Maps',
    'Pembina program': 'Program supervisor',
    'HEALO mendukung program': 'HEALO supports the',
    'Kota Surakarta, termasuk penguatan layanan kesehatan mental di tingkat masyarakat.': 'program of Surakarta City, including stronger community mental health services.',
    'Cara mulai cerita': 'How to start talking',
    'Kamu tidak perlu menyusun kalimat yang sempurna. Kamu dapat memulai dengan:': 'You don\'t need perfect words. You can start with:',
    '"Bu/Pak, saya mau cerita. Akhir-akhir ini saya sering teringat kejadian yang membuat saya takut, dan hal itu mengganggu kegiatan belajar saya."':
      '"Ma\'am/Sir, I\'d like to talk. Lately I keep remembering something that scared me, and it\'s affecting my studies."',
    'Jika berkenan, bawalah hasil skrining HEALO sebagai bahan awal pembicaraan.': 'If you like, bring your HEALO screening result to start the conversation.',
    'TEMU berjalan membawa bendera Find Your Feeling': 'TEMU walking with a Find Your Feeling flag',
    'HEALO bekerja sama dengan': 'HEALO works with',
    'Nomor layanan dicek pada November 2026. Pastikan nomor masih aktif sebelum aplikasi dibagikan.':
      'Service numbers checked in November 2026. Make sure they are still active before sharing the app.',
    'Kelurahan Mojosongo, Kec. Jebres, Surakarta': 'Mojosongo, Jebres District, Surakarta'
  };

  // Teks yang mengandung angka/nama (dibuat oleh JavaScript) -> pakai pola (regex).
  const RULES = [
    [/^(\d+) dari 20 terjawab$/, '$1 of 20 answered'],
    [/^Masih ada (\d+) pertanyaan yang belum dijawab \(nomor (.+)\)\. Semua pertanyaan wajib diisi\.$/, '$1 questions are still unanswered (number $2). All questions are required.'],
    [/^Skor totalmu (\d+) berada di atas ambang batas (\d+)\. Ini artinya ada gejala yang sebaiknya kamu bicarakan dengan guru BK, psikolog, atau psikiater\.$/,
      'Your total score of $1 is above the cut-off of $2. This means there are symptoms you should talk about with your school counselor, a psychologist, or a psychiatrist.'],
    [/^Skor totalmu (\d+), tetapi pola jawabanmu cocok dengan pola gejala DSM-5\. Ini artinya ada gejala yang sebaiknya kamu bicarakan dengan guru BK, psikolog, atau psikiater\.$/,
      'Your total score is $1, but your answers match the DSM-5 symptom pattern. This means there are symptoms you should talk about with your school counselor, a psychologist, or a psychiatrist.'],
    [/^Skor totalmu (\d+), di bawah ambang batas (\d+), dan pola gejala DSM-5 tidak terpenuhi\. Jika kamu tetap merasa terganggu, bercerita kepada orang yang dipercaya atau guru BK tetap sangat dianjurkan\.$/,
      'Your total score is $1, below the cut-off of $2, and the DSM-5 symptom pattern is not met. If you still feel bothered, talking to someone you trust or your school counselor is still highly recommended.'],
    [/^(.+) · (.+) · Kelas (.+)$/, '$1 · $2 · Class $3'],
    [/^Mengirim hasil ke guru BK (.+)\.\.\.$/, 'Sending your result to the counselor at $1...'],
    [/^✓ Hasil sudah terkirim ke guru BK (.+)\. Data ini dijaga kerahasiaannya\.$/, '✓ Your result has been sent to the counselor at $1. This data is kept confidential.'],
    [/^Hasil belum terkirim ke guru BK \(koneksi atau server bermasalah\)\.$/, 'Your result has not been sent to the counselor yet (connection or server problem).'],
    [/^(\d+)\. (.+)$/, (m, n, rest) => (EN[rest] ? n + '. ' + EN[rest] : null)]   // nomor + pertanyaan PCL-5
  ];

  function tr(text) {
    if (EN[text] !== undefined) return EN[text];
    for (const [re, rep] of RULES) {
      const m = text.match(re);
      if (!m) continue;
      const out = typeof rep === 'function' ? rep(...m) : text.replace(re, rep);
      if (out) return out;
    }
    return null;
  }

  const ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  function translateNode(root) {
    if (lang !== 'en' || !root) return;
    if (root.nodeType === 3) { swapText(root); return; }
    if (root.nodeType !== 1) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = []; let n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(swapText);
    [root, ...root.querySelectorAll('*')].forEach((el) => ATTRS.forEach((a) => {
      const v = el.getAttribute && el.getAttribute(a);
      if (v) { const t = tr(v.trim()); if (t !== null) el.setAttribute(a, t); }
    }));
  }
  function swapText(node) {
    const p = node.parentNode;
    if (!p || p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE') return;
    const raw = node.nodeValue, trimmed = raw.trim();
    if (!trimmed) return;
    const t = tr(trimmed);
    if (t !== null && t !== trimmed) node.nodeValue = raw.replace(trimmed, t);
  }

  function addSwitch() {
    const nav = document.querySelector('.nav');
    if (!nav || nav.querySelector('.lang-switch')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'lang-switch';
    b.textContent = lang === 'en' ? '🇮🇩 Bahasa Indonesia' : '🇬🇧 English';
    b.setAttribute('aria-label', lang === 'en' ? 'Ganti ke Bahasa Indonesia' : 'Switch to English');
    b.addEventListener('click', () => {
      try { localStorage.setItem(KEY, lang === 'en' ? 'id' : 'en'); } catch (e) {}
      location.reload();   // muat ulang halaman dalam bahasa baru
    });
    nav.appendChild(b);
  }

  function start() {
    addSwitch();
    if (lang === 'en') {
      const t = tr(document.title); if (t) document.title = t;
      translateNode(document.body);
      // Terjemahkan juga teks yang muncul belakangan (pertanyaan, hasil, chat).
      new MutationObserver((list) => list.forEach((m) => {
        if (m.type === 'characterData') swapText(m.target);
        m.addedNodes.forEach(translateNode);
      })).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
    document.documentElement.classList.remove('i18n-pending');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

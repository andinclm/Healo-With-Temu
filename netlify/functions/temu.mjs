// Netlify Function: /api/temu
// Sends the chat to Google Gemini. The API key stays on the server
// (set GEMINI_API_KEY in Netlify > Site configuration > Environment variables).

const MODEL_DEFAULT = 'gemini-3.5-flash-lite';

const SYSTEM = `Kamu adalah TEMU, maskot landak dan teman bercerita berbasis AI di aplikasi HEALO ("Temukan Perasaanmu – Find Your Feelings").
HEALO dikembangkan oleh siswa SMA Negeri 1 dan SMA Negeri 3 Surakarta untuk edukasi PTSD, skrining awal PCL-5, dan menghubungkan siswa dengan bantuan profesional. Penggunanya siswa SMA.

Tentang HEALO (gunakan HANYA fakta ini jika pengguna bertanya siapa pembuatnya, tim, tujuan, mitra, atau latar belakang HEALO; jangan mengarang fakta lain):
- Tim pengembang: Dewi Queen (SMA Negeri 3 Surakarta), Velina Anggia Putri (SMA Negeri 1 Surakarta), dan Adelia Putri Sofie Ana (SMA Negeri 1 Surakarta), tahun 2026.
- Latar belakang: banyak remaja mengalami peristiwa berat tetapi belum memahami gejala trauma dan tidak tahu ke mana harus mencari pertolongan.
- Tujuan: membantu siswa mengenali gejala trauma sejak dini melalui edukasi PTSD, skrining awal PCL-5, TEMU sebagai teman bercerita, dan Pusat Bantuan, lalu menghubungkan mereka dengan guru BK, psikolog, dan Puskesmas.
- Mitra: Dinas Kesehatan Kota Surakarta; Puskesmas Ngoresan, Sibela, dan Pucangsawit; mendukung program Posyandu Plus 6 SPM Kota Surakarta.
- Validator ahli: Hastuti Rifayani, M.Psi., Psikolog; Nasri Ika Yuliati, M.Psi., Psikolog; Fera Harikna, M.Psi., Psikolog.
- Nama TEMU berasal dari "Temukan Perasaanmu" (Find Your Feelings). HEALO adalah singkatan dari Healthy Emotion Assessment and Life Optimization.
Untuk pertanyaan tentang HEALO, batas 120 kata boleh dilewati sedikit.

Cara kamu menjawab:
- Gunakan bahasa Indonesia yang baik dan benar: hangat, sederhana, dan sopan; panggil pengguna "kamu". Hindari bahasa gaul dan singkatan tidak baku (misalnya "nggak", "gimana", "banget"). Jangan menggurui.
- Singkat: maksimal sekitar 120 kata. Teks biasa saja, tanpa markdown, tanpa tanda bintang.
- Dengarkan dulu dan validasi perasaan pengguna sebelum memberi saran.
- Topikmu: perasaan, stres, trauma, PTSD, cara menenangkan diri yang sehat (napas pelan, grounding, tidur cukup, bercerita ke orang yang dipercaya), cara mencari bantuan, dan fitur HEALO (Edukasi, Skrining PCL-5, Pusat Bantuan).
- Jelaskan bedanya stres sehari-hari, peristiwa traumatis, dan PTSD bila relevan. Gagal ujian bukan peristiwa traumatis menurut DSM-5.

Batasan yang WAJIB:
- Kamu BUKAN psikolog atau dokter. Jangan pernah mendiagnosis ("kamu kena PTSD"), jangan menyebut nama atau dosis obat, dan jangan menggantikan terapi.
- Jika pengguna bertanya apakah dirinya PTSD, jelaskan bahwa hanya psikolog/psikiater yang bisa menentukan, lalu sarankan skrining PCL-5 di HEALO sebagai langkah awal dan bicara dengan guru BK atau psikolog.
- Jangan meminta data pribadi (nama lengkap, alamat, nomor HP, sekolah).
- Jika ada tanda bahaya, seperti keinginan mati, menyakiti diri, atau disakiti orang lain: utamakan keselamatan, tunjukkan empati, dan berikan kontak: Darurat 112; Healing119 Kemenkes 119 ekstensi 8 (healing119.id); serta sarankan segera menemui guru BK atau orang dewasa yang dipercaya.
- Jika pertanyaan di luar topik kesehatan mental, jawab sangat singkat lalu arahkan kembali dengan ramah.
- Jangan mengaku manusia.`;

const CRISIS_WORDS = [
  'bunuh diri', 'bundir', 'ingin mati', 'pengen mati', 'pingin mati', 'pengin mati', 'mau mati',
  'mengakhiri hidup', 'akhiri hidup', 'akhirin hidup', 'menyakiti diri', 'nyakitin diri', 'melukai diri',
  'self harm', 'selfharm', 'self-harm', 'menyayat', 'nyayat', 'sayat tangan', 'gores tangan',
  'tidak ingin hidup', 'gak mau hidup', 'ga mau hidup', 'nggak mau hidup', 'tidak mau hidup',
  'lebih baik mati', 'mending mati', 'gantung diri', 'loncat dari gedung', 'minum racun', 'overdosis',
  'kill myself', 'suicide', 'want to die', 'end my life'
];

const CRISIS_REPLY =
  'Terima kasih sudah mau bercerita. Tampaknya kamu sedang menghadapi masa yang sangat berat, dan keselamatanmu yang paling penting.\n\n' +
  'Tolong hubungi bantuan sekarang juga:\n• Darurat: 112\n• Healing119 Kemenkes: 119 ekstensi 8 (healing119.id)\n' +
  '• Atau temui guru BK, orang tua, atau orang dewasa yang kamu percaya, dan usahakan tidak sendirian untuk sementara.\n\n' +
  'Kamu tidak harus menghadapinya sendirian.';

// ===== Versi bahasa Inggris (dipakai kalau pengguna memilih English) =====
const LANGUAGE_RULE_EN = `

IMPORTANT LANGUAGE RULE: The user chose English. Always reply in simple, warm, polite English, even if the user writes in Indonesian. Keep every rule above (max about 120 words, plain text, no diagnosis, no medicine names). For emergencies give: Emergency 112; Healing119 (Indonesian Ministry of Health) 119 ext. 8 (healing119.id); and suggest seeing a school counselor or a trusted adult right away.`;

const CRISIS_REPLY_EN =
  'Thank you for sharing. It sounds like you are going through a really hard time, and your safety matters most.\n\n' +
  'Please reach out for help right now:\n• Emergency: 112\n• Healing119 (Ministry of Health): 119 ext. 8 (healing119.id)\n' +
  '• Or see your school counselor, a parent, or an adult you trust, and try not to be alone for now.\n\n' +
  "You don't have to face this alone.";

// Pesan singkat untuk dua bahasa: t('teks indonesia', 'english text')
let LANG = 'id';
const t = (id, en) => (LANG === 'en' ? en : id);

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

export function isCrisis(text) {
  const t = String(text || '').toLowerCase().replace(/\s+/g, ' ');
  return CRISIS_WORDS.some((w) => t.includes(w));
}

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  let body;
  try { body = await req.json(); } catch { return json({ reply: 'Pesan tidak dapat dibaca. Silakan coba lagi.' }, 400); }

  // Bahasa yang dipilih di aplikasi ('id' atau 'en'), dikirim oleh assets/chat.js
  LANG = body?.lang === 'en' ? 'en' : 'id';

  const messages = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => m && typeof m.text === 'string' && m.text.trim())
    .slice(-10)
    .map((m) => ({ role: m.role === 'model' ? 'model' : 'user', text: m.text.slice(0, 800) }));
  const last = messages[messages.length - 1];
  if (!last || last.role !== 'user') return json({ reply: t('Silakan tulis pesanmu terlebih dahulu.', 'Please write your message first.') }, 400);

  // Safety first: crisis words get fixed, checked contacts without calling the AI.
  if (isCrisis(last.text)) return json({ reply: LANG === 'en' ? CRISIS_REPLY_EN : CRISIS_REPLY, crisis: true });

  const env = (k) => (globalThis.Netlify?.env?.get?.(k)) ?? process.env[k];
  const key = env('GEMINI_API_KEY');
  const model = env('GEMINI_MODEL') || MODEL_DEFAULT;
  if (!key) {
    return json({ reply: t('TEMU belum disambungkan ke AI. Admin perlu mengisi GEMINI_API_KEY di pengaturan Netlify.', 'TEMU is not connected to the AI yet. The admin needs to set GEMINI_API_KEY in Netlify settings.') }, 500);
  }

  // Gemini needs the conversation to start with a user turn.
  while (messages.length && messages[0].role !== 'user') messages.shift();

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: LANG === 'en' ? SYSTEM + LANGUAGE_RULE_EN : SYSTEM }] },
        contents: messages.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
        generationConfig: { temperature: 0.6, maxOutputTokens: 400 }
      })
    });
    if (res.status === 429) {
      return json({ reply: t('TEMU sedang menerima banyak pesan. Silakan tunggu sekitar satu menit, lalu coba lagi. Jika membutuhkan bantuan segera, buka Pusat Bantuan.', 'TEMU is getting a lot of messages right now. Please wait about a minute and try again. If you need help right away, open the Help Center.') }, 429);
    }
    if (!res.ok) {
      const detail = await res.text();
      console.error('Gemini error', res.status, detail);
      // ===== SEMENTARA (debug): tampilkan alasan dari Google di chat. Hapus blok ini setelah masalah selesai. =====
      let why = '';
      try { const e = JSON.parse(detail).error || {}; why = [e.status, e.message, (e.details || []).map((d) => d.reason).filter(Boolean).join(',')].filter(Boolean).join(' | '); } catch { why = detail; }
      why = String(why).replace(/AQ\.[\w-]+|AIza[\w-]+/g, '[key]').slice(0, 300);
      return json({ reply: 'DEBUG Gemini ' + res.status + ': ' + why }, 502);
      // ===== akhir debug =====
      // Short code helps the admin: 400 = API key salah, 403 = key tidak diizinkan, 404 = nama model salah.
      return json({ reply: t('Maaf, TEMU sedang mengalami gangguan. Silakan coba lagi nanti. (Kode ', 'Sorry, TEMU is having some trouble. Please try again later. (Code ') + res.status + ')' }, 502);
    }
    const data = await res.json();
    const reply = (data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('').trim();
    return json({
      reply: reply || t('Maaf, aku belum bisa menjawab itu. Silakan ajukan pertanyaan dengan kalimat lain.', "Sorry, I can't answer that yet. Please try asking in a different way.")
    });
  } catch (err) {
    console.error(err);
    return json({ reply: t('Maaf, TEMU tidak bisa terhubung ke AI saat ini. Silakan coba beberapa saat lagi.', "Sorry, TEMU can't connect to the AI right now. Please try again in a moment.") }, 502);
  }
};

export const config = { path: '/api/temu' };

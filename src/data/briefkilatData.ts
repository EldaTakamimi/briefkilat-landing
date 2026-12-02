export interface TeamMember {
  name: string;
  nim: string;
  role: string;
}

export const BRIEF_CONFIG = {
  brandName: 'BriefKilat',
  appUrl: 'https://briefkilat-app.vercel.app',
  appUrlPlaceholderLabel: '[LINK_VERCEL_APLIKASI]',
  groupNumber: '6',
  universityInfo:
    'Program Studi Hubungan Masyarakat dan Komunikasi Digital, Fakultas Ilmu Sosial dan Hukum, Universitas Negeri Jakarta (2025).',
  contactEmail: '-',
} as const;

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'Hayfa Prayaschita Safitri', nim: '1414425093', role: 'Product & PR Strategist' },
  { name: 'Samuel Marshal Airlangga Napitupulu', nim: '1414425124', role: 'UI/UX Designer & Frontend Developer' },
  { name: 'Nauval AryoTama Wicaksono', nim: '1414425031', role: 'Quality Control' },
  { name: 'Aisyah Fauziah Mardhotillah', nim: '1414425123', role: 'Content & Copywriter' },
  { name: 'Abimanyu Akusara Fadilah', nim: '1414425051', role: 'QA & Presentation' },
  { name: 'Julya Azzahra', nim: '1414425068', role: 'QA & Presentation' },
  { name: 'Lisa Olviani', nim: '1414425016', role: 'QA & Presentation' },
];

export type SimStageIndex = 0 | 1 | 2 | 3;

export interface SimStageMeta {
  index: SimStageIndex;
  code: string;
  title: string;
  shortLabel: string;
  caption: string;
}

export const SIM_STAGES: SimStageMeta[] = [
  {
    index: 0,
    code: '01',
    title: 'Input 30 Detik',
    shortLabel: '01 · Input 30 Detik',
    caption: '3 Fakta Kunci & 1 Red Line terkunci dalam hitungan detik.',
  },
  {
    index: 1,
    code: '02',
    title: 'Jebakan Wartawan Masuk',
    shortLabel: '02 · Anti-Jebakan',
    caption: 'Pertanyaan pancingan angka dibelokkan otomatis lewat Pivot Formula.',
  },
  {
    index: 2,
    code: '03',
    title: 'Contekan 5 Detik (Mode Saku)',
    shortLabel: '03 · Mode Saku 5s',
    caption: 'Layar baca cepat kontras tinggi tanpa gangguan tombol.',
  },
  {
    index: 3,
    code: '04',
    title: 'Latihan 15 Detik di Mobil',
    shortLabel: '04 · Latihan 15s',
    caption: 'Simulasi timer suara untuk menjaga durasi kutipan tetap tajam.',
  },
];

export const SIM_KEY_FACTS = [
  {
    num: '01',
    text: 'Layanan pulih 100% pukul 08.00 WIB',
    detail: 'Seluruh kanal akses utama kembali beroperasi normal setelah pemulihan bertahap.',
  },
  {
    num: '02',
    text: 'Data & saldo pengguna aman terenkripsi',
    detail: 'Verifikasi berlapis memastikan tidak ada kebocoran maupun perubahan saldo.',
  },
  {
    num: '03',
    text: 'Pemantauan teknis penuh 24 jam',
    detail: 'Tim keandalan sistem dan auditor independen mengawal stabilitas nonstop.',
  },
];

export const SIM_RED_LINE = 'Nominal kerugian sebelum audit forensik selesai.';

export interface TrapPattern {
  id: string;
  label: string;
  reporterQuestion: string;
  pivotBridge: string;
  anchorReply: string;
}

export const TRAP_PATTERNS: TrapPattern[] = [
  {
    id: 'spekulasi',
    label: 'Spekulasi',
    reporterQuestion: 'Apakah benar ada kelalaian fatal atau kebocoran data di balik insiden ini?',
    pivotBridge: 'Kami tidak ingin mendahului hasil verifikasi teknis yang sedang berjalan.',
    anchorReply:
      'Yang dapat dipastikan, layanan pulih 100% pukul 08.00 WIB dan seluruh data aman terenkripsi.',
  },
  {
    id: 'menyalahkan',
    label: 'Menyalahkan',
    reporterQuestion: 'Bukankah ini murni kegagalan tim operasional mengantisipasi lonjakan?',
    pivotBridge: 'Fokus utama kami bukan mencari pihak yang disalahkan, melainkan pemulihan tuntas.',
    anchorReply:
      'Tim kami melakukan pemantauan teknis penuh 24 jam bersama auditor independen.',
  },
  {
    id: 'angka-mentah',
    label: 'Angka Mentah',
    reporterQuestion: 'Berapa total kerugian rupiah yang ditanggung perusahaan akibat gangguan ini?',
    pivotBridge: 'Rekapitulasi nilai finansial masih dalam tahap audit agar akurat di ruang publik.',
    anchorReply:
      'Prioritas kami memastikan data & saldo pengguna aman serta layanan berjalan normal kembali.',
  },
  {
    id: 'luar-topik',
    label: 'Luar Topik',
    reporterQuestion: 'Bagaimana tanggapan Anda soal rumor pergantian jajaran pimpinan bulan depan?',
    pivotBridge: 'Isu struktural memiliki jalur penyampaian resmi tersendiri di luar agenda hari ini.',
    anchorReply:
      'Hari ini kami fokus menjaga stabilitas layanan dengan pemantauan teknis penuh 24 jam.',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Input 30 Detik',
    description: 'Staf humas merangkum 3 fakta kunci & 1 pantangan Red Line sesuai isu.',
  },
  {
    step: '02',
    title: 'Latihan 15 Detik di Mobil',
    description: 'Simulasi pertanyaan jebakan ber-timer sebelum tiba di lokasi wawancara.',
  },
  {
    step: '03',
    title: 'Lirik 5 Detik Sebelum Turun',
    description: 'Buka Mode Saku kontras tinggi tanpa gangguan tombol sebelum kamera menyala.',
  },
];

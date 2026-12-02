export interface TeamMember {
  name: string;
  nim: string;
  role: string;
}

export interface DoorstopScenario {
  id: string;
  label: string;
  context: string;
  coreMessage: string;
  proofPoints: string[];
  redLines: string[];
  trapQuestion: string;
  bridgePhrase: string;
  soundbiteQuote: string;
  durationSeconds: number;
  wordCount: number;
}

/**
 * Konfigurasi terpusat BriefKilat.
 * Ganti nilai APP_VERCEL_URL, groupNumber, contactEmail, dan teamMembers
 * sebelum melakukan deploy final ke Vercel.
 */
export const BRIEF_CONFIG = {
  brandName: 'BriefKilat',
  // Ganti dengan URL Vercel aplikasi utama BriefKilat Anda
  appUrl: 'https://briefkilat-app.vercel.app',
  appUrlPlaceholderLabel: '[LINK_VERCEL_APLIKASI]',
  groupNumber: '6',
  universityInfo:
    'Program Studi Hubungan Masyarakat dan Komunikasi Digital, Fakultas Ilmu Sosial, Universitas Negeri Jakarta (2025).',
  contactEmail: '-',
} as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Hayfa Prayaschita Safitri',
    nim: '1414425093',
    role: 'Product & PR Strategist',
  },
  {
    name: 'Samuel Marshal Airlangga Napituplu',
    nim: '1414425124',
    role: 'UI/UX Designer & Frontend Developer',
  },
  {
    name: 'Nauval AryoTama Wicaksono',
    nim: '1414425031',
    role: 'Quality Control',
  },
  {
    name: 'Aisyah Fauziah Mardhotillah ',
    nim: '1414425123',
    role: 'Content & Copywriter',
  },
  {
    name: 'Abimanyu Akusara Fadilah',
    nim: '1414425051',
    role: 'QA & Presentation',
  },
  {
    name: 'Julya Azzahra',
    nim: '1414425068',
    role: 'QA & Presentation',
  },
{
    name: 'Lisa Olviani',
    nim: '1414425016',
    role: 'QA & Presentation',
  },
];

export const TARGET_PERSONAS = [
  {
    title: 'Staf Media Relations',
    summary:
      'Menyusun narasi inti, bukti pendukung, dan daftar pertanyaan sulit untuk dibagikan seketika sebelum sesi doorstop dimulai.',
  },
  {
    title: 'Sekretaris Perusahaan',
    summary:
      'Menjaga konsistensi pernyataan resmi korporasi agar tetap patuh pada koridor tata kelola dan batas hukum.',
  },
  {
    title: 'Humas Instansi & Kampus',
    summary:
      'Mendampingi pimpinan fakultas atau pejabat lembaga saat dicegat awak media di sela agenda resmi atau rilis kebijakan.',
  },
  {
    title: 'Juru Bicara Organisasi',
    summary:
      'Membaca pesan utama dan batas larangan dalam tampilan huruf besar kontras tinggi sambil berjalan menuju kerumunan wartawan.',
  },
];

export const DOORSTOP_SCENARIOS: DoorstopScenario[] = [
  {
    id: 'layanan-digital',
    label: 'Gangguan Layanan',
    context: 'Wawancara cegat usai rapat koordinasi · Isu gangguan sistem transaksi',
    coreMessage:
      'Pemulihan sistem berjalan bertahap sejak pukul 06.30 WIB, dan seluruh dana maupun data pengguna tetap aman serta terlindungi penuh.',
    proofPoints: [
      '94% kanal transaksi utama sudah kembali normal dalam 3 jam pertama.',
      'Tim teknis melakukan pemantauan nonstop 24 jam bersama auditor independen.',
      'Kompensasi biaya administrasi otomatis berlaku untuk transaksi terdampak.',
    ],
    redLines: [
      'Jangan berspekulasi soal serangan siber sebelum audit forensik rampung.',
      'Hindari menyebut angka kerugian finansial internal yang belum terverifikasi.',
      'Jangan menyalahkan vendor pihak ketiga secara terbuka.',
    ],
    trapQuestion:
      'Apakah gangguan pagi ini membuktikan infrastruktur kalian rapuh dan bocor?',
    bridgePhrase:
      'Kami memahami kekhawatiran pengguna soal keandalan akses. Yang terpenting saat ini adalah memastikan pemulihan berjalan tuntas dan data tetap aman—',
    soundbiteQuote:
      'Pemulihan layanan kini sudah mencapai 94 persen sejak pukul 06.30 WIB, seluruh saldo dan data nasabah aman tanpa pengurangan sepeser pun, dan tim teknis kami mengawal penuh hingga normal 100 persen hari ini.',
    durationSeconds: 16,
    wordCount: 36,
  },
  {
    id: 'kebijakan-kampus',
    label: 'Kebijakan Publik',
    context: 'Wawancara cegat di lobi gedung · Isu penyesuaian aturan operasional',
    coreMessage:
      'Penyesuaian kebijakan diterapkan bertahap setelah dialog terbuka, dengan skema keringanan penuh bagi kelompok terdampak prioritas.',
    proofPoints: [
      'Tiga kali forum dengar pendapat melibatkan perwakilan resmi telah dilaksanakan.',
      'Kuota beasiswa dan afirmasi operasional justru naik 18% pada tahun anggaran ini.',
      'Kanal verifikasi ulang dibuka selama 14 hari kerja tanpa biaya tambahan.',
    ],
    redLines: [
      'Jangan menyatakan keputusan bersifat final tanpa ruang banding atau peninjauan.',
      'Hindari membandingkan kebijakan institusi lain sebagai pembenaran.',
      'Jangan mengomentari unggahan anonim di media sosial.',
    ],
    trapQuestion:
      'Mengapa kebijakan ini terkesan dipaksakan tanpa mendengarkan suara mahasiswa?',
    bridgePhrase:
      'Aspirasi publik justru menjadi bagian dari evaluasi kami sejak awal. Fokus utama kebijakan ini adalah keberlanjutan layanan dan keadilan akses—',
    soundbiteQuote:
      'Setelah tiga forum dialog terbuka, penyesuaian ini kami terapkan secara bertahap dengan peningkatan kuota afirmasi sebesar 18 persen serta pembukaan posko verifikasi ulang selama 14 hari kerja bagi yang membutuhkan.',
    durationSeconds: 15,
    wordCount: 34,
  },
];

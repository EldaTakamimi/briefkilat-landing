export interface TeamMember {
  name: string;
  role: string;
}

export const BRIEF_CONFIG = {
  brandName: 'BriefKilat',
  appUrl: 'https://briefkilat-app.vercel.app',
  groupNumber: '1',
  groupLabel: 'Kelompok 1',
  universityInfo:
    'Program Studi Hubungan Masyarakat dan Komunikasi Digital, Fakultas Ilmu Sosial dan Hukum, Universitas Negeri Jakarta (2025).',
} as const;

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'Hayfa Prayaschita Safitri', role: 'Product & PR Strategist' },
  { name: 'Samuel Marshal Airlangga Napitupulu', role: 'UI/UX Designer & Frontend Developer' },
  { name: 'Nauval AryoTama Wicaksono', role: 'Quality Control' },
  { name: 'Aisyah Fauziah Mardhotillah', role: 'Content & Copywriter' },
  { name: 'Abimanyu Akusara Fadilah', role: 'QA & Presentation' },
  { name: 'Julya Azzahra', role: 'QA & Presentation' },
  { name: 'Lisa Olviani', role: 'QA & Presentation' },
];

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

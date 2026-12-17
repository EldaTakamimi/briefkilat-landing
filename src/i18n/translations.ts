import React, { createContext, useContext, useEffect, useState } from 'react';

export type LanguageCode = 'id' | 'en' | 'ru' | 'ja' | 'zh';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  shortCode: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'id', nativeLabel: 'Bahasa Indonesia', shortCode: 'ID' },
  { code: 'en', nativeLabel: 'English', shortCode: 'EN' },
  { code: 'ru', nativeLabel: 'Русский', shortCode: 'RU' },
  { code: 'ja', nativeLabel: '日本語', shortCode: 'JA' },
  { code: 'zh', nativeLabel: '简体中文', shortCode: 'ZH' },
];

export const LANG_STORAGE_KEY = 'briefkilat_landing_lang';

export interface TranslationSchema {
  meta: {
    title: string;
  };
  nav: {
    overview: string;
    simulation: string;
    features: string;
    workflow: string;
    team: string;
    tryApp: string;
    languageAria: string;
  };
  hero: {
    eyebrow: string;
    tagline: string;
    headline: string;
    highlightPhrase: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    metaLine: string;
    satellites: {
      topLeft: string;
      middleRight: string;
      bottomLeft: string;
    };
    phoneMockup: {
      headerTag: string;
      issueCode: string;
      statusReady: string;
      topicTitle: string;
      factsLabel: string;
      facts: [string, string, string];
      redLineLabel: string;
      redLineText: string;
      lockedLabel: string;
      unlockedLabel: string;
      copyBrief: string;
      copiedBrief: string;
    };
  };
  marquee: {
    row1: string[];
    row2: string[];
  };
  comparison: {
    kicker: string;
    title: string;
    subtitle: string;
    beforeTag: string;
    beforeTitle: string;
    beforeItems: [string, string, string];
    afterTag: string;
    afterTitle: string;
    afterItems: [string, string, string];
  };
  simulation: {
    kicker: string;
    title: string;
    subtitle: string;
    play: string;
    pause: string;
    autoLabel: string;
    manualLabel: string;
    stages: [
      {
        id: 'facts';
        index: string;
        tabLabel: string;
        headline: string;
        description: string;
        optimalBadge: string;
        charUnit: string;
      },
      {
        id: 'pivot';
        index: string;
        tabLabel: string;
        headline: string;
        description: string;
        reporterLabel: string;
        trapType: string;
        reporterPrompt: string;
        bridgeLabel: string;
        bridgeText: string;
        targetFactsLabel: string;
        targetFacts: [string, string];
      },
      {
        id: 'pocket';
        index: string;
        tabLabel: string;
        headline: string;
        description: string;
        obsidianLabel: string;
        daylightLabel: string;
        scanNote: string;
      },
      {
        id: 'drill';
        index: string;
        tabLabel: string;
        headline: string;
        description: string;
        timerLabel: string;
        voiceEqualizerLabel: string;
        curveballPrompt: string;
        waLabel: string;
        waCopyBtn: string;
        waCopiedBtn: string;
      }
    ];
  };
  bento: {
    kicker: string;
    title: string;
    subtitle: string;
    card1: {
      title: string;
      description: string;
      shieldStatusLocked: string;
      shieldStatusOpen: string;
      toggleBtn: string;
    };
    card2: {
      title: string;
      description: string;
      traps: {
        id: string;
        label: string;
        bridge: string;
      }[];
      routedToLabel: string;
    };
    card3: {
      title: string;
      description: string;
      contrastDark: string;
      contrastLight: string;
      drillPreview: string;
      startDrill: string;
      resetDrill: string;
    };
  };
  workflow: {
    kicker: string;
    title: string;
    subtitle: string;
    steps: [
      { number: string; timing: string; title: string; description: string },
      { number: string; timing: string; title: string; description: string },
      { number: string; timing: string; title: string; description: string }
    ];
  };
  team: {
    kicker: string;
    title: string;
    subtitle: string;
    groupLabel: string;
  };
  finale: {
    title: string;
    subtitle: string;
    primaryCta: string;
    commandBtn: string;
    footerNote: string;
  };
  commandMenu: {
    placeholder: string;
    empty: string;
    navigateGroup: string;
    actionsGroup: string;
    languageGroup: string;
    copyWaAction: string;
    copyWaSuccess: string;
    openAppAction: string;
    escLabel: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationSchema> = {
  id: {
    meta: {
      title: 'BriefKilat — Contekan 5 Detik & Jurus Anti-Jebakan Juru Bicara (Kelompok 1 UNJ)',
    },
    nav: {
      overview: 'Ringkasan',
      simulation: 'Simulasi',
      features: 'Fitur',
      workflow: 'Cara Kerja',
      team: 'Tim',
      tryApp: 'Coba Aplikasi',
      languageAria: 'Pilih bahasa antarmuka',
    },
    hero: {
      eyebrow: 'Kelompok 1 UNJ',
      tagline: 'Contekan 5 Detik & Jurus Anti-Jebakan Juru Bicara',
      headline: 'Jangan Hafal Naskah. Kuasai Panggung Media dalam 5 Detik.',
      highlightPhrase: '5 Detik',
      subheadline:
        'Ringkas posisi resmi organisasi menjadi 3 fakta kunci, kunci pagar Red Line yang haram terucap, dan siapkan jurus pivot instan sebelum mikrofon wartawan mendekat.',
      primaryCta: 'Coba Aplikasi',
      secondaryCta: 'Lihat Simulasi',
      metaLine: 'Tanpa Login · Tersimpan Lokal · Siap Pakai di Ponsel',
      satellites: {
        topLeft: 'Input 30 Detik',
        middleRight: '1 Red Line Terkunci',
        bottomLeft: 'Latihan 15 Detik',
      },
      phoneMockup: {
        headerTag: 'Contekan 5 Detik',
        issueCode: 'BRF-01',
        statusReady: 'SIAP TEMPUR',
        topicTitle: 'Gangguan Sistem Layanan Digital',
        factsLabel: '3 Fakta Kunci',
        facts: [
          'Layanan inti sudah pulih 100% sejak pukul 08.00 WIB.',
          'Seluruh data dan saldo pengguna dipastikan aman terenkripsi.',
          'Tim teknis melakukan pemantauan penuh 24 jam ke depan.',
        ],
        redLineLabel: 'JANGAN SEBUT (RED LINE)',
        redLineText: 'Jangan menyebut nominal kerugian sebelum audit internal selesai.',
        lockedLabel: 'Terkunci',
        unlockedLabel: 'Terbuka',
        copyBrief: 'Salin Brief WA',
        copiedBrief: 'Tersalin ke Clipboard',
      },
    },
    marquee: {
      row1: [
        'Jebakan Spekulasi → Tarik ke Fakta Hari Ini',
        'Jebakan Menyalahkan → Empati + Solusi',
        'Jebakan Angka Mentah → Verifikasi Resmi',
        'Jebakan Luar Topik → Kembali ke Pesan Inti',
      ],
      row2: [
        '0% Hafalan Naskah',
        '5 Detik Lirik Sebelum Turun',
        '4 Pola Pembelok Universal',
        '100% Client-Side Tanpa Delay',
      ],
    },
    comparison: {
      kicker: 'Realita Doorstop Media',
      title: 'Teks panjang di WhatsApp runtuh di depan sorot kamera.',
      subtitle:
        'Dalam wawancara cegat 15 detik, mata juru bicara tidak sempat menggulir dinding teks panjang atau dokumen PDF.',
      beforeTag: 'Pola Lama',
      beforeTitle: 'Dinding Teks WhatsApp & PDF 12 Halaman',
      beforeItems: [
        'Paragraf rapat di grup WhatsApp mustahil dipindai saat wartawan menyodorkan mikrofon.',
        'Juru bicara mudah terpancing pertanyaan spekulatif atau menyalahkan vendor.',
        'Angka belum teraudit sering terlanjur terucap lalu memicu berita krisis.',
      ],
      afterTag: 'Dengan BriefKilat',
      afterTitle: 'Contekan 3 Fakta, 1 Red Line & Router Pivot',
      afterItems: [
        'Tiga kalimat fakta di bawah 80 karakter langsung terbaca dalam lirikan 5 detik.',
        'Jembatan kalimat anti-jebakan mengalihkan pertanyaan sensitif ke fakta resmi.',
        'Pagar Red Line mengunci poin terlarang dengan kontras tinggi agar aman di luar kepala.',
      ],
    },
    simulation: {
      kicker: 'Simulasi Produk Interaktif',
      title: 'Lihat bagaimana BriefKilat bekerja di situasi genting.',
      subtitle:
        'Empat tahap persiapan kilat—dari Input 30 Detik hingga Latihan 15 Detik—berjalan otomatis atau klik tahap mana saja.',
      play: 'Putar Otomatis',
      pause: 'Jeda',
      autoLabel: 'Berjalan Otomatis',
      manualLabel: 'Mode Manual',
      stages: [
        {
          id: 'facts',
          index: '01',
          tabLabel: 'Input 30 Detik',
          headline: 'Padatkan isu krisis jadi 3 fakta & 1 pagar larangan.',
          description:
            'Setiap fakta muncul terstruktur dengan indikator kepadatan < 80 karakter dan brankas Red Line terkunci rapat.',
          optimalBadge: 'Optimal < 80 kar',
          charUnit: 'kar',
        },
        {
          id: 'pivot',
          index: '02',
          tabLabel: 'Jebakan Masuk',
          headline: 'Belokkan pertanyaan jebakan langsung ke Fakta 01 & 02.',
          description:
            'Saat pertanyaan spekulatif masuk, sirkuit pivot meneruskan alur bicara ke jembatan resmi dan menerangi fakta aman.',
          reporterLabel: 'Pertanyaan Wartawan',
          trapType: 'Jebakan: Spekulasi',
          reporterPrompt: '“Apakah benar gangguan pagi ini akibat kelalaian fatal atau kebocoran internal?”',
          bridgeLabel: 'Formula Pivot Resmi',
          bridgeText:
            '“Kami tidak mendahului hasil verifikasi resmi yang berjalan. Yang dapat kami pastikan saat ini:”',
          targetFactsLabel: 'Fakta Terverifikasi Menyala',
          targetFacts: [
            'Layanan inti sudah pulih 100% sejak pukul 08.00 WIB.',
            'Seluruh data dan saldo pengguna dipastikan aman terenkripsi.',
          ],
        },
        {
          id: 'pocket',
          index: '03',
          tabLabel: 'Contekan 5 Detik',
          headline: 'Beralih ke mode kontras siang hari di luar ruangan.',
          description:
            'Kartu saku bebas gangguan dengan sakelar Obsidian Gelap / Kontras Siang untuk wawancara di bawah terik matahari.',
          obsidianLabel: 'Obsidian Gelap',
          daylightLabel: 'Kontras Siang',
          scanNote: 'Pemindaian visual 5 detik tepat sebelum lampu kamera menyala.',
        },
        {
          id: 'drill',
          index: '04',
          tabLabel: 'Latihan 15 Detik',
          headline: 'Uji refleks soundbite 15 detik & ekspor ke WhatsApp.',
          description:
            'Hitung mundur melingkar melatih suara mantap dalam satu tarikan napas sebelum dikirim ke grup eksekutif.',
          timerLabel: 'Sisa Waktu',
          voiceEqualizerLabel: 'Ritme Suara Stabil',
          curveballPrompt: '“Singkat saja, berapa miliar total kerugian yang ditanggung hari ini?”',
          waLabel: 'Siap Kirim WhatsApp Tim PR',
          waCopyBtn: 'Salin Format WA',
          waCopiedBtn: 'Format Tersalin',
        },
      ],
    },
    bento: {
      kicker: '3 Fitur Unggulan',
      title: 'Dirancang khusus untuk disiplin pesan di bawah tekanan.',
      subtitle:
        'Uji langsung kunci pengaman Red Line, router anti-jebakan, dan timer 15 detik di dalam setiap kartu.',
      card1: {
        title: 'Contekan 3 Fakta & 1 Pantangan',
        description:
          'Pisahkan tiga pesan kunci yang wajib terucap dari satu pagar merah Red Line yang terkunci rapat secara visual.',
        shieldStatusLocked: 'Red Line Terkunci Aman',
        shieldStatusOpen: 'Mode Sunting Terbuka',
        toggleBtn: 'Ubah Kunci',
      },
      card2: {
        title: 'Jurus Anti-Jebakan Tak Terduga',
        description:
          'Klik salah satu dari 4 pola jebakan untuk melihat kalimat transisi resmi menuju fakta terverifikasi.',
        routedToLabel: 'Dialihkan ke Fakta 01',
        traps: [
          {
            id: 'spekulasi',
            label: 'Spekulasi',
            bridge:
              'Kami tidak berspekulasi sebelum audit tuntas. Fakta yang terverifikasi saat ini:',
          },
          {
            id: 'menyalahkan',
            label: 'Menyalahkan',
            bridge:
              'Fokus kami menuntaskan pemulihan bagi pengguna, bukan mencari pihak tertuduh:',
          },
          {
            id: 'angka',
            label: 'Angka',
            bridge:
              'Angka resmi sedang diverifikasi agar akurat. Yang sudah kami pastikan:',
          },
          {
            id: 'luar-topik',
            label: 'Luar Topik',
            bridge:
              'Hal tersebut di luar agenda hari ini. Terkait layanan utama yang kami sampaikan:',
          },
        ],
      },
      card3: {
        title: 'Mode Saku & Latihan 15 Detik',
        description:
          'Ubah kontras layar untuk kondisi luar ruang dan latih ketepatan waktu bicara dengan ring timer langsung.',
        contrastDark: 'Obsidian',
        contrastLight: 'Terang Siang',
        drillPreview: 'Latihan 15s',
        startDrill: 'Mulai 15s',
        resetDrill: 'Ulang',
      },
    },
    workflow: {
      kicker: 'Cara Kerja 3 Langkah',
      title: 'Dari ruang krisis ke panggung kamera tanpa jeda.',
      subtitle: 'Tiga langkah berurutan yang menyala seiring guliran Anda dari persiapan hingga tampil.',
      steps: [
        {
          number: '01',
          timing: '20 Detik',
          title: 'Kunci 3 Fakta & 1 Red Line',
          description:
            'Masukkan tiga poin padat paling penting beserta satu batasan kalimat yang haram dibahas di depan media.',
        },
        {
          number: '02',
          timing: '25 Detik',
          title: 'Petakan Jurus Anti-Jebakan',
          description:
            'Uji pertanyaan pancingan seperti spekulasi atau angka mentah, lalu sambungkan dengan jembatan pivot resmi.',
        },
        {
          number: '03',
          timing: '15 Detik',
          title: 'Latih Soundbite & Tampil Tenang',
          description:
            'Jalankan simulasi hitungan 15 detik, aktifkan Mode Saku 5 detik, dan salin ringkasan rapi ke tim.',
        },
      ],
    },
    team: {
      kicker: 'Kelompok 1 · Universitas Negeri Jakarta',
      title: 'Dikembangkan oleh mahasiswa Humas & Komunikasi Digital UNJ.',
      subtitle:
        'Kolaborasi riset strategi komunikasi krisis, desain antarmuka presisi, dan pengujian pengalaman pengguna.',
      groupLabel: 'Kelompok 1',
    },
    finale: {
      title: 'Siap tampil tenang di depan kamera?',
      subtitle:
        'Buka aplikasi BriefKilat langsung dari peramban ponsel atau desktop tanpa instalasi dan tanpa akun.',
      primaryCta: 'Coba Aplikasi',
      commandBtn: 'Menu Perintah (⌘K)',
      footerNote: '© 2025 BriefKilat · Proyek Kelompok 1 UNJ',
    },
    commandMenu: {
      placeholder: 'Cari bagian, ganti bahasa, atau salin contoh brief...',
      empty: 'Tidak ada perintah yang cocok.',
      navigateGroup: 'Navigasi Halaman',
      actionsGroup: 'Aksi Cepat',
      languageGroup: 'Bahasa Antarmuka (5 Bahasa)',
      copyWaAction: 'Salin Contoh Brief BRF-01 (WhatsApp)',
      copyWaSuccess: 'Brief BRF-01 berhasil disalin',
      openAppAction: 'Buka Aplikasi BriefKilat (Vercel)',
      escLabel: 'ESC untuk tutup',
    },
  },

  en: {
    meta: {
      title: 'BriefKilat — 5-Second Cue Cards & Anti-Trap Pivots (Group 1 UNJ)',
    },
    nav: {
      overview: 'Overview',
      simulation: 'Simulation',
      features: 'Features',
      workflow: 'Workflow',
      team: 'Team',
      tryApp: 'Try App',
      languageAria: 'Select interface language',
    },
    hero: {
      eyebrow: 'Group 1 UNJ',
      tagline: '5-Second Cue Cards & Anti-Trap Pivots for Spokespersons',
      headline: 'Don’t Memorize Scripts. Command the Media Stage in 5 Seconds.',
      highlightPhrase: '5 Seconds',
      subheadline:
        'Distill your organization’s stance into 3 verified key facts, lock down the off-limits Red Line, and trigger instant pivot bridges before reporters raise their mics.',
      primaryCta: 'Try App',
      secondaryCta: 'Watch Simulation',
      metaLine: 'No Login Required · Local Browser Persistence · Mobile Ready',
      satellites: {
        topLeft: '30-Sec Input',
        middleRight: '1 Red Line Locked',
        bottomLeft: '15-Sec Drill',
      },
      phoneMockup: {
        headerTag: '5-Second Cue Card',
        issueCode: 'BRF-01',
        statusReady: 'BATTLE-READY',
        topicTitle: 'Core Digital Service Disruption',
        factsLabel: '3 Key Facts',
        facts: [
          'Core services reached 100% recovery as of 08:00 local time.',
          'All customer records and account balances remain encrypted and safe.',
          'Engineering teams maintain 24-hour continuous live monitoring.',
        ],
        redLineLabel: 'DO NOT SAY (RED LINE)',
        redLineText: 'Never cite financial loss estimates before internal audit completion.',
        lockedLabel: 'Locked',
        unlockedLabel: 'Unlocked',
        copyBrief: 'Copy WA Brief',
        copiedBrief: 'Copied to Clipboard',
      },
    },
    marquee: {
      row1: [
        'Speculation Trap → Pull Back to Verified Facts',
        'Blame Trap → Empathy + Resolution Focus',
        'Unverified Numbers Trap → Official Audit Guard',
        'Off-Topic Bait → Anchor to Core Briefing',
      ],
      row2: [
        '0% Script Memorization',
        '5-Second Glance Before Camera Roll',
        '4 Universal Pivot Patterns',
        '100% Client-Side Zero Delay',
      ],
    },
    comparison: {
      kicker: 'The Doorstop Reality',
      title: 'Chaotic WhatsApp walls of text collapse under live cameras.',
      subtitle:
        'During an unscripted 15-second hallway ambush, spokespersons never have time to scroll through dense chat threads or 12-page memos.',
      beforeTag: 'Legacy Prep',
      beforeTitle: 'Chaotic WhatsApp Walls & 12-Page PDFs',
      beforeItems: [
        'Dense chat paragraphs are impossible to scan once microphones are inches away.',
        'Spokespersons get baited into speculation or shifting blame onto vendors.',
        'Unverified numbers slip out live and turn into tomorrow’s crisis headline.',
      ],
      afterTag: 'With BriefKilat',
      afterTitle: '3-Fact Cue Cards, 1 Red Line & Pivot Router',
      afterItems: [
        'Three tight sentences under 80 characters register in a single 5-second glance.',
        'Structured neutral bridges steer hostile questions back to verified facts.',
        'High-contrast Red Line vault locks prohibited topics out of muscle memory.',
      ],
    },
    simulation: {
      kicker: 'Interactive Product Simulation',
      title: 'Watch BriefKilat operate under media pressure.',
      subtitle:
        'Four rapid briefing stages—from 30-second input to a 15-second soundbite drill—auto-playing or selectable on click.',
      play: 'Auto-Play',
      pause: 'Pause',
      autoLabel: 'Auto-Playing',
      manualLabel: 'Paused',
      stages: [
        {
          id: 'facts',
          index: '01',
          tabLabel: '30-Sec Input',
          headline: 'Condense complex crisis briefs into 3 facts & 1 Red Line.',
          description:
            'Key facts pop in with < 80 character conciseness meters while the crimson Red Line vault locks firmly below.',
          optimalBadge: 'Optimal < 80 ch',
          charUnit: 'ch',
        },
        {
          id: 'pivot',
          index: '02',
          tabLabel: 'Incoming Trap',
          headline: 'Route loaded reporter traps straight into Facts 01 & 02.',
          description:
            'An incoming trap alert fires down the pivot circuit beam into your neutral bridge, illuminating verified facts.',
          reporterLabel: 'Reporter Trap',
          trapType: 'Trap: Speculation',
          reporterPrompt: '“Is it true this outage was triggered by internal negligence or a data leak?”',
          bridgeLabel: 'Official Pivot Bridge',
          bridgeText:
            '“We will not preempt ongoing technical verification. What we can confirm right now is:”',
          targetFactsLabel: 'Illuminated Safe Facts',
          targetFacts: [
            'Core services reached 100% recovery as of 08:00 local time.',
            'All customer records and account balances remain encrypted and safe.',
          ],
        },
        {
          id: 'pocket',
          index: '03',
          tabLabel: '5-Sec Cue Card',
          headline: 'Flip to daylight high-contrast mode for outdoor press scrums.',
          description:
            'Distraction-free pocket card with an instant Obsidian Dark / Daylight High-Contrast flip switch.',
          obsidianLabel: 'Obsidian Dark',
          daylightLabel: 'Daylight Contrast',
          scanNote: 'Engineered for a 5-second glance right before camera lights turn on.',
        },
        {
          id: 'drill',
          index: '04',
          tabLabel: '15-Sec Drill',
          headline: 'Rehearse a 15-second soundbite & dispatch via WhatsApp.',
          description:
            'Live countdown ring paired with a voice-wave equalizer trains crisp delivery before one-tap WhatsApp export.',
          timerLabel: 'Remaining',
          voiceEqualizerLabel: 'Cadence Lock Active',
          curveballPrompt: '“Briefly—how many millions in losses did the company incur today?”',
          waLabel: 'Ready for Executive WhatsApp Dispatch',
          waCopyBtn: 'Copy WA Brief',
          waCopiedBtn: 'Copied Brief',
        },
      ],
    },
    bento: {
      kicker: '3 Core Capabilities',
      title: 'Purpose-built for message discipline under scrutiny.',
      subtitle:
        'Test the Red Line safety lock, trap pivot router, and 15-second timer directly inside each interactive card.',
      card1: {
        title: '3 Key Facts & 1 Red Line',
        description:
          'Separate three approved talking points from one visually locked crimson Red Line barrier.',
        shieldStatusLocked: 'Red Line Locked',
        shieldStatusOpen: 'Editing Unlocked',
        toggleBtn: 'Toggle Lock',
      },
      card2: {
        title: 'Unscripted Trap Pivot Router',
        description:
          'Click any of the 4 hostile question traps to preview the bridging phrase routing back to verified facts.',
        routedToLabel: 'Routed to Fact 01',
        traps: [
          {
            id: 'spekulasi',
            label: 'Speculation',
            bridge:
              'We do not speculate ahead of verified audit findings. What is confirmed right now:',
          },
          {
            id: 'menyalahkan',
            label: 'Blame',
            bridge:
              'Our priority is restoring uninterrupted service for users rather than assigning blame:',
          },
          {
            id: 'angka',
            label: 'Figures',
            bridge:
              'Official figures are under formal review for accuracy. Verified facts stand as follows:',
          },
          {
            id: 'luar-topik',
            label: 'Off-Topic',
            bridge:
              'That falls outside today’s briefing scope. Regarding the core operational update:',
          },
        ],
      },
      card3: {
        title: 'Pocket Mode & 15-Second Drill',
        description:
          'Flip screen polarity for bright outdoor briefings and sharpen 15-second delivery with a live ring timer.',
        contrastDark: 'Obsidian',
        contrastLight: 'Daylight',
        drillPreview: '15s Reflex',
        startDrill: 'Run 15s',
        resetDrill: 'Reset',
      },
    },
    workflow: {
      kicker: '3-Step Workflow',
      title: 'From crisis room to camera frame without friction.',
      subtitle: 'Watch the 3-node briefing circuit illuminate progressively as you scroll.',
      steps: [
        {
          number: '01',
          timing: '20 Sec',
          title: 'Lock 3 Facts & 1 Red Line',
          description:
            'Capture three crisp statements and establish the single boundary no speaker may cross.',
        },
        {
          number: '02',
          timing: '25 Sec',
          title: 'Map Anti-Trap Pivots',
          description:
            'Anticipate speculation, blame, or premature numbers with calm, repeatable bridging phrases.',
        },
        {
          number: '03',
          timing: '15 Sec',
          title: 'Drill Soundbite & Command',
          description:
            'Time a 15-second spoken run-through, switch to 5-second Pocket Mode, and brief leadership.',
        },
      ],
    },
    team: {
      kicker: 'Group 1 · Universitas Negeri Jakarta',
      title: 'Built by Public Relations & Digital Communication students at UNJ.',
      subtitle:
        'Combining crisis communication strategy, precision interface design, and rigorous quality assurance.',
      groupLabel: 'Group 1',
    },
    finale: {
      title: 'Ready to stay calm in front of every camera?',
      subtitle:
        'Launch the BriefKilat web app directly in any mobile or desktop browser with zero sign-up.',
      primaryCta: 'Try App',
      commandBtn: 'Command Menu (⌘K)',
      footerNote: '© 2025 BriefKilat · Group 1 UNJ Project',
    },
    commandMenu: {
      placeholder: 'Jump to section, switch language, or copy sample brief...',
      empty: 'No matching commands found.',
      navigateGroup: 'Navigate Sections',
      actionsGroup: 'Quick Actions',
      languageGroup: 'Interface Language (5 Languages)',
      copyWaAction: 'Copy Sample BRF-01 Brief (WhatsApp)',
      copyWaSuccess: 'BRF-01 brief copied to clipboard',
      openAppAction: 'Launch BriefKilat App (Vercel)',
      escLabel: 'ESC to close',
    },
  },

  ru: {
    meta: {
      title: 'BriefKilat — Шпаргалка за 5 секунд и защита от вопросов (Группа 1 UNJ)',
    },
    nav: {
      overview: 'Обзор',
      simulation: 'Симуляция',
      features: 'Функции',
      workflow: 'Как работает',
      team: 'Команда',
      tryApp: 'Открыть приложение',
      languageAria: 'Выбрать язык интерфейса',
    },
    hero: {
      eyebrow: 'Группа 1 UNJ',
      tagline: 'Шпаргалка за 5 секунд и защита от каверзных вопросов для спикеров',
      headline: 'Не заучивайте текст. Управляйте повесткой перед камерами за 5 секунд.',
      highlightPhrase: '5 секунд',
      subheadline:
        'Сведите позицию компании к 3 проверенным фактам, заблокируйте запретную красную линию и подготовьте мгновенный перехват вопроса до того, как включатся камеры.',
      primaryCta: 'Открыть приложение',
      secondaryCta: 'Смотреть симуляцию',
      metaLine: 'Без регистрации · Локальное хранение · Адаптация под смартфон',
      satellites: {
        topLeft: 'Ввод за 30 секунд',
        middleRight: '1 запрет защищён',
        bottomLeft: 'Тренинг 15 секунд',
      },
      phoneMockup: {
        headerTag: 'Шпаргалка за 5 секунд',
        issueCode: 'BRF-01',
        statusReady: 'ГОТОВО К ЭФИРУ',
        topicTitle: 'Сбой цифровой сервисной платформы',
        factsLabel: '3 ключевых факта',
        facts: [
          'Основные сервисы полностью восстановлены на 100% с 08:00.',
          'Все данные клиентов и балансы надёжно зашифрованы и защищены.',
          'Инженерная команда ведёт круглосуточный мониторинг систем.',
        ],
        redLineLabel: 'НЕ ПРОИЗНОСИТЬ (КРАСНАЯ ЛИНИЯ)',
        redLineText: 'Не называть сумму ущерба до завершения официального аудита.',
        lockedLabel: 'Заблокировано',
        unlockedLabel: 'Открыто',
        copyBrief: 'Копировать для WA',
        copiedBrief: 'Скопировано в буфер',
      },
    },
    marquee: {
      row1: [
        'Ловушка домыслов → Возврат к фактам дня',
        'Поиск виновных → Эмпатия и решение',
        'Сырые цифры → Официальная проверка',
        'Увод от темы → Фокус на главном тезисе',
      ],
      row2: [
        '0% зубрёжки текста',
        '5 секунд на взгляд перед эфиром',
        '4 универсальных мостика',
        '100% Client-Side без задержек',
      ],
    },
    comparison: {
      kicker: 'Реальность пресс-подхода',
      title: 'Длинные простыни текста в WhatsApp бесполезны перед камерой.',
      subtitle:
        'Во время спонтанного 15-секундного комментария в коридоре у спикера нет времени листать переписки или двенадцать страниц PDF.',
      beforeTag: 'Как было раньше',
      beforeTitle: 'Хаос в WhatsApp и PDF на 12 страниц',
      beforeItems: [
        'Плотный текст невозможно прочитать беглым взглядом, когда микрофоны уже перед лицом.',
        'Спикера легко спровоцировать на домыслы или поиск виновных среди подрядчиков.',
        'Непроверенные цифры попадают в эфир и превращаются в кризисный заголовок.',
      ],
      afterTag: 'С BriefKilat',
      afterTitle: 'Карточка на 3 факта, 1 запрет и роутер перехвата',
      afterItems: [
        'Три лаконичных тезиса считываются взглядом ровно за 5 секунд.',
        'Готовые речевые мостики мягко возвращают острый вопрос к официальной повестке.',
        'Блок «Красная линия» чётко фиксирует табу, исключая случайные оговорки.',
      ],
    },
    simulation: {
      kicker: 'Интерактивная симуляция',
      title: 'Посмотрите, как BriefKilat работает в критический момент.',
      subtitle:
        'Четыре этапа экспресс-подготовки — от ввода за 30 секунд до 15-секундного тренинга — в авторежиме или по клику.',
      play: 'Автозапуск',
      pause: 'Пауза',
      autoLabel: 'Автовоспроизведение',
      manualLabel: 'Пауза',
      stages: [
        {
          id: 'facts',
          index: '01',
          tabLabel: 'Ввод 30 секунд',
          headline: 'Сожмите кризисный бриф до 3 фактов и 1 жёсткого табу.',
          description:
            'Индикаторы краткости помогают удержать тезисы компактными, пока красная линия надёжно защищена.',
          optimalBadge: 'Оптимум < 80 симв.',
          charUnit: 'зн.',
        },
        {
          id: 'pivot',
          index: '02',
          tabLabel: 'Уловка в эфире',
          headline: 'Перенаправьте каверзный вопрос прямо в Факты 01 и 02.',
          description:
            'Сигнал провокационного вопроса проходит по изогнутой цепи в формулу перехвата и подсвечивает безопасные факты.',
          reporterLabel: 'Вопрос журналиста',
          trapType: 'Уловка: Спекуляция',
          reporterPrompt: '«Правда ли, что сбой вызван халатностью или внутренней утечкой данных?»',
          bridgeLabel: 'Формула перехвата',
          bridgeText:
            '«Мы не опережаем результаты официальной проверки. На данный момент мы точно подтверждаем:»',
          targetFactsLabel: 'Безопасные факты активны',
          targetFacts: [
            'Основные сервисы полностью восстановлены на 100% с 08:00.',
            'Все данные клиентов и балансы надёжно зашифрованы и защищены.',
          ],
        },
        {
          id: 'pocket',
          index: '03',
          tabLabel: 'Карточка 5 сек',
          headline: 'Мгновенный переход на дневной контраст для съёмки на улице.',
          description:
            'Минималистичная карточка с переключателем между тёмным обсидианом и ярким дневным режимом.',
          obsidianLabel: 'Тёмный обсидиан',
          daylightLabel: 'Дневной контраст',
          scanNote: 'Спроектировано для считывания за 5 секунд до команды «Мотор!».',
        },
        {
          id: 'drill',
          index: '04',
          tabLabel: 'Тренинг 15 сек',
          headline: 'Отрепетируйте 15-секундный ответ и отправьте в WhatsApp.',
          description:
            'Живой круговой таймер и голосовой эквалайзер тренируют уверенную подачу на одном дыхании.',
          timerLabel: 'Осталось',
          voiceEqualizerLabel: 'Ровный ритм речи',
          curveballPrompt: '«Коротко: сколько миллионов составила сумма потерь за сегодня?»',
          waLabel: 'Готово к отправке в рабочий чат',
          waCopyBtn: 'Копировать для WA',
          waCopiedBtn: 'Сводка скопирована',
        },
      ],
    },
    bento: {
      kicker: '3 ключевых модуля',
      title: 'Создано для дисциплины речи под давлением.',
      subtitle:
        'Испытайте защиту красной линии, переключатель уловок и 15-секундный таймер прямо внутри каждой карточки.',
      card1: {
        title: '3 ключевых факта и 1 запрет',
        description:
          'Разделите три обязательных тезиса и одну визуально заблокированную красную линию.',
        shieldStatusLocked: 'Линия защищена',
        shieldStatusOpen: 'Правка открыта',
        toggleBtn: 'Замок',
      },
      card2: {
        title: 'Перехват неожиданных вопросов',
        description:
          'Нажмите на любой из 4 типов уловок, чтобы увидеть формулу плавного возврата к проверенному факту.',
        routedToLabel: 'Переход к Факту 01',
        traps: [
          {
            id: 'spekulasi',
            label: 'Спекуляция',
            bridge:
              'Мы не комментируем домыслы до завершения аудита. Подтверждённый факт таков:',
          },
          {
            id: 'menyalahkan',
            label: 'Обвинения',
            bridge:
              'Наш приоритет — стабильная работа сервиса для людей, а не взаимные обвинения:',
          },
          {
            id: 'angka',
            label: 'Цифры',
            bridge:
              'Точные показатели проходят официальную сверку. Проверенные данные на этот час:',
          },
          {
            id: 'luar-topik',
            label: 'Не по теме',
            bridge:
              'Этот вопрос выходит за рамки сегодняшней повестки. По ключевому событию:',
          },
        ],
      },
      card3: {
        title: 'Карманный режим и тренинг 15 сек',
        description:
          'Адаптация контраста под уличный свет и репетиция 15-секундного ответа на сложные вопросы.',
        contrastDark: 'Обсидиан',
        contrastLight: 'Дневной',
        drillPreview: 'Таймер 15с',
        startDrill: 'Старт 15с',
        resetDrill: 'Сброс',
      },
    },
    workflow: {
      kicker: 'Алгоритм за 3 шага',
      title: 'От кризисного штаба к объективам камер без пауз.',
      subtitle: 'Три этапа подготовки, которые подсвечиваются по мере прокрутки страницы.',
      steps: [
        {
          number: '01',
          timing: '20 сек',
          title: 'Зафиксируйте 3 факта и 1 запрет',
          description:
            'Сформулируйте три опорных тезиса и одно жёсткое ограничение, которое нельзя озвучивать.',
        },
        {
          number: '02',
          timing: '25 сек',
          title: 'Настройте перехват уловок',
          description:
            'Подготовьте спокойные речевые мостики на случай спекуляций, обвинений или вопросов о цифрах.',
        },
        {
          number: '03',
          timing: '15 сек',
          title: 'Пройдите 15с тренинг и выходите в эфир',
          description:
            'Проверьте тайминг речи за 15 секунд и отправьте итоговый бриф руководителям в один клик.',
        },
      ],
    },
    team: {
      kicker: 'Группа 1 · Universitas Negeri Jakarta',
      title: 'Разработано студентами факультета PR и цифровых коммуникаций UNJ.',
      subtitle:
        'Проект Группы 1: синтез антикризисных коммуникаций, точного интерфейсного дизайна и контроля качества.',
      groupLabel: 'Группа 1',
    },
    finale: {
      title: 'Готовы сохранять спокойствие перед любой камерой?',
      subtitle:
        'Откройте веб-приложение BriefKilat прямо в браузере смартфона или ПК — без установки и регистрации.',
      primaryCta: 'Открыть приложение',
      commandBtn: 'Командное меню (⌘K)',
      footerNote: '© 2025 BriefKilat · Проект Группы 1 UNJ',
    },
    commandMenu: {
      placeholder: 'Перейти к разделу, сменить язык или скопировать бриф...',
      empty: 'Подходящие команды не найдены.',
      navigateGroup: 'Разделы страницы',
      actionsGroup: 'Быстрые действия',
      languageGroup: 'Язык интерфейса (5 языков)',
      copyWaAction: 'Копировать пример BRF-01 (WhatsApp)',
      copyWaSuccess: 'Бриф BRF-01 скопирован',
      openAppAction: 'Запустить BriefKilat (Vercel)',
      escLabel: 'ESC чтобы закрыть',
    },
  },

  ja: {
    meta: {
      title: 'BriefKilat — 5秒カンペ＆誘導質問対策ツール（第1グループ UNJ）',
    },
    nav: {
      overview: '概要',
      simulation: '実演',
      features: '機能',
      workflow: '手順',
      team: '開発チーム',
      tryApp: 'アプリを試す',
      languageAria: '表示言語を選択',
    },
    hero: {
      eyebrow: '第1グループ UNJ',
      tagline: '広報・スポークスマンのための5秒カンペ＆誘導質問対策ツール',
      headline: '原稿の丸暗記は不要。わずか5秒でメディア対応の主導権を握る。',
      highlightPhrase: '5秒',
      subheadline:
        '公式見解を3つの重要事実に凝縮し、絶対に口にできないNGラインをロック。記者のマイクが向けられる直前に、最適な切り返しフレーズを瞬時に組み立てます。',
      primaryCta: 'アプリを試す',
      secondaryCta: 'シミュレーションを見る',
      metaLine: 'ログイン不要 · 端末内ローカル保存 · モバイル最適化',
      satellites: {
        topLeft: '30秒スピード入力',
        middleRight: 'NGライン1件ロック',
        bottomLeft: '15秒瞬発ドリル',
      },
      phoneMockup: {
        headerTag: '5秒カンペ',
        issueCode: 'BRF-01',
        statusReady: '対応準備完了',
        topicTitle: 'デジタル基盤サービスの障害対応',
        factsLabel: '3つの重要事実',
        facts: [
          '主要サービスは本日08:00時点で100%正常復旧しています。',
          'すべての顧客データおよび残高は暗号化され安全に保護されています。',
          '技術チームが今後24時間体制でシステムを常時監視しています。',
        ],
        redLineLabel: '発言禁止（NGライン）',
        redLineText: '内部監査の完了前に、損害額の概算を口にしないこと。',
        lockedLabel: 'ロック中',
        unlockedLabel: '編集可能',
        copyBrief: 'WA形式でコピー',
        copiedBrief: 'コピーしました',
      },
    },
    marquee: {
      row1: [
        '憶測の罠 → 確認済み事実に引き戻す',
        '責任追及 → 共感と解決策に軸足を置く',
        '未確定数値 → 監査後の公式発表を案内',
        '話題逸らし → 本日の核心へ戻す',
      ],
      row2: [
        '原稿丸暗記 0%',
        'カメラ直前の5秒一瞥',
        '4つの汎用切り返しパターン',
        '遅延ゼロの100%クライアント動作',
      ],
    },
    comparison: {
      kicker: 'ぶら下がり取材の現実',
      title: 'WhatsAppの長文連絡網は、本番のカメラ前では役立ちません。',
      subtitle:
        'わずか15秒の廊下での突撃取材では、長文チャットや12ページのPDF資料をスクロールする余裕はありません。',
      beforeTag: '従来の準備',
      beforeTitle: '散らばったチャット長文と12ページのPDF',
      beforeItems: [
        'マイクが迫った瞬間、密集した長文チャットはひと目で把握できません。',
        '憶測を誘う質問や責任転嫁の誘導に思わず乗ってしまうリスクがあります。',
        '未確定の数値がうっかり口から出ると、翌日の危機報道につながります。',
      ],
      afterTag: 'BriefKilat導入後',
      afterTitle: '3つの事実カード・1つのNGライン・切り返しルーター',
      afterItems: [
        '簡潔な3つの事実が5秒のひと目で頭に入り、ブレない発言を実現します。',
        '中立的なブリッジフレーズで、誘導尋問を公式見解へとスムーズに誘導します。',
        '高コントラストのNGライン警告が、致命的な失言を物理的に防ぎます。',
      ],
    },
    simulation: {
      kicker: 'インタラクティブ実演',
      title: '緊急取材の現場でBriefKilatがどう機能するか体験。',
      subtitle:
        '30秒入力から15秒サウンドバイト訓練まで、4段階のワークフローを自動再生またはクリックで確認できます。',
      play: '自動再生',
      pause: '一時停止',
      autoLabel: '自動再生中',
      manualLabel: '手動モード',
      stages: [
        {
          id: 'facts',
          index: '01',
          tabLabel: '30秒入力',
          headline: '複雑な危機対応を「3つの事実＋1つのNG」に圧縮。',
          description:
            '簡潔さゲージが文字数をガイドし、下部のNGライン保護ボックスを確実にロックします。',
          optimalBadge: '最適 < 80文字',
          charUnit: '字',
        },
        {
          id: 'pivot',
          index: '02',
          tabLabel: '誘導質問発生',
          headline: '誘導質問を光の回路でかわし、事実01・02へ着地。',
          description:
            '記者の罠アラートから安全なブリッジ構文を経由して、確認済みの重要事実へと視線を導きます。',
          reporterLabel: '記者の誘導質問',
          trapType: '罠：憶測・責任追及',
          reporterPrompt: '「今回の障害は内部の重大な過失や情報漏洩が原因ではないですか？」',
          bridgeLabel: '公式ピボット構文',
          bridgeText:
            '「進行中の公式検証に先立つ推測は控えます。現時点で確実にお伝えできる事実は以下の通りです。」',
          targetFactsLabel: '安全な重要事実が点灯',
          targetFacts: [
            '主要サービスは本日08:00時点で100%正常復旧しています。',
            'すべての顧客データおよび残高は暗号化され安全に保護されています。',
          ],
        },
        {
          id: 'pocket',
          index: '03',
          tabLabel: '5秒カンペ',
          headline: '屋外取材でもくっきり読める高コントラスト切替。',
          description:
            '控室のオブシディアン表示から直射日光下の白背景表示へワンタップで反転します。',
          obsidianLabel: 'オブシディアン暗色',
          daylightLabel: '屋外高コントラスト',
          scanNote: 'カメラ点灯直前の5秒間で要点を再確認するための視認設計。',
        },
        {
          id: 'drill',
          index: '04',
          tabLabel: '15秒ドリル',
          headline: '15秒タイマーと音声波形ガイドで瞬発力を鍛える。',
          description:
            '円形カウントダウンと7本バーの音声波形に合わせて、結論を一気に言い切る練習ができます。',
          timerLabel: '残り時間',
          voiceEqualizerLabel: '発話リズム安定中',
          curveballPrompt: '「手短に伺います。本日の障害による損失額は何億円規模ですか？」',
          waLabel: '広報・役員グループへ送信可能',
          waCopyBtn: 'WA用テキストをコピー',
          waCopiedBtn: 'コピー完了',
        },
      ],
    },
    bento: {
      kicker: '3つの主要機能',
      title: '極度の緊張下でもメッセージの一貫性を保つために。',
      subtitle: '各カード内の安全ロック、切り返しルーター、15秒タイマーを直接操作して体験できます。',
      card1: {
        title: '3つの重要事実と1つのNGライン',
        description:
          '必ず伝えるべき3つの公式見解と、視覚的にロックされた1つの発言禁止事項を明確に分離します。',
        shieldStatusLocked: 'NGライン保護中',
        shieldStatusOpen: '編集ロック解除',
        toggleBtn: 'ロック切替',
      },
      card2: {
        title: '想定外・誘導質問の切り返し術',
        description:
          '4つの誘導パターンをタップして、検証済み事実へ戻す公式ブリッジ文をリアルタイムで確認できます。',
        routedToLabel: '事実01へ誘導',
        traps: [
          {
            id: 'spekulasi',
            label: '憶測誘導',
            bridge: '監査完了前の憶測にはお答えできません。現時点で確認されている事実は:',
          },
          {
            id: 'menyalahkan',
            label: '責任追及',
            bridge: '責任の所在を論じるよりも、ご利用者へのサービス回復を最優先しています:',
          },
          {
            id: 'angka',
            label: '未確定数値',
            bridge: '正確な情報開示のため数値は精査中です。現時点で確実な事実は:',
          },
          {
            id: 'luar-topik',
            label: '話題逸らし',
            bridge: 'その点は本日の発表範囲外となります。本件の要点は次の通りです:',
          },
        ],
      },
      card3: {
        title: 'ポケットモード＆15秒瞬発トレーニング',
        description:
          '屋外取材向けの画面反転と、15秒以内で要点を言い切る実践タイマーをワンタップで統合。',
        contrastDark: '暗色表示',
        contrastLight: '昼光表示',
        drillPreview: '15秒テスト',
        startDrill: '15秒開始',
        resetDrill: 'リセット',
      },
    },
    workflow: {
      kicker: '3ステップ準備フロー',
      title: '対策室からカメラ前まで、迷いのない準備フロー。',
      subtitle: 'スクロールに合わせて光の回路がつながる3段階のスマート準備プロセス。',
      steps: [
        {
          number: '01',
          timing: '20秒',
          title: '3つの事実とNGラインを固定',
          description:
            '最も重要な3文と、絶対に触れてはならない1つの禁止境界線を入力してロックします。',
        },
        {
          number: '02',
          timing: '25秒',
          title: '誘導質問の切り返しを設定',
          description:
            '憶測・責任転嫁・未確定数値への回答ルートを確認し、落ち着いた表現を整えます。',
        },
        {
          number: '03',
          timing: '15秒',
          title: '15秒リハーサルで本番へ',
          description:
            '15秒タイマーで声に出して確認し、5秒ポケット表示でそのまま取材対応へ臨みます。',
        },
      ],
    },
    team: {
      kicker: '第1グループ · Universitas Negeri Jakarta',
      title: 'ジャカルタ国立大学（UNJ）広報・デジタルコミュニケーション専攻の学生が開発。',
      subtitle: '危機管理広報の実践理論、精密なUI設計、徹底した品質検証を結集しました。',
      groupLabel: '第1グループ',
    },
    finale: {
      title: 'カメラの前でも、落ち着いて対応する準備は整いましたか？',
      subtitle: 'インストールやアカウント登録は不要。スマートフォンやPCのブラウザから今すぐ起動できます。',
      primaryCta: 'アプリを試す',
      commandBtn: 'コマンドメニュー (⌘K)',
      footerNote: '© 2025 BriefKilat · 第1グループ UNJ プロジェクト',
    },
    commandMenu: {
      placeholder: 'セクション移動、言語切替、サンプルブリーフのコピー...',
      empty: '一致するコマンドが見つかりません。',
      navigateGroup: 'ページ内移動',
      actionsGroup: 'クイック操作',
      languageGroup: '表示言語（5言語対応）',
      copyWaAction: 'サンプルBRF-01をコピー（WhatsApp形式）',
      copyWaSuccess: 'BRF-01ブリーフをコピーしました',
      openAppAction: 'BriefKilatアプリを起動（Vercel）',
      escLabel: 'ESCで閉じる',
    },
  },

  zh: {
    meta: {
      title: 'BriefKilat — 发言人5秒速览提示卡与陷阱应答工具（UNJ 第1组）',
    },
    nav: {
      overview: '概览',
      simulation: '交互演示',
      features: '核心功能',
      workflow: '工作流',
      team: '团队',
      tryApp: '立即体验应用',
      languageAria: '选择界面语言',
    },
    hero: {
      eyebrow: 'UNJ 第1组',
      tagline: '发言人5秒速览提示卡与记者陷阱应答策略工具',
      headline: '无需死记硬背。5秒掌控媒体采访全局。',
      highlightPhrase: '5秒',
      subheadline:
        '将复杂的公关口径凝练为3项核心事实，锁定不可逾越的禁言红线，并在记者递上话筒前准备好流畅的陷阱转折话术。',
      primaryCta: '立即体验应用',
      secondaryCta: '查看实时演示',
      metaLine: '免登录即用 · 浏览器本地存储 · 移动端优先适配',
      satellites: {
        topLeft: '30秒极速录入',
        middleRight: '1条红线已锁定',
        bottomLeft: '15秒实战演练',
      },
      phoneMockup: {
        headerTag: '5秒速览提示卡',
        issueCode: 'BRF-01',
        statusReady: '已就绪',
        topicTitle: '核心数字服务系统异常回应',
        factsLabel: '3项核心事实',
        facts: [
          '核心业务系统已于今日 08:00 起实现 100% 全面恢复。',
          '所有用户账户数据与资金余额均已加密保护，安全无虞。',
          '技术团队正执行未来 24 小时全天候实时监测。',
        ],
        redLineLabel: '禁言红线 (RED LINE)',
        redLineText: '在内部审计完成前，严禁透露任何具体经济损失估算金额。',
        lockedLabel: '已锁定',
        unlockedLabel: '已解锁',
        copyBrief: '复制简报',
        copiedBrief: '已复制简报',
      },
    },
    marquee: {
      row1: [
        '揣测陷阱 → 拉回今日核实事实',
        '推诿陷阱 → 共情响应 + 解决方案',
        '未核实数字 → 以正式审计结论为准',
        '偏离主题 → 锚定核心公关口径',
      ],
      row2: [
        '0% 死记硬背长稿',
        '上场前5秒一眼扫读',
        '4套通用过渡转折模板',
        '100% 纯前端零延迟响应',
      ],
    },
    comparison: {
      kicker: '突发堵访现实',
      title: '微信群里的长篇大论，在镜头前根本派不上用场。',
      subtitle: '面对走廊里15秒的突发围堵采访，发言人根本没有时间翻阅冗长的聊天记录或12页PDF通稿。',
      beforeTag: '传统准备方式',
      beforeTitle: '冗长聊天信息墙与12页PDF通稿',
      beforeItems: [
        '话筒逼近时，密密麻麻的文字段落根本无法在数秒内抓出重点。',
        '发言人极易落入记者预设的揣测或推诿责任的提问陷阱。',
        '未经核实的估算数字一旦脱口而出，立刻演变为次日危机头条。',
      ],
      afterTag: '使用 BriefKilat',
      afterTitle: '3项事实卡 · 1条红线 · 陷阱应答路由',
      afterItems: [
        '3句80字以内的核心陈述，5秒扫视一眼即可稳稳记住。',
        '标准化中性过渡话术，将尖锐追问自然引导回官方核实事实。',
        '高对比度红线锁警示框牢牢守住底线，彻底杜绝临场口误。',
      ],
    },
    simulation: {
      kicker: '交互式产品演示',
      title: '见证 BriefKilat 如何在高压采访现场发挥作用。',
      subtitle: '从30秒录入到15秒实战演练，支持四阶段自动轮播或点击任意步骤切换体验。',
      play: '自动演示',
      pause: '暂停',
      autoLabel: '自动播放中',
      manualLabel: '已暂停',
      stages: [
        {
          id: 'facts',
          index: '01',
          tabLabel: '30秒极速录入',
          headline: '将危机简报精简为 3 项核心事实与 1 条禁言红线。',
          description: '字数精简仪实时提示篇幅控制，底部的禁言红线保护锁牢牢守住底线。',
          optimalBadge: '最佳精简 < 80字',
          charUnit: '字',
        },
        {
          id: 'pivot',
          index: '02',
          tabLabel: '陷阱来袭',
          headline: '通过动态光路将诱导性追问直接转回事实 01 与 02。',
          description: '当刁钻提问触发警报，应答光束沿着路由弧线直达官方转折句式并点亮安全事实。',
          reporterLabel: '记者陷阱追问',
          trapType: '陷阱类型：揣测与归因',
          reporterPrompt: '“这次系统故障是否源于内部重大疏忽或数据泄露？”',
          bridgeLabel: '官方转折公式',
          bridgeText: '“在官方技术核查结果出炉前我们不作揣测。目前能够明确向公众确认的是：”',
          targetFactsLabel: '安全事实已点亮',
          targetFacts: [
            '核心业务系统已于今日 08:00 起实现 100% 全面恢复。',
            '所有用户账户数据与资金余额均已加密保护，安全无虞。',
          ],
        },
        {
          id: 'pocket',
          index: '03',
          tabLabel: '5秒提示卡',
          headline: '一键切换户外强光高对比模式，室外采访同样清晰。',
          description: '从深邃黑曜石模式秒切高对比白底日光模式，户外阳光下依然一目了然。',
          obsidianLabel: '黑曜石深色',
          daylightLabel: '户外高对比',
          scanNote: '专为开拍前最后 5 秒快速校准要点而设计。',
        },
        {
          id: 'drill',
          index: '04',
          tabLabel: '15秒实战演练',
          headline: '跟随15秒倒计时环与声浪条，练就沉稳金句输出。',
          description: '倒计时训练一口气讲清核心结论，并支持一键复制标准口径分发团队。',
          timerLabel: '剩余时间',
          voiceEqualizerLabel: '语音节奏稳定',
          curveballPrompt: '“请简短回答，今天这次故障具体造成了多少损失？”',
          waLabel: '可直接发送至高管与公关群',
          waCopyBtn: '复制 WhatsApp 简报',
          waCopiedBtn: '已复制简报',
        },
      ],
    },
    bento: {
      kicker: '3大核心亮点',
      title: '专为高压舆论环境下的信息纪律而打造。',
      subtitle: '直接在卡片内体验红线安全锁、4类陷阱路由切换与15秒反应计时器。',
      card1: {
        title: '3项核心事实与1条禁言红线',
        description: '将必须传达的三条官方口径与视觉锁定保护的禁言红线清晰隔离。',
        shieldStatusLocked: '红线已锁定',
        shieldStatusOpen: '编辑已解锁',
        toggleBtn: '切换安全锁',
      },
      card2: {
        title: '突发陷阱问题应答路由',
        description: '点击4种常见记者陷阱标签，实时预览将话题安全转回核实事实的过渡句式。',
        routedToLabel: '已引导至事实 01',
        traps: [
          {
            id: 'spekulasi',
            label: '无端揣测',
            bridge: '在正式审计完成前我们不做任何揣测。目前已核实的事实如下：',
          },
          {
            id: 'menyalahkan',
            label: '诱导追责',
            bridge: '当前首要任务是保障用户体验全面恢复，而非相互推诿责任：',
          },
          {
            id: 'angka',
            label: '敏感数字',
            bridge: '相关数据仍在严谨复核中以确保准确发布。已确认的事实是：',
          },
          {
            id: 'luar-topik',
            label: '偏离主题',
            bridge: '该问题不在今日发布议程范围内。回到本次核心运营进展：',
          },
        ],
      },
      card3: {
        title: '口袋速览模式与15秒实战演练',
        description: '随时反转屏幕色彩应对户外光线，并用15秒实战环形计时器打磨回应节奏。',
        contrastDark: '黑曜石',
        contrastLight: '日光白',
        drillPreview: '15秒演练',
        startDrill: '开始 15s',
        resetDrill: '重置',
      },
    },
    workflow: {
      kicker: '3步高效工作流',
      title: '从危机指挥室到镜头前，一分钟准备就绪。',
      subtitle: '随着页面滚动，三条核心节点依序点亮连接。',
      steps: [
        {
          number: '01',
          timing: '20 秒',
          title: '锁定 3 项事实与 1 条红线',
          description: '提炼最核心的三句话与唯一不可触碰的禁言边界，彻底消除多余信息。',
        },
        {
          number: '02',
          timing: '25 秒',
          title: '匹配陷阱转折话术',
          description: '预演揣测、追责或敏感数字类提问，准备好沉稳有力的中性衔接桥。',
        },
        {
          number: '03',
          timing: '15 秒',
          title: '15秒演练并从容出镜',
          description: '进行一次15秒口播压缩训练，开启5秒速览模式从容应对所有提问。',
        },
      ],
    },
    team: {
      kicker: '第1组 · 雅加达国立大学 (UNJ)',
      title: '由雅加达国立大学（UNJ）公共关系与数字传播专业学生打造。',
      subtitle: '融合危机公关策略研究、精密交互设计与全流程质量控制实践。',
      groupLabel: '第1组',
    },
    finale: {
      title: '准备好在镜头前从容镇定地发声了吗？',
      subtitle: '无需下载安装或注册账号，直接在手机或电脑浏览器中开启 BriefKilat。',
      primaryCta: '立即体验应用',
      commandBtn: '命令面板 (⌘K)',
      footerNote: '© 2025 BriefKilat · 第1组 UNJ 数字公关创新项目',
    },
    commandMenu: {
      placeholder: '搜索页面板块、切换语言或复制示例简报...',
      empty: '未找到匹配的命令。',
      navigateGroup: '页面导航',
      actionsGroup: '快捷操作',
      languageGroup: '界面语言（支持5种语言）',
      copyWaAction: '复制示例 BRF-01 简报（WhatsApp 格式）',
      copyWaSuccess: 'BRF-01 简报已复制到剪贴板',
      openAppAction: '打开 BriefKilat 在线应用 (Vercel)',
      escLabel: '按 ESC 关闭',
    },
  },
};

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (code: LanguageCode) => void;
  t: TranslationSchema;
  isCJK: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'id' || saved === 'en' || saved === 'ru' || saved === 'ja' || saved === 'zh') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'id';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LanguageCode>(getInitialLanguage);

  const setLang = (code: LanguageCode) => {
    setLangState(code);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, code);
    } catch {
      // Ignore storage write errors
    }
  };

  useEffect(() => {
    const htmlLangMap: Record<LanguageCode, string> = {
      id: 'id',
      en: 'en',
      ru: 'ru',
      ja: 'ja',
      zh: 'zh-CN',
    };
    document.documentElement.lang = htmlLangMap[lang];
    document.title = TRANSLATIONS[lang].meta.title;
  }, [lang]);

  const value: LanguageContextValue = {
    lang,
    setLang,
    t: TRANSLATIONS[lang],
    isCJK: lang === 'ja' || lang === 'zh',
  };

  return React.createElement(LanguageContext.Provider, { value }, children);
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

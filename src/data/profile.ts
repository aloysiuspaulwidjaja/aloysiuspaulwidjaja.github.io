export const PROFILE = {
  name: 'Aloysius Paul Widjaja',
  role: 'Mechanical Engineering Undergraduate & Researcher',
  subfield: 'Mechatronics · Control Systems · Precision Instrumentation',
  tagline:
    'I design and build electromechanical systems—from CAD and custom PCBs to embedded control and physical testing.',
  location: 'South Jakarta, Indonesia',
  email: 'aloysiuspaull.w@gmail.com',
  portfolioUrl: 'https://aloysiuspaulwidjaja.github.io',
  githubUrl: 'https://github.com/aloysiuspaulwidjaja',
  linkedinUrl: 'https://www.linkedin.com/in/aloysiuspaulwidjaja',
  cvPath: '/Aloysius_Paul_Widjaja_CV.pdf',
  headshotPath: '/headshot.webp',
  education: {
    institution:
      'Sampoerna University',
    accreditation: 'Dual Degree with University of Arizona, NECHE-Accredited',
    degrees: 'B.S. (UofA) & S.T. in Mechanical Engineering',
    expectedGraduation: 'May 2029',
    gpa: '4.00 / 4.00',
    scholarship:
      'SPARK Presidential Scholarship (100% full-tuition, 4-year dual-degree merit award)',
    coursework: [
      'Statics',
      'Fundamentals of Materials for Engineers',
      'Manufacturing Processes',
      'Machine Shop',
      'Calculus III',
      'MATLAB I',
      'Computer Programming for Engineering',
    ],
  },
  coreFocus:
    'Mechatronics, Closed-Loop Control, Precision Instrumentation, Biomechatronics & Embedded Hardware.',
} as const

export const PUBLICATION = {
  authors: 'Widjaja, A. P., Surya, C. K., Candera, M. I., & Saptaji, K.',
  year: '2026',
  title:
    'A Cost-Effective, IIoT-Enabled Apparatus for Constant True Stress Creep Characterization of Polymers',
  venue:
    'Proceedings of IMEC-APCOMS 2026, Springer Lecture Notes in Mechanical Engineering (Peer-Reviewed, Accepted / In Press)',
  apaCitation:
    'Widjaja, A. P., Surya, C. K., Candera, M. I., & Saptaji, K. (2026). "A Cost-Effective, IIoT-Enabled Apparatus for Constant True Stress Creep Characterization of Polymers." Proceedings of IMEC-APCOMS 2026, Springer Lecture Notes in Mechanical Engineering (Accepted / In Press).',
  bibtex: `@inproceedings{widjaja2026creep,
  author    = {Widjaja, Aloysius Paul and Surya, C. K. and Candera, M. I. and Saptaji, Kushendarsyah},
  title     = {A Cost-Effective, IIoT-Enabled Apparatus for Constant True Stress Creep Characterization of Polymers},
  booktitle = {Proceedings of IMEC-APCOMS 2026},
  series    = {Lecture Notes in Mechanical Engineering},
  publisher = {Springer},
  year      = {2026},
  note      = {Peer-Reviewed, Accepted / In Press}
}`,
} as const

export interface HonorItem {
  title: string
  organization: string
  date: string
}

export const HONORS_AND_IP: HonorItem[] = [
  {
    title: 'Regional Semifinalist',
    organization: 'Global Sustainability Challenge (Stanford University Initiative; HKUST Regional)',
    date: 'Dec 2026',
  },
  {
    title: 'National Finalist (PIMNAS 39)',
    organization: 'Kemendikbudristek, Universitas Diponegoro',
    date: 'Nov 2026',
  },
  {
    title: 'Registered Copyrights (2× Indonesian National IP / DJKI)',
    organization:
      'Ministry of Law and Human Rights — Polymer Creep Testing Apparatus: Software (PID firmware & OpenCV DIC extensometer) and Technical Manual',
    date: 'Oct 2026',
  },
  {
    title: '7th Place National Finalist — Applied Technology & Engineering',
    organization: 'BRINATHON IRIFair 2026, BRIN',
    date: 'Sep 2026',
  },
  {
    title: 'National Research Grant Awardee (PKM-KC)',
    organization: 'SIMBELMAWA / Kemendikbudristek',
    date: 'May 2026',
  },
  {
    title: 'National Finalist',
    organization: 'Ericsson Hackathon',
    date: 'Nov 2025',
  },
  {
    title: '2nd Place (National) & 1st Place (Student Chapter)',
    organization: 'IMechE Speak Out for Engineering',
    date: 'Oct 2025',
  },
]

export interface TechCategory {
  label: string
  items: string
}

export const TECH_STACK: TechCategory[] = [
  {
    label: 'CAD, CAM & Simulation',
    items: 'Siemens NX, Simcenter Nastran (Static & Thermal FEA), Mastercam, LAMMPS, OVITO',
  },
  {
    label: 'Electronics & PCB',
    items: 'KiCad, EasyEDA (2-Layer PCB, DFM), Power-Path / UPS, Low-Noise Signal Conditioning',
  },
  {
    label: 'Embedded & Control',
    items: 'ESP32 (FreeRTOS), Arduino, PID Control, Stepper Actuation, I2C / SPI / UART, MQTT',
  },
  {
    label: 'Programming & Analysis',
    items: 'C / C++, Python (OpenCV, NumPy, Pandas), PyTorch, ONNX Runtime, MATLAB, Git, LaTeX',
  },
  {
    label: 'Manufacturing',
    items:
      'CNC Milling / Lathe, FDM / MSLA 3D Printing, Injection Molding, Silicone Casting, PCB Assembly',
  },
  {
    label: 'Languages',
    items: 'English (Fluent), Indonesian (Native)',
  },
]

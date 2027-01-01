export interface HeroStageItem {
  id: 'hem' | 'creep' | 'levity'
  tabLabel: string
  caption: string
  videoSrc: string
  route: string
  videoFit: 'cover' | 'contain'
}

export const HERO_STAGE_ITEMS: HeroStageItem[] = [
  {
    id: 'hem',
    tabLabel: 'Automated Hot Embossing Machine',
    caption:
      'Desktop microfluidic press using real-time viscoelastic feedback to adapt to polymer softening—replacing fixed manual timers.',
    videoSrc: '/hot-embossing/hem-cycling-loop.mp4',
    route: '/hot-embossing',
    videoFit: 'cover',
  },
  {
    id: 'creep',
    tabLabel: 'IIoT True-Stress Creep Tester',
    caption:
      'Sub-$300 polymer creep tester pairing non-contact optical strain tracking (ASTM E83) with closed-loop force control to hold constant true stress.',
    videoSrc: '/creep-tester/creep-dic-telemetry-demo.mp4',
    route: '/creep-tester',
    videoFit: 'cover',
  },
  {
    id: 'levity',
    tabLabel: 'Levity Arm Support',
    caption:
      'Tabletop robotic arm support that auto-balances arm weight, then lifts silently without motor power.',
    videoSrc: '/levity/levity-kinematics-loop.mp4',
    route: '/levity',
    videoFit: 'contain',
  },
]

export interface FlagshipProject {
  slug: string
  route: string
  title: string
  category: string
  description: string
  featured: boolean
  thumbnail: string
  thumbnailAlt: string
  thumbnailFit: 'contain' | 'cover'
  thumbnailPosition?: string
  thumbnailBg?: string
  hoverVideo?: string
  hoverVideoFit?: 'contain' | 'cover'
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: 'creep-tester',
    route: '/creep-tester',
    title: 'Low-Cost IIoT Constant True-Stress Polymer Creep Tester',
    category: 'Hardware & Closed-Loop Control',
    description:
      'A sub-$300, IIoT-enabled desktop testing rig that tracks specimen thinning optically and adjusts load in real time to maintain constant true stress.',
    featured: true,
    thumbnail: '/creep-tester/creep-rig-hero.webp',
    thumbnailAlt: 'Polymer creep testing frame front three-quarter studio photograph',
    thumbnailFit: 'cover',
    thumbnailPosition: 'object-[50%_38%]',
    thumbnailBg: 'bg-[#E5E7EB]',
    hoverVideo: '/creep-tester/creep-cartridge-loop.mp4',
    hoverVideoFit: 'cover',
  },
  {
    slug: 'hot-embossing',
    route: '/hot-embossing',
    title: 'Automated Hot Embossing Machine for Polymer Microfluidics',
    category: 'Mechatronics & Microfluidics',
    description:
      'A self-contained desktop press for polymer microfluidic chips that uses real-time force and temperature feedback instead of manual timers.',
    featured: true,
    thumbnail: '/hot-embossing/hem-cad-assembly.webp',
    thumbnailAlt: 'Siemens NX isometric CAD assembly of automated hot embossing machine',
    thumbnailFit: 'contain',
    thumbnailBg: 'bg-white',
    hoverVideo: '/hot-embossing/hem-cycling-loop.mp4',
    hoverVideoFit: 'contain',
  },
  {
    slug: 'levity',
    route: '/levity',
    title: 'Levity: Semi-Active Robotic Arm Support',
    category: 'Assistive Robotics & Kinematics',
    description:
      "A tabletop assistive arm support for stroke rehabilitation that auto-tunes to the user's arm weight, then operates silently with zero motor power.",
    featured: false,
    thumbnail: '/levity/levity-hero-iso.webp',
    thumbnailAlt: 'Isometric CAD render of Levity gravity-balancing arm support',
    thumbnailFit: 'contain',
    thumbnailBg: 'bg-white',
    hoverVideo: '/levity/levity-kinematics-loop.mp4',
    hoverVideoFit: 'contain',
  },
  {
    slug: 'flake-metrology',
    route: '/flake-metrology',
    title: 'Flake-Metrology: 2D-Material Optical Metrology',
    category: 'Machine Learning & Optical Metrology',
    description:
      'A machine learning microscope pipeline that detects atomically thin 2D-material flakes, verifies usable device geometry, and maps landmarks for marker-free relocation.',
    featured: false,
    thumbnail: '/flake-metrology/flake-layer3a-geometry.webp',
    thumbnailAlt:
      'Top-6 real monolayer graphene candidates from Layer 3A metrology with inscribed beams and Corbino disks',
    thumbnailFit: 'contain',
    thumbnailBg: 'bg-white',
  },
  {
    slug: 'ev-battery-fea',
    route: '/ev-battery-fea',
    title: 'Hand-Swappable EV Battery Enclosure',
    category: 'Multi-Physics FEA & Materials',
    description:
      'A lightweight aluminum and silica-aerogel battery casing engineered and simulated for crash impact, vibration, and 700 °C thermal runaway containment.',
    featured: false,
    thumbnail: '/ev-battery-fea/battery-cad-cutaway.webp',
    thumbnailAlt: 'EV battery casing exterior and yellow 12 mm silica aerogel section cutaway',
    thumbnailFit: 'contain',
    thumbnailBg: 'bg-white',
  },
  {
    slug: 'imeche-how',
    route: '/imeche-how',
    title: 'IMechE Embedded Systems Workshop',
    category: 'Technical Teaching',
    description:
      'A 2-day hands-on electronics and soldering workshop I founded and taught, guiding 20 engineering students to build working audio synthesizers.',
    featured: false,
    thumbnail: '/imeche-how/imeche-teaching.webp',
    thumbnailAlt: 'Live circuit sketching and hands-on troubleshooting at the lab bench',
    thumbnailFit: 'cover',
    thumbnailPosition: 'object-center',
    thumbnailBg: 'bg-[#F3F4F6]',
  },
]

export interface ArchiveMedia {
  src: string
  alt: string
  caption: string
  orientation?: 'landscape' | 'portrait' | 'square'
}

export interface ArchiveProject {
  id: string
  title: string
  category: string
  role: string
  scope?: string
  timeline: string
  stage: string
  credential?: string
  collaborators?: { name: string; role: string }[]
  shortSummary: string
  fullSummary: string
  coverImage: string
  coverFit: 'contain' | 'cover'
  coverBg?: string
  images: ArchiveMedia[]
}

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: 'fcc-copper-md',
    title: 'FCC Copper MD',
    category: 'Molecular Dynamics',
    role: 'Student Researcher',
    scope: 'Solo Project',
    timeline: 'Oct 2026',
    stage: 'Computational Simulation Study',
    shortSummary:
      'LAMMPS simulation of high-strain-rate yield asymmetry and reversible Bain-path healing in FCC copper.',
    fullSummary:
      'Simulated uniaxial tension and compression (10⁷–10⁹ s⁻¹) in LAMMPS (Mishin EAM potential) and OVITO, quantifying a 2.34× yield asymmetry, an ~11% geometric failure threshold, and reversible compressive Bain-path healing (99% crystalline recovery at 0.1 m/s).',
    coverImage: '/fcc-copper-md/copper-ovito-defects.webp',
    coverFit: 'cover',
    coverBg: 'bg-white',
    images: [
      {
        src: '/fcc-copper-md/copper-ovito-defects.webp',
        alt: '2x3 OVITO defect evolution grid in FCC copper',
        caption:
          'OVITO atomic defect evolution snapshots across progressive tensile and compressive strain states.',
        orientation: 'landscape',
      },
      {
        src: '/fcc-copper-md/copper-stress-strain.webp',
        alt: 'FCC copper tension versus compression true stress-strain curves',
        caption:
          'Tension versus compression true stress–strain curves showing asymmetric yielding at high strain rates.',
        orientation: 'landscape',
      },
      {
        src: '/fcc-copper-md/copper-yield-asymmetry.webp',
        alt: 'Yield stress and asymmetry ratio across strain rates',
        caption:
          'Yield stress and tension/compression asymmetry ratio (up to 2.34×) across simulated strain rates.',
        orientation: 'landscape',
      },
      {
        src: '/fcc-copper-md/copper-phase-evolution.webp',
        alt: 'FCC, BCC, and HCP phase fraction evolution plots',
        caption:
          'FCC, BCC, and HCP phase fraction evolution illustrating reversible compressive Bain-path healing.',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'dynamo',
    title: 'Hand-Cranked Dynamo Flashlight',
    category: 'Electromechanical Prototyping',
    role: 'Electronics & Power Circuit Lead',
    timeline: 'Mar – May 2026',
    stage: 'Functional Hardware Prototype',
    collaborators: [
      { name: 'Catherine Kusuma Surya', role: '3D CAD & Enclosure Printing' },
      { name: 'Peter Sebastian Woe', role: 'CNC Mold, Injection Molding & Silicone Grip' },
    ],
    shortSummary:
      'Battery-free emergency flashlight with resin step-up gears, rectified DC generator, and CNC-mold crank lever.',
    fullSummary:
      'Battery-free emergency flashlight converting manual cranking into regulated LED illumination via a step-up MSLA resin gear train, DC generator, and full-bridge rectified, current-regulated circuit, housed in an FDM casing with an injection-molded polymer crank lever (from a CNC-milled Al 6061 mold) and silicone-cast grip.',
    coverImage: '/supporting/dynamo-cad.webp',
    coverFit: 'contain',
    coverBg: 'bg-white',
    images: [
      {
        src: '/supporting/dynamo-cad.webp',
        alt: 'Siemens NX internal gear-train and electronics cutaway of dynamo flashlight',
        caption:
          'Siemens NX cutaway showing the step-up resin gear train, DC generator, and rectifier electronics packaging.',
        orientation: 'landscape',
      },
      {
        src: '/supporting/dynamo-assembly.webp',
        alt: 'Physical open-casing assembly of hand-cranked dynamo flashlight',
        caption:
          'Open-casing physical assembly with the printed gear train, wiring harness, and crank mechanism.',
        orientation: 'square',
      },
    ],
  },
  {
    id: 'huggies',
    title: 'Project Huggies',
    category: 'Haptic Hardware Pilot',
    role: 'Lead Mechatronics Engineer',
    scope: 'Solo Project',
    timeline: 'Nov 2025 – Jan 2026',
    stage: 'Small-Batch Hardware Pilot (8 Units)',
    shortSummary:
      'Therapeutic plush pilot that detects hugs via a pneumatic chamber to trigger heartbeat vibration, audio, and warming.',
    fullSummary:
      'Designed and produced an 8-unit pilot of a therapeutic plush device for menstrual relief that detects hugs via a sealed pneumatic pressure chamber to trigger heartbeat-mimicking vibration, soothing audio, and PID-regulated warming, powered by a dual-cell Li-ion USB-C system with a hardware charging-isolation interlock.',
    coverImage: '/supporting/huggies-plush-iso.webp',
    coverFit: 'cover',
    coverBg: 'bg-[#F3F4F6]',
    images: [
      {
        src: '/supporting/huggies-enclosure-cad.webp',
        alt: 'Translucent internal electronics housing CAD for Project Huggies',
        caption:
          'Translucent CAD render of the internal electronics enclosure and sealed pneumatic sensing interface.',
        orientation: 'landscape',
      },
      {
        src: '/supporting/huggies-plush-iso.webp',
        alt: 'Finished Project Huggies plush exterior',
        caption: 'Finished exterior of the therapeutic plush from the 8-unit hardware pilot.',
        orientation: 'landscape',
      },
      {
        src: '/supporting/huggies-plush-back.webp',
        alt: 'Powered-on rear electronics and speaker panel on Project Huggies',
        caption:
          'Powered-on rear service panel housing the speaker grille, controls, and USB-C charging port.',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'cryolink',
    title: 'CryoLink',
    category: 'IIoT & Power Electronics',
    role: 'Electronics & IoT Engineer',
    timeline: 'Oct – Nov 2025',
    stage: 'Functional Hardware Prototype',
    credential: 'Ericsson Hackathon National Finalist',
    collaborators: [
      { name: 'Embun Kahuripan', role: 'Embedded Firmware, Electronics & Gateway' },
      { name: 'Axel Darren Suryanto', role: 'Cloud Dashboard & System Software' },
      { name: 'Audrey Valerie', role: 'Pitch Strategy & Business Model' },
      { name: 'Benedict Nareswara', role: 'Visual Assets & Event Collateral' },
    ],
    shortSummary:
      'Cold-chain temperature monitoring node with MQTT telemetry and a seamless Li-ion UPS failover PCB.',
    fullSummary:
      'Industrial refrigerator temperature sensor nodes streaming via MQTT to a central IoT gateway feeding a real-time cloud monitoring and anomaly-alerting dashboard, paired with a custom seamless Li-ion UPS failover circuit.',
    coverImage: '/supporting/cryolink-pcb.webp',
    coverFit: 'contain',
    coverBg: 'bg-white',
    images: [
      {
        src: '/supporting/cryolink-pcb.webp',
        alt: 'CryoLink V1.0 sensor node and Li-ion UPS PCB CAD render',
        caption:
          'CryoLink V1.0 sensor node PCB CAD render integrating telemetry electronics and seamless Li-ion UPS failover.',
        orientation: 'landscape',
      },
      {
        src: '/supporting/cryolink-node.webp',
        alt: 'Physical 3D-printed CryoLink enclosure and temperature probe',
        caption:
          'Assembled 3D-printed sensor enclosure connected to an external industrial temperature probe.',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'linda',
    title: 'LINDA',
    category: 'Wearable Embedded Systems',
    role: 'Embedded Systems & IoT Engineer',
    scope: 'Solo Project',
    timeline: 'Sep – Oct 2025',
    stage: 'Functional Hardware Prototype',
    credential: 'IMechE Speak Out for Engineering: 2nd National, 1st Chapter',
    shortSummary:
      'Wearable IMU elderly fall detector running a 3-stage kinematic check with automated Telegram emergency alerts.',
    fullSummary:
      'Wearable IMU fall detector for elderly care running a 3-stage kinematic algorithm (free-fall, impact spike, post-fall orientation) that dispatches automated Telegram emergency alerts.',
    coverImage: '/supporting/linda-hardware.webp',
    coverFit: 'cover',
    coverBg: 'bg-[#F3F4F6]',
    images: [
      {
        src: '/supporting/linda-hardware.webp',
        alt: 'LINDA hardware with NodeMCU ESP8266, MPU-6050 IMU, DFPlayer, speaker, and battery pack',
        caption:
          'Prototype wearable hardware stack: NodeMCU ESP8266, MPU-6050 IMU, DFPlayer, speaker, and battery pack.',
        orientation: 'landscape',
      },
      {
        src: '/supporting/linda-alert.webp',
        alt: 'Live LINDAbot Telegram fall alert notification on smartphone',
        caption:
          'Automated LINDAbot Telegram emergency alert triggered immediately after a detected fall event.',
        orientation: 'portrait',
      },
    ],
  },
]

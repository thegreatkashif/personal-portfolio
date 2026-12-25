export type ProjectCategory = 'all' | 'cybersecurity' | 'embedded' | 'infrastructure';

export interface FeaturedProject {
  id: string;
  code: string;
  badge: string;
  badgeTone: 'rose' | 'purple' | 'emerald' | 'cyan';
  title: string;
  summary: string;
  tags: string[];
  footerCategory: string;
  linkLabel?: string;
  linkHref?: string;
  linkTone?: 'purple' | 'rose';
  demoHref?: string;
  uptimeLabel?: string;
  category: Exclude<ProjectCategory, 'all'>;
  colSpan: '7' | '5' | '4' | '12';
  hasPulseDot?: boolean;
  isFullBanner?: boolean;
  telemetryRows?: { label: string; value: string; tone: 'emerald' | 'purple' }[];
  details: {
    overview: string;
    architecture: string[];
    impact: string;
    specs: { key: string; value: string }[];
  };
}

export interface CompactBuild {
  id: string;
  index: string;
  title: string;
  description: string;
  stack: string;
  tagLabel: string;
  tagTone: 'purple' | 'cyan' | 'rose' | 'emerald';
  href?: string;
  details: {
    overview: string;
    architecture: string[];
    specs: { key: string; value: string }[];
  };
}

export interface TimelineNode {
  id: string;
  period: string;
  title: string;
  description: string;
  tone: 'purple' | 'rose' | 'cyan' | 'emerald' | 'slate';
}

export const TYPEWRITER_ROLES = [
  'Networking Engineer',
  'Cybersecurity Expert',
  'Embedded Systems Engineer',
  'Founder & CEO, Zykash Pharma',
];

export const NAV_ITEMS = [
  { id: 'about', num: '01.', label: 'About' },
  { id: 'expertise', num: '02.', label: 'Expertise' },
  { id: 'work', num: '03.', label: 'Work' },
  { id: 'builds', num: '04.', label: 'Builds' },
  { id: 'ventures', num: '05.', label: 'Ventures' },
  { id: 'skills', num: '06.', label: 'Skills' },
  { id: 'journey', num: '07.', label: 'Trajectory' },
];

export const ABOUT_FACTS = [
  {
    index: '01 // ACADEMIC & ORIGIN',
    meta: '2023 — 2027',
    metaTone: 'slate' as const,
    indexTone: 'purple' as const,
    title: 'University of Kashmir, B.Tech CSE',
    description:
      'Studying Computer Science and Engineering in Srinagar. Deep-diving into operating system internals, computer networks, and microprocessors.',
  },
  {
    index: '02 // LEADERSHIP',
    meta: 'EXEC',
    metaTone: 'rose' as const,
    indexTone: 'rose' as const,
    title: 'Chairman & CEO at Zykash Pharmaceuticals',
    description:
      'Directing pharmaceutical enterprise operations, supply strategy, and technological modernization.',
  },
  {
    index: '03 // CORE DISCIPLINE',
    meta: 'LAB',
    metaTone: 'slate' as const,
    indexTone: 'cyan' as const,
    title: 'Embedded, Security & Self-Hosted Mesh',
    description:
      'Hands-on Linux and OpenWrt networking, ESP32 experimentation, and self-hosted homelab projects.',
  },
];

export const EXPERTISE_PILLARS = [
  {
    id: 'networking',
    code: 'PILLAR 01',
    title: 'Networking Engineering',
    tone: 'purple' as const,
    description:
      'Networking and defensive monitoring projects with OpenWrt, local network segmentation, and self-hosted Linux services.',
    highlights: [
      'Routing / WireGuard Mesh',
      'OpenWrt Configuration',
      'VLANs & Local Network Segmentation',
    ],
  },
  {
    id: 'cybersecurity',
    code: 'PILLAR 02',
    title: 'Cybersecurity & OSINT',
    tone: 'rose' as const,
    description:
      'Defensive network monitoring tools, packet inspection, public-source research and applied cryptography experiments.',
    highlights: [
      'Traffic Monitoring & Alert Review',
      'Public-source research tools',
      'Steganography & Symmetric Ciphers',
    ],
  },
  {
    id: 'embedded',
    code: 'PILLAR 03',
    title: 'Embedded Systems',
    tone: 'cyan' as const,
    description:
      'Embedded Linux, ESP32 telemetry hardware, and learning about common hardware interfaces.',
    highlights: [
      'Embedded Linux',
      'UART / JTAG Hardware Interfacing',
      'C / MicroPython Experiments',
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'textclinic',
    code: 'PROJ_00 // PYTHON',
    badge: 'PYPI v0.2.0',
    badgeTone: 'emerald',
    title: 'TextClinic',
    summary:
      'Dependency-free Python library and CLI for detecting invisible Unicode characters and cleaning text with opt-in changes that preserve meaningful multilingual joiners and emoji.',
    tags: ['Python', 'Unicode', 'CLI', 'Data Cleaning'],
    footerCategory: 'DEVELOPER TOOLS',
    linkLabel: 'View on GitHub',
    linkHref: 'https://github.com/thegreatkashif/textclinic',
    demoHref: 'https://thegreatkashif.github.io/textclinic/',
    linkTone: 'purple',
    category: 'infrastructure',
    colSpan: '12',
    details: {
      overview:
        'Inspect Unicode in text before modifying it. TextClinic reports invisible characters and supports selective cleanup and streaming scans; the browser playground runs locally.',
      architecture: [
        'Python library and command-line interface with no runtime dependencies',
        'Separate inspection and opt-in cleanup APIs',
        'Offline-capable Unicode playground with multilingual examples',
      ],
      impact: 'Version 0.2.0 published on PyPI with a public browser demo.',
      specs: [
        { key: 'Install', value: 'pip install textclinic' },
        { key: 'Package', value: 'v0.2.0' },
        { key: 'Runtime', value: 'Python 3.10+' },
        { key: 'Focus', value: 'Unicode hygiene' },
      ],
    },
  },
  {
    id: 'aegisnet',
    code: 'PROJ_01 // SEC',
    badge: 'PROTOTYPE',
    badgeTone: 'rose',
    title: 'AEGISNET',
    summary:
      'Defensive network-monitoring command centre prototype for reviewing device inventory and Suricata EVE alerts in a homelab.',
    tags: ['Python', 'FastAPI', 'SQLite', 'Suricata'],
    footerCategory: 'DEFENSIVE CYBERSECURITY',
    category: 'cybersecurity',
    colSpan: '7',
    details: {
      overview:
        'The prototype offers an offline dashboard and a token-protected API for importing and reviewing alerts. Continuous sensor ingestion and physical network deployment are not yet verified.',
      architecture: [
        'Manual Suricata EVE JSON import and duplicate filtering',
        'FastAPI alert import and review endpoints backed by SQLite',
        'Browser-local sample mode, inventory, checklist and alert review',
      ],
      impact: 'Offline dashboard smoke tests passed; live sensor integration remains planned.',
      specs: [
        { key: 'Backend', value: 'Python / FastAPI' },
        { key: 'Storage', value: 'SQLite' },
        { key: 'Input', value: 'Suricata EVE JSON' },
        { key: 'Mode', value: 'Prototype / Manual Import' },
      ],
    },
  },
  {
    id: 'eye-osint',
    code: 'PROJ_02',
    badge: 'RECON TOOL',
    badgeTone: 'purple',
    title: 'EYE OSINT',
    summary: 'Public-source research workspace for reviewing source records, maps, cases and evidence references.',
    tags: ['TypeScript', 'React', 'FastAPI', 'PostgreSQL'],
    footerCategory: 'INTELLIGENCE',
    linkLabel: 'Source',
    linkHref: 'https://github.com/thegreatkashif/eye-osint',
    linkTone: 'purple',
    category: 'cybersecurity',
    colSpan: '5',
    details: {
      overview: 'EYE OSINT combines public catalog search, geospatial visualization, and a case and evidence workspace.',
      architecture: [
        'Next.js and React case workspace with PostgreSQL storage',
        'CesiumJS operations dashboard with public-source feeds and archived examples',
        'FastAPI adapters and SQLite snapshots for temporary feed history',
      ],
      impact: 'Supports source review and export of research briefs with citations.',
      specs: [
        { key: 'Frontend', value: 'Next.js / React / TypeScript' },
        { key: 'Backend', value: 'FastAPI' },
        { key: 'Data', value: 'PostgreSQL / SQLite' },
        { key: 'Focus', value: 'Public-source research' },
      ],
    },
  },
  {
    id: 'homelab-cluster',
    code: 'PROJ_03',
    badge: 'HOMELAB',
    badgeTone: 'emerald',
    title: 'Homelab',
    summary: 'A personal Linux homelab for experimenting with local services, networking, and self-hosted infrastructure.',
    tags: ['Linux', 'Docker', 'WireGuard', 'OpenWrt'],
    footerCategory: 'INFRASTRUCTURE',
    uptimeLabel: 'LAB PROJECT',
    category: 'infrastructure',
    colSpan: '4',
    details: {
      overview: 'A home lab for experimenting with network segmentation, local services and defensive monitoring.',
      architecture: [
        'Debian server and Linux workstation',
        'OpenWrt routing and managed-switch setup',
        'WireGuard and Tailscale experiments',
      ],
      impact: 'A practical environment for testing infrastructure before any broader deployment.',
      specs: [
        { key: 'Host', value: 'Debian / Linux' },
        { key: 'Network', value: 'OpenWrt' },
        { key: 'Mesh VPN', value: 'WireGuard / Tailscale' },
        { key: 'Focus', value: 'Home lab' },
      ],
    },
  },
  {
    id: 'wajeeha-ai',
    code: 'PROJ_04 // INTELLIGENCE',
    badge: 'AI LAB',
    badgeTone: 'purple',
    title: 'Wajeeha AI',
    summary: 'Personal self-hosted AI assistant project with planning, memory, optional local or cloud models, and a CLI.',
    tags: ['Python', 'Ollama', 'SQLite', 'Home Assistant'],
    footerCategory: 'NEURAL ARCHITECTURES',
    linkLabel: 'View on GitHub ↗',
    linkHref: 'https://github.com/thegreatkashif/wajeeha-ai',
    linkTone: 'purple',
    category: 'infrastructure',
    colSpan: '4',
    details: {
      overview: 'Wajeeha AI explores a two-node assistant architecture using a laptop for model inference and a home server for optional home automation.',
      architecture: [
        'LLM router, planner and orchestrator',
        'SQLite long-term memory and optional semantic retrieval',
        'CLI and optional Home Assistant integration',
      ],
      impact: 'An experimental assistant repository; not a deployed biomedical product.',
      specs: [
        { key: 'Runtime', value: 'Python' },
        { key: 'Models', value: 'Ollama / optional cloud' },
        { key: 'Memory', value: 'SQLite' },
        { key: 'Interface', value: 'CLI' },
      ],
    },
  },
  {
    id: 'jioairfiber-openwrt',
    code: 'PROJ_05 // EMBEDDED',
    badge: 'NETWORK LAB',
    badgeTone: 'rose',
    title: 'OpenWrt Router Lab',
    summary: 'Homelab experiments with open networking firmware and router configuration.',
    tags: ['OpenWrt', 'Linux', 'Networking'],
    footerCategory: 'HARDWARE HACKING',
    category: 'embedded',
    colSpan: '4',
    details: {
      overview: 'A learning project exploring local routing, firewall configuration and OpenWrt networking.',
      architecture: [
        'Local router configuration experiments',
        'Network segmentation and service connectivity',
        'Documentation of lab setup and learning',
      ],
      impact: 'Personal study of Linux-based networking; no public repository published here.',
      specs: [
        { key: 'Firmware', value: 'OpenWrt' },
        { key: 'Environment', value: 'Homelab' },
        { key: 'Focus', value: 'Routing and firewall configuration' },
        { key: 'Status', value: 'Learning project' },
      ],
    },
  },
  {
    id: 'jio-stb-armbian',
    code: 'PROJ_06 // EMBEDDED',
    badge: 'LINUX LAB',
    badgeTone: 'cyan',
    title: 'Armbian Edge Lab',
    summary: 'An exploration of Linux on small ARM devices for potential low-power home infrastructure.',
    tags: ['Armbian', 'Linux', 'ARM', 'Homelab'],
    footerCategory: 'FIRMWARE REVERSE',
    category: 'embedded',
    colSpan: '12',
    isFullBanner: true,
    telemetryRows: [
      { label: 'Platform:', value: 'ARM Linux', tone: 'purple' },
      { label: 'Focus:', value: 'Edge computing', tone: 'purple' },
      { label: 'Status:', value: 'Exploration', tone: 'purple' },
    ],
    details: {
      overview: 'An experimental project exploring the possibilities of small ARM Linux systems.',
      architecture: [
        'ARM Linux environment exploration',
        'Potential local service hosting',
        'Hardware and software compatibility research',
      ],
      impact: 'Learning about low-power home infrastructure; results are not independently benchmarked.',
      specs: [
        { key: 'Platform', value: 'ARM' },
        { key: 'OS', value: 'Armbian Linux' },
        { key: 'Focus', value: 'Edge compute' },
        { key: 'Status', value: 'Exploratory' },
      ],
    },
  },
];

export const COMPACT_BUILDS: CompactBuild[] = [
  {
    id: 'pulse',
    index: '01',
    title: 'Pulse',
    description: 'Self-hosted network observability dashboard for live system metrics, local device discovery and host traffic visibility.',
    stack: 'Python / TypeScript / WebSockets',
    tagLabel: 'Open Source',
    tagTone: 'purple',
    href: 'https://github.com/thegreatkashif/Pulse',
    details: {
      overview: 'Pulse visualizes real system and network data and explicitly labels unavailable measurements.',
      architecture: [
        'Python system and network monitoring backend',
        'Browser dashboard with live WebSocket metrics',
        'SQLite storage and configurable retention',
      ],
      specs: [
        { key: 'Backend', value: 'Python 3.13+' },
        { key: 'Frontend', value: 'TypeScript / Vite' },
        { key: 'Storage', value: 'SQLite' },
      ],
    },
  },
  {
    id: 'gps-tracker',
    index: '02',
    title: 'GPS Tracker',
    description: 'An ESP32 and GPS learning project exploring location telemetry.',
    stack: 'ESP32 / GPS',
    tagLabel: 'Hardware Lab',
    tagTone: 'cyan',
    details: {
      overview: 'A small hardware experiment exploring location data from a GPS sensor.',
      architecture: [
        'ESP32 microcontroller and GPS input',
        'Location display and telemetry experiments',
      ],
      specs: [
        { key: 'MCU', value: 'ESP32' },
        { key: 'Sensor', value: 'GPS' },
        { key: 'Status', value: 'Learning project' },
      ],
    },
  },
  {
    id: 'deauthguard',
    index: '03',
    title: 'DeauthGuard',
    description: 'Portable ESP32 detector for wireless deauthentication and disassociation bursts, with a Bluetooth dashboard.',
    stack: 'ESP32 / Arduino / Web Bluetooth',
    tagLabel: 'Cybersecurity',
    tagTone: 'rose',
    href: 'https://github.com/thegreatkashif/deauthguard',
    details: {
      overview: 'Passively detects unusual bursts of wireless management frames for defensive monitoring.',
      architecture: [
        'ESP32 firmware and rate-based detection',
        'GPS tagging and browser dashboard over Bluetooth Low Energy',
      ],
      specs: [
        { key: 'Platform', value: 'ESP32 / Arduino' },
        { key: 'Interface', value: 'Web Bluetooth' },
        { key: 'Focus', value: 'Passive wireless detection' },
      ],
    },
  },
  {
    id: 'stegocrypt',
    index: '04',
    title: 'StegoCrypt',
    description: 'Python tool for image steganography with optional password-based encryption.',
    stack: 'Python / Pillow / NumPy',
    tagLabel: 'Security Lab',
    tagTone: 'purple',
    href: 'https://github.com/thegreatkashif/stegocrypt',
    details: {
      overview: 'A demonstration of image steganography and optional encryption using lossless PNG images.',
      architecture: [
        'Python CLI for file and message encoding and decoding',
        'Optional password-based encryption and image quality comparison',
      ],
      specs: [
        { key: 'Stack', value: 'Python' },
        { key: 'Format', value: 'PNG' },
        { key: 'Focus', value: 'Steganography demonstration' },
      ],
    },
  },
  {
    id: 'netprobe',
    index: '05',
    title: 'NetProbe',
    description: 'Python utility for authorized local-network discovery and service inventory.',
    stack: 'Python / asyncio',
    tagLabel: 'Active Tool',
    tagTone: 'emerald',
    href: 'https://github.com/thegreatkashif/Netprobe',
    details: {
      overview: 'NetProbe inventories hosts and services on networks the operator is authorized to inspect.',
      architecture: [
        'Asynchronous host and service discovery',
        'JSON, CSV and HTML report export',
      ],
      specs: [
        { key: 'Language', value: 'Python 3.11+' },
        { key: 'Concurrency', value: 'asyncio' },
        { key: 'Outputs', value: 'JSON / CSV / HTML' },
      ],
    },
  },
];

export const SKILLS_MATRIX = [
  {
    category: 'EMBEDDED SYSTEMS',
    dotTone: 'purple' as const,
    items: [
      'Microcontroller Firmware (C/C++)',
      'ARM Cortex-M & ESP32 / ESP-IDF',
      'UART, I2C, SPI, JTAG Debugging',
      'U-Boot Bootloader Recovery',
      'OpenWrt / Armbian Board Brings',
    ],
  },
  {
    category: 'SECURITY & NETWORKING',
    dotTone: 'rose' as const,
    items: [
      'Network Packet Analysis (Wireshark)',
      'OSINT Methodology & Footprinting',
      'Wireless 802.11 Auditing',
      'iptables, nftables & Firewalls',
      'Applied Steganography & Crypto',
    ],
  },
  {
    category: 'INFRASTRUCTURE',
    dotTone: 'cyan' as const,
    items: [
      'Self-Hosted Linux Clusters',
      'Proxmox VE Hypervisors',
      'Docker & Container Orchestration',
      'WireGuard & Tailscale Meshes',
      'ZFS Pools & Redundant Storage',
    ],
  },
  {
    category: 'WEB & BACKEND',
    dotTone: 'emerald' as const,
    items: [
      'Python (AsyncIO, FastAPI)',
      'Go Network Daemons',
      'RESTful APIs & WebSocket Buses',
      'PostgreSQL & Redis',
      'Semantic HTML/CSS & Modern JS',
    ],
  },
];

export const TIMELINE_NODES: TimelineNode[] = [
  {
    id: 'btech',
    period: '2023 — 2027 (EXP)',
    title: 'B.Tech in Computer Science & Engineering',
    description:
      'University of Kashmir, Srinagar. Core subjects: Operating Systems, Computer Architecture, Data Structures, Cryptography.',
    tone: 'purple',
  },
  {
    id: 'zykash',
    period: 'EXECUTIVE LEAD',
    title: 'Chairman & CEO at Zykash Pharmaceuticals',
    description:
      'Directing commercial operations, distributor partnerships, medical logistics, and automated enterprise tracking systems.',
    tone: 'rose',
  },
  {
    id: 'aegis-osint',
    period: 'RESEARCH & SYSTEMS',
    title: 'AEGISNET & EYE OSINT Frameworks',
    description:
      'Built intrusion detection architectures and OSINT intelligence correlation tools for autonomous threat evaluation.',
    tone: 'purple',
  },
  {
    id: 'chinar-roots',
    period: 'CO-FOUNDER',
    title: 'Chinar Roots Inception',
    description:
      'Established regional provenance pipeline preserving Kashmiri craft authenticity with modern direct-to-consumer logistics.',
    tone: 'cyan',
  },
  {
    id: 'cpe-exploits',
    period: 'EMBEDDED SYSTEMS',
    title: 'Embedded Linux & Homelab',
    description:
      'Exploring ARM Linux systems, OpenWrt networking, and local infrastructure.',
    tone: 'emerald',
  },
];

export const NOW_ITEMS = [
  {
    title: 'AEGISNET Prototype',
    description: 'Improving alert review and planning live sensor integration for the homelab.',
    dotTone: 'purple' as const,
  },
  {
    title: 'EYE OSINT Platform',
    description: 'Extending graph relationship algorithms for public footprint analysis.',
    dotTone: 'rose' as const,
  },
  {
    title: 'Router & STB Firmware',
    description: 'Exploring OpenWrt networking and small ARM Linux systems.',
    dotTone: 'cyan' as const,
  },
  {
    title: 'Chinar Roots Scale',
    description: 'Packaging Kashmiri artisan transparency workflows and origin tokens.',
    dotTone: 'emerald' as const,
  },
];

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
  href: string;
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
      'Directing pharmaceutical enterprise operations, supply strategy, and technological modernization at age 22.',
  },
  {
    index: '03 // CORE DISCIPLINE',
    meta: 'LAB',
    metaTone: 'slate' as const,
    indexTone: 'cyan' as const,
    title: 'Embedded, Security & Self-Hosted Mesh',
    description:
      'Hands-on flashing of proprietary telco CPEs, porting Linux/OpenWrt to locked ARM hardware, and maintaining private homelab clusters.',
  },
];

export const EXPERTISE_PILLARS = [
  {
    id: 'networking',
    code: 'PILLAR 01',
    title: 'Networking Engineering',
    tone: 'purple' as const,
    description:
      'Enterprise routing topologies, custom OpenWrt firmware integration, VLAN isolation, low-latency traffic steering, and high-availability self-hosted homelabs.',
    highlights: [
      'BGP / OSPF / WireGuard Mesh',
      'OpenWrt Custom Kernel Builds',
      'VLAN Trunking & Zero-Trust LAN',
    ],
  },
  {
    id: 'cybersecurity',
    code: 'PILLAR 02',
    title: 'Cybersecurity & OSINT',
    tone: 'rose' as const,
    description:
      'Offensive & defensive security tooling, network intrusion detection systems (NIDS), packet inspection, steganographic cryptosystems, and automated intelligence correlation.',
    highlights: [
      'eBPF Traffic Anomaly Engines',
      'OSINT Surface Mapping Engines',
      'Steganography & Symmetric Ciphers',
    ],
  },
  {
    id: 'embedded',
    code: 'PILLAR 03',
    title: 'Embedded Systems',
    tone: 'cyan' as const,
    description:
      'Hardware hacking, serial bus extraction (UART/JTAG/SPI), locked bootloader exploitation, Armbian Linux porting on ARM TV boxes, and ESP32 telemetry hardware.',
    highlights: [
      'U-Boot / NAND Flash Memory Dumping',
      'UART / JTAG Hardware Interfacing',
      'Bare-metal C & MicroPython Drivers',
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'aegisnet',
    code: 'PROJ_01 // SEC',
    badge: 'ACTIVE PROTOCOL',
    badgeTone: 'rose',
    hasPulseDot: true,
    title: 'AEGISNET',
    summary:
      'Next-generation automated network intrusion defense matrix and traffic anomaly detection node designed for low-latency network border isolation. Monitors kernel sockets directly via eBPF probes, dropping malicious synchronized floods before socket ingestion.',
    tags: ['C / C++', 'eBPF', 'Packet Inspection', 'Zero-Trust'],
    footerCategory: 'DEFENSIVE CYBERSECURITY',
    linkLabel: 'View on GitHub',
    linkHref: 'https://github.com',
    linkTone: 'purple',
    category: 'cybersecurity',
    colSpan: '7',
    details: {
      overview:
        'AEGISNET attaches directly to XDP (eXpress Data Path) and tc-ingress hooks inside the Linux kernel, inspecting L3/L4 headers at wire speed before sk_buff allocation occurs.',
      architecture: [
        'XDP/eBPF ring-buffer telemetry pipeline exporting anomalous flow tuples to user-space control daemons',
        'Dynamic SYN-flood & malformed packet mitigation dropping hostile frames in < 2 microseconds',
        'Zero-trust WireGuard perimeter enforcement with automated peer quarantine policies',
      ],
      impact: 'Sub-millisecond border isolation tested under high-entropy SYN/UDP saturation bursts.',
      specs: [
        { key: 'Kernel Hook', value: 'XDP_DRV + eBPF Maps' },
        { key: 'Language', value: 'C11 / C++20' },
        { key: 'Target', value: 'Linux 6.x Edge Routers' },
        { key: 'Mode', value: 'Inline Zero-Trust Filter' },
      ],
    },
  },
  {
    id: 'eye-osint',
    code: 'PROJ_02',
    badge: 'RECON TOOL',
    badgeTone: 'purple',
    title: 'EYE OSINT',
    summary:
      'Advanced Open-Source Intelligence gathering framework for digital surface mapping, identity correlation, and footprint reconnaissance across high-entropy datasets.',
    tags: ['Python', 'OSINT', 'API Harvest'],
    footerCategory: 'INTELLIGENCE',
    linkLabel: 'Source',
    linkHref: 'https://github.com',
    linkTone: 'purple',
    category: 'cybersecurity',
    colSpan: '5',
    details: {
      overview:
        'EYE OSINT automates passive attack-surface discovery by correlating DNS records, TLS certificate transparency logs, public repositories, and entity graphs into a unified reconnaissance dossier.',
      architecture: [
        'Asynchronous Python collector pool with rate-limited API adapters and proxy rotation',
        'Entity resolution engine linking handles, emails, ASN blocks, and subdomain topologies',
        'Exportable JSON and graph adjacency outputs for analyst review',
      ],
      impact: 'Reduces manual passive reconnaissance setup from hours to a single reproducible CLI invocation.',
      specs: [
        { key: 'Runtime', value: 'Python 3.12 AsyncIO' },
        { key: 'Modules', value: 'DNS / CT-Logs / Identity Graph' },
        { key: 'Output', value: 'Structured JSON & GraphML' },
        { key: 'Focus', value: 'Passive Surface Mapping' },
      ],
    },
  },
  {
    id: 'homelab-cluster',
    code: 'PROJ_03',
    badge: '24/7 PRODUCTION',
    badgeTone: 'emerald',
    title: 'Homelab Cluster',
    summary:
      'Sovereign high-availability multi-node virtualization cluster hosting encrypted private storage, VPN tunnels, Pi-hole, and automated DNS routing.',
    tags: ['Proxmox VE', 'Docker', 'WireGuard', 'ZFS'],
    footerCategory: 'INFRASTRUCTURE',
    uptimeLabel: '99.98% UPTIME',
    category: 'infrastructure',
    colSpan: '4',
    details: {
      overview:
        'A sovereign self-hosted compute & storage cluster eliminating third-party cloud dependencies for DNS privacy, encrypted backups, CI runners, and internal service meshes.',
      architecture: [
        'Proxmox VE hypervisor nodes backed by mirrored ZFS pools with automated snapshot replication',
        'Segmented VLAN architecture isolating IoT, lab experiments, and core management planes',
        'WireGuard site-to-site mesh with Pi-hole + Unbound recursive DNS validation',
      ],
      impact: 'Sustained 99.98% operational uptime across continuous local power & ISP failover events.',
      specs: [
        { key: 'Hypervisor', value: 'Proxmox VE 8.x' },
        { key: 'Storage', value: 'ZFS Mirror + Automated Snapshots' },
        { key: 'Mesh VPN', value: 'WireGuard Kernel Module' },
        { key: 'DNS', value: 'Pi-hole + Unbound DNSSEC' },
      ],
    },
  },
  {
    id: 'wajeeha-ai',
    code: 'PROJ_04 // INTELLIGENCE',
    badge: 'AI LAB',
    badgeTone: 'purple',
    title: 'Wajeeha AI',
    summary:
      'Specialized machine intelligence copilot engineered for automated biomedical synthesis, localized language comprehension, and contextual knowledge extraction.',
    tags: ['PyTorch', 'FastAPI', 'Transformers', 'Vector Embeddings'],
    footerCategory: 'NEURAL ARCHITECTURES',
    linkLabel: 'View on GitHub ↗',
    linkHref: 'https://github.com',
    linkTone: 'purple',
    category: 'infrastructure',
    colSpan: '4',
    details: {
      overview:
        'Wajeeha AI pairs dense semantic retrieval with domain-tuned transformer inference to synthesize pharmacological literature and regional linguistic queries.',
      architecture: [
        'FastAPI inference gateway orchestrating chunked vector retrieval and citation grounding',
        'PyTorch embedding pipeline tuned for medical nomenclature and regional context',
        'Low-latency streaming endpoint designed for private enterprise deployment',
      ],
      impact: 'Accelerates structured literature synthesis and formulation cross-referencing workflows.',
      specs: [
        { key: 'ML Stack', value: 'PyTorch + Transformers' },
        { key: 'API Layer', value: 'FastAPI + Async Streaming' },
        { key: 'Retrieval', value: 'Hybrid Dense Vector Index' },
        { key: 'Domain', value: 'Biomedical & Contextual NLP' },
      ],
    },
  },
  {
    id: 'jioairfiber-openwrt',
    code: 'PROJ_05 // EMBEDDED',
    badge: 'HARDWARE MOD',
    badgeTone: 'rose',
    title: 'JioAirFiber to OpenWrt',
    summary:
      'Low-level reverse engineering of locked proprietary JioAirFiber 5G CPE hardware, bypassing secure boot constraints to deploy full OpenWrt router firmware with root shell access.',
    tags: ['OpenWrt', 'U-Boot', 'UART / SPI Flash', 'MIPS / ARM'],
    footerCategory: 'HARDWARE HACKING',
    linkLabel: 'Writeup & Code ↗',
    linkHref: 'https://github.com',
    linkTone: 'rose',
    category: 'embedded',
    colSpan: '4',
    details: {
      overview:
        'Hardware-level teardown and firmware liberation of carrier-locked 5G CPE appliances, restoring full Linux networking control, SQM QoS, and WireGuard routing directly on the silicon.',
      architecture: [
        'PCB probing to identify live 3.3V UART headers and SPI NOR/NAND flash pinouts',
        'Full flash image extraction, SquashFS rootfs unpacking, and U-Boot environment recovery',
        'Custom DTS (Device Tree Source) mapping Ethernet PHYs and wireless radios for OpenWrt',
      ],
      impact: 'Unlocked root shell, custom VLAN trunking, and SQM bufferbloat mitigation on carrier hardware.',
      specs: [
        { key: 'Interface', value: 'UART 115200bps + SPI Programmer' },
        { key: 'Bootloader', value: 'Patched U-Boot Env' },
        { key: 'Firmware', value: 'Custom OpenWrt Build' },
        { key: 'Architecture', value: 'ARM / MIPS SoC' },
      ],
    },
  },
  {
    id: 'jio-stb-armbian',
    code: 'PROJ_06 // EMBEDDED',
    badge: 'FIRMWARE REVERSE',
    badgeTone: 'cyan',
    title: 'Jio STB to Armbian Linux',
    summary:
      'Repurposed restricted Amlogic SoC Android TV set-top boxes into headless Armbian Linux mini-servers for edge compute, DNS ad-blocking, and micro-Kubernetes nodes. Bypassed OEM cryptographic locks via masked clock pin-shorting and custom Device Tree Blobs (DTB).',
    tags: ['Armbian Linux', 'Device Tree (DTB)', 'eMMC Flashing', 'Amlogic'],
    footerCategory: 'FIRMWARE REVERSE',
    linkLabel: 'GitHub Repo',
    linkHref: 'https://github.com',
    category: 'embedded',
    colSpan: '12',
    isFullBanner: true,
    telemetryRows: [
      { label: 'Clock Pin Mod:', value: 'PASSED', tone: 'emerald' },
      { label: 'Kernel State:', value: 'Armbian 6.6 LTS', tone: 'emerald' },
      { label: 'Deployment:', value: 'Edge Node', tone: 'purple' },
    ],
    details: {
      overview:
        'Transformed locked-down Amlogic Android TV set-top boxes into silent, low-power Debian/Armbian Linux edge servers capable of running Docker workloads, Pi-hole, and telemetry daemons.',
      architecture: [
        'Triggered Amlogic MaskROM USB burn mode via eMMC CLK pin short-circuit during cold boot',
        'Compiled custom Device Tree Blob (DTB) enabling Gigabit Ethernet, USB host, and thermal sensors',
        'Flashed mainline Linux 6.6 LTS Armbian rootfs directly to internal eMMC storage',
      ],
      impact: 'Reclaimed commodity locked silicon into ~4W headless Linux edge compute nodes.',
      specs: [
        { key: 'SoC Family', value: 'Amlogic ARM64' },
        { key: 'Bypass Vector', value: 'eMMC MaskROM Clock Short' },
        { key: 'Kernel', value: 'Armbian 6.6 LTS Mainline' },
        { key: 'Role', value: 'Headless Edge Compute Node' },
      ],
    },
  },
];

export const COMPACT_BUILDS: CompactBuild[] = [
  {
    id: 'pulse',
    index: '01',
    title: 'Pulse',
    description:
      'Lightweight real-time telemetry daemon and system vital monitor for embedded ARM nodes.',
    stack: 'Rust / WebSockets',
    tagLabel: 'v1.2 // Open Source',
    tagTone: 'purple',
    href: 'https://github.com',
    details: {
      overview:
        'A minimal static-binary telemetry agent built in Rust that streams CPU thermal zones, memory pressure, and interface packet counters over lightweight WebSockets.',
      architecture: [
        'Zero-allocation `/proc` and `/sys/class/thermal` poller with < 4MB RSS memory footprint',
        'Async Tokio WebSocket broadcaster supporting multiple dashboard subscribers',
      ],
      specs: [
        { key: 'Language', value: 'Rust (Tokio)' },
        { key: 'Footprint', value: '< 4 MB RAM' },
        { key: 'Protocol', value: 'WebSocket JSON Frames' },
      ],
    },
  },
  {
    id: 'gps-tracker',
    index: '02',
    title: 'GPS Tracker',
    description:
      'Self-contained cellular + GPS telemetry board built with ESP32 and Quectel LTE modules for cold-chain fleet logging.',
    stack: 'ESP-IDF / C++ / MQTT',
    tagLabel: 'Hardware Schematics',
    tagTone: 'cyan',
    href: 'https://github.com',
    details: {
      overview:
        'Designed for pharmaceutical cold-chain logistics, combining ESP32 sleep scheduling, Quectel LTE-M/NB-IoT uplink, and NMEA GNSS parsing.',
      architecture: [
        'Deep-sleep power state management with motion-triggered wake interrupts',
        'TLS-encrypted MQTT batching with local SPIFFS ring-buffer fallback during cellular dead zones',
      ],
      specs: [
        { key: 'MCU', value: 'ESP32-S3 (ESP-IDF)' },
        { key: 'Modem', value: 'Quectel LTE + GNSS' },
        { key: 'Transport', value: 'MQTTS over TLS 1.3' },
      ],
    },
  },
  {
    id: 'deauthguard',
    index: '03',
    title: 'DeauthGuard',
    description:
      '802.11 management frame monitor detecting deauthentication attacks and Evil Twin rogue access points in real-time.',
    stack: 'MicroPython / Raw Promiscuous',
    tagLabel: 'Cybersecurity',
    tagTone: 'rose',
    href: 'https://github.com',
    details: {
      overview:
        'Continuously hops 2.4GHz channels in promiscuous monitor mode to catch anomalous 802.11 deauthentication/disassociation frame floods and BSSID spoofing.',
      architecture: [
        'Raw IEEE 802.11 management frame parser filtering subtype 0x0C and 0x0A bursts',
        'RSSI variance fingerprinting to flag cloned SSID Evil Twin access points',
      ],
      specs: [
        { key: 'Layer', value: 'IEEE 802.11 MAC' },
        { key: 'Runtime', value: 'MicroPython + Promiscuous Promisc Callback' },
        { key: 'Detection', value: 'Deauth Floods & Evil Twin' },
      ],
    },
  },
  {
    id: 'stegocrypt',
    index: '04',
    title: 'StegoCrypt',
    description:
      'Cryptographic steganography tool embedding AES-256 encrypted payloads inside raw audio and lossless image frequency coefficients.',
    stack: 'Python / NumPy / Cryptography',
    tagLabel: 'Security Lab',
    tagTone: 'purple',
    href: 'https://github.com',
    details: {
      overview:
        'Combines authenticated AES-256-GCM encryption with pseudo-random DCT/LSB coefficient modulation to conceal payloads without statistical histogram distortion.',
      architecture: [
        'Argon2id key derivation feeding deterministic PRNG embedding coordinates',
        'NumPy vectorized frequency-domain embedding for WAV and PNG carriers',
      ],
      specs: [
        { key: 'Cipher', value: 'AES-256-GCM + Argon2id' },
        { key: 'Carriers', value: 'Lossless PNG / PCM WAV' },
        { key: 'Stack', value: 'Python / NumPy' },
      ],
    },
  },
  {
    id: 'netprobe',
    index: '05',
    title: 'NetProbe',
    description:
      'Asynchronous subnet scanner and service banner grabber with automated CVE fingerprint cross-referencing.',
    stack: 'Go / Async Sockets',
    tagLabel: 'Active Tool',
    tagTone: 'emerald',
    href: 'https://github.com',
    details: {
      overview:
        'High-concurrency Go network reconnaissance utility mapping live CIDR hosts, grabbing protocol banners, and matching exposed service versions against local CVE indexes.',
      architecture: [
        'Worker-pool goroutine scheduler with configurable SYN/TCP connect pacing',
        'Protocol probers for SSH, HTTP/TLS, RTSP, and embedded Telnet/UPnP daemons',
      ],
      specs: [
        { key: 'Language', value: 'Go 1.23' },
        { key: 'Concurrency', value: 'Bounded Goroutine Pool' },
        { key: 'Capability', value: 'Banner Grab + CVE Match' },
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
    period: 'HARDWARE EXPLOITS',
    title: 'Jio Telco CPE Exploitation & Sovereign Homelab',
    description:
      'Reverse engineered bootloader protections on locked 5G routers and television set-top boxes, flashing custom Linux and OpenWrt.',
    tone: 'emerald',
  },
];

export const NOW_ITEMS = [
  {
    title: 'AEGISNET Prototype',
    description: 'Fine-tuning kernel-level network anomaly packet dropping rules.',
    dotTone: 'purple' as const,
  },
  {
    title: 'EYE OSINT Platform',
    description: 'Extending graph relationship algorithms for public footprint analysis.',
    dotTone: 'rose' as const,
  },
  {
    title: 'Router & STB Firmware',
    description: 'Compiling bare OpenWrt kernels for proprietary ARM telco modems.',
    dotTone: 'cyan' as const,
  },
  {
    title: 'Chinar Roots Scale',
    description: 'Packaging Kashmiri artisan transparency workflows and origin tokens.',
    dotTone: 'emerald' as const,
  },
];

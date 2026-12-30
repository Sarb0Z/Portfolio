export interface Project {
  id: string
  title: string
  /* Matched by the search palette. */
  blurb: string
  description: string
  /* Shown beside the title in the search palette. */
  label: string
  href: string
  stack: string[]
  year: string
  kind: 'Personal' | 'University'
}

const projectsData: Project[] = [
  {
    id: 'npi',
    title: 'NPI Discovery Service',
    blurb: 'Bulk export from a registry that caps every query, without silent truncation.',
    description:
      'Search and bulk-export US healthcare providers from the public NPPES registry. A partition-aware collector splits by provider type and narrows by postal prefix until each leaf query fits within upstream result limits, reporting incomplete partitions in response metadata instead of truncating silently. Includes Redis caching, WebSocket bulk-job progress across API instances, correlation-ID middleware, and Terraform deploys.',
    label: 'partition-aware',
    href: 'https://github.com/Sarb0Z/npi-discovery-service',
    stack: ['TypeScript', 'NestJS', 'Next.js', 'Redis', 'Terraform'],
    year: '2025',
    kind: 'Personal',
  },
  {
    id: 'warpo',
    title: 'WARPO',
    blurb: 'WhatsApp backup decryption and export for Android and iOS.',
    description:
      'WhatsApp chat exporter supporting Android (crypt12, crypt14, crypt15) and iOS backups. Handles key extraction, database decryption, and exports full conversations to readable HTML and JSON.',
    label: 'crypt12 / 14 / 15',
    href: 'https://github.com/Sarb0Z/WARPO',
    stack: ['Python', 'SQLite'],
    year: '2025',
    kind: 'Personal',
  },
  {
    id: 'balloon',
    title: 'Balloon game in 8086 assembly',
    blurb: 'Direct video memory, a hooked hardware timer, no BIOS calls.',
    description:
      'DOS text-mode animation written in 8086 assembly. Writes directly to the CGA video buffer at segment 0xB800 without BIOS or DOS print calls, hooks the IRQ 0 hardware timer via the interrupt vector table for a live tick counter, and implements custom scroll, clear, and draw routines using a stack-based calling convention.',
    label: '0xB800',
    href: 'https://github.com/Sarb0Z/balloon-game-8086',
    stack: ['8086 assembly', 'DOS'],
    year: '2022',
    kind: 'University',
  },
  {
    id: 'emotion',
    title: 'Real-time facial emotion recognition',
    blurb: 'A CNN trained from scratch on FER2013, running live on camera frames.',
    description:
      'Convolutional neural network trained from scratch on the FER2013 training set (28,709 images across 7 emotion classes) paired with an OpenCV real-time loop: Haar-cascade face detection, 48x48 grayscale crop, per-frame inference, and on-frame labels. Exported to ONNX for on-device inference inside a Unity game as my final-year project.',
    label: '28,709 images',
    href: 'https://github.com/Sarb0Z/EmotionRecognitionModel',
    stack: ['Python', 'PyTorch', 'OpenCV', 'ONNX', 'Unity'],
    year: '2024',
    kind: 'University',
  },
  {
    id: 'music-tools',
    title: 'Music Tools',
    blurb: 'Discord bot streaming a GitHub-backed music library with no local storage.',
    description:
      'Node.js monorepo for a GitHub-backed personal music library: a Discord bot that streams audio on demand from a private repository without local storage, transcoding to 16-bit PCM at 48 kHz via ffmpeg and preloading queued tracks to prevent dropouts, plus CLI tools for uploading, downloading, and listing tracks.',
    label: '48 kHz PCM',
    href: 'https://github.com/Sarb0Z/music-tools',
    stack: ['Node.js', 'ffmpeg', 'Discord API'],
    year: '2025',
    kind: 'Personal',
  },
  {
    id: 'candycrush',
    title: 'Candy Crush clone',
    blurb: 'Match-three game written in C++ and SFML.',
    description:
      'Match-three game built from scratch in C++ and SFML covering shaders, sprite rendering, dynamic vs. static linking, special candy combinations, scoring, and save/load state.',
    label: 'C++ / SFML',
    href: 'https://github.com/Sarb0Z/candycrush',
    stack: ['C++', 'SFML'],
    year: '2021',
    kind: 'University',
  },
]

export default projectsData

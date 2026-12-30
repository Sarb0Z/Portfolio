import type { CoverVariant } from '@/components/Cover'

export interface Project {
  id: string
  title: string
  blurb: string
  description: string
  cover: CoverVariant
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
      'Search and bulk-export US healthcare providers from the public NPPES registry. A partition-aware collector splits by provider type and then narrows by postal prefix until each leaf query fits within upstream result limits, and reports incomplete partitions in response metadata rather than silently truncating. Redis-backed caching, a WebSocket gateway streaming bulk-job progress across API instances, correlation-ID middleware for end-to-end tracing, Terraform-provisioned deploys.',
    cover: 'partition',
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
      'A WhatsApp chat exporter for Android (crypt12, crypt14, crypt15) and iOS backups. Decrypts the database formats, handles key extraction, and writes the conversations out as HTML and JSON. The kind of binary-format work that is hard to fake, which is the point.',
    cover: 'cipher',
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
      'A DOS text-mode animation in 8086 assembly. Writes directly to the CGA video buffer at segment 0xB800 with no BIOS or DOS print calls, hooks the IRQ 0 hardware timer through the interrupt vector table to drive a live tick counter, and implements custom scroll, clear, and draw routines on a stack-based calling convention.',
    cover: 'raster',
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
      'A convolutional neural network trained from scratch on the FER2013 training set (28,709 images across 7 emotion classes) with a real-time inference loop in OpenCV: Haar-cascade face detection, 48x48 grayscale crop, per-frame prediction, and an on-frame label. Exported to ONNX for on-device inference inside a Unity game, the basis of my final-year project on gamified emotional-development intervention.',
    cover: 'faces',
    label: '28,709 images, 7 classes',
    href: 'https://github.com/Sarb0Z/EmotionRecognitionModel',
    stack: ['Python', 'PyTorch', 'OpenCV', 'ONNX', 'Unity'],
    year: '2024',
    kind: 'University',
  },
  {
    id: 'music-tools',
    title: 'Music Tools',
    blurb: 'A Discord bot streaming a GitHub-backed music library with no local storage.',
    description:
      'A Node.js monorepo for a GitHub-backed personal music library: a Discord bot that streams audio on demand from a private repository with no local storage, transcoding to 16-bit PCM at 48 kHz through ffmpeg and preloading the next queued track to avoid dropouts, plus CLI tools for downloading, uploading, and listing tracks.',
    cover: 'wave',
    label: '48 kHz PCM',
    href: 'https://github.com/Sarb0Z/music-tools',
    stack: ['Node.js', 'ffmpeg', 'Discord API'],
    year: '2025',
    kind: 'Personal',
  },
  {
    id: 'candycrush',
    title: 'Candy Crush clone',
    blurb: 'A match-three game from scratch in C++ and SFML.',
    description:
      'A match-three game built from scratch in C++ and SFML. An early deep dive into graphics programming: shaders, sprite rendering, and the difference between dynamic and static linking. Special candy combinations, save and load, and scoring.',
    cover: 'grid',
    label: 'C++ / SFML',
    href: 'https://github.com/Sarb0Z/candycrush',
    stack: ['C++', 'SFML'],
    year: '2021',
    kind: 'University',
  },
]

export default projectsData

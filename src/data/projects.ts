import { ProjectItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-taxnaija',
    bayNumber: 1,
    title: 'TaxNaija',
    subtitle: '2026 Nigerian Tax Reform Calculator & Compliance Platform',
    progress: 0.78,
    accentColor: '#10b981', // Emerald
    hologramType: 'torus',
    description:
      "Specialized tax calculator and compliance platform built for Nigeria's 2026 tax reforms. Helps individuals and businesses instantly estimate tax liability, apply statutory deductions like rent and pension, and understand effective tax rates.",
    metrics: [
      { label: 'Category', value: 'Tax & Finance' },
      { label: 'Target Year', value: '2026 Reforms' },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://taxnaija.onrender.com/',
    githubUrl: 'https://github.com/Kehad',
  },
  {
    id: 'proj-piccon',
    bayNumber: 2,
    title: 'Piccon',
    subtitle: 'Design & Logo Originality Verification Tool',
    progress: 0.80,
    accentColor: '#38bdf8', // Neon Sky
    hologramType: 'cube',
    description:
      'Platform for comparing designs and logos to verify uniqueness against a comprehensive database, using comparison algorithms to help creators avoid copyright issues.',
    metrics: [
      { label: 'Category', value: 'Design Tool' },
      { label: 'Core Feature', value: 'Similarity Check' },
    ],
    techStack: ['React', 'Node.js', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://piccon.onrender.com/',
    githubUrl: 'https://github.com/Kehad',
  },
  {
    id: 'proj-artisanhub',
    bayNumber: 3,
    title: 'ArtisanHub',
    subtitle: 'All-in-One Artisan Business & Portfolio Mobile Platform',
    progress: 0.82,
    accentColor: '#f59e0b', // Amber
    hologramType: 'cylinder',
    description:
      'Comprehensive mobile platform empowering artisans with tools for business management, portfolio showcasing, job connections, and skills training.',
    metrics: [
      { label: 'Category', value: 'Mobile Platform' },
      { label: 'Core Modules', value: '4 Tools' },
    ],
    techStack: ['React Native', 'Expo', 'Node.js', 'Express'],
    liveUrl: '',
    githubUrl: 'https://github.com/Kehad',
  },
  {
    id: 'proj-tictactoe',
    bayNumber: 4,
    title: 'Tic Tac Toe',
    subtitle: 'Real-Time Multiplayer & Local Strategy Game',
    progress: 0.84,
    accentColor: '#a855f7', // Electric Violet
    hologramType: 'torus',
    description:
      'Interactive two-player strategy game supporting both local pass-and-play and real-time online multiplayer modes.',
    metrics: [
      { label: 'Category', value: 'Game' },
      { label: 'Play Modes', value: 'Local & Online' },
    ],
    techStack: ['JavaScript', 'HTML5', 'CSS3', 'WebSockets'],
    liveUrl: 'https://xo-game-a1z0.onrender.com',
    githubUrl: 'https://github.com/Kehad',
  },
  {
    id: 'proj-adbooks',
    bayNumber: 5,
    title: 'Adboöks',
    subtitle: 'Curated Romance Novel E-Commerce Storefront',
    progress: 0.86,
    accentColor: '#ec4899', // Pink
    hologramType: 'cube',
    description:
      'Subsidiary storefront of Adlife dedicated to showcasing and selling top 10 romance novels while seamlessly integrating parent company branding.',
    metrics: [
      { label: 'Category', value: 'E-Commerce' },
      { label: 'Catalog Focus', value: 'Top 10 Picks' },
    ],
    techStack: ['React', 'Tailwind CSS', 'JavaScript'],
    liveUrl: 'https://adbook.onrender.com/',
    githubUrl: 'https://github.com/Kehad',
  },
  {
    id: 'proj-kadee',
    bayNumber: 6,
    title: 'Kadee',
    subtitle: 'Responsive Men & Women Online Fashion Boutique',
    progress: 0.88,
    accentColor: '#f97316', // Orange
    hologramType: 'cylinder',
    description:
      'Online fashion boutique for men and women featuring streamlined authentication, detailed product pages, and a responsive shopping cart experience across devices.',
    metrics: [
      { label: 'Category', value: 'Boutique' },
      { label: 'Experience', value: 'Mobile-First' },
    ],
    techStack: ['React', 'Next.js', 'Tailwind CSS'],
    liveUrl: 'https://kadee.onrender.com/',
    githubUrl: 'https://github.com/Kehad',
  },
  {
    id: 'proj-staticexchnge',
    bayNumber: 7,
    title: 'Static Exchnge',
    subtitle: 'Decentralized Crypto Trading & Rewards Interface',
    progress: 0.90,
    accentColor: '#6366f1', // Indigo
    hologramType: 'torus',
    description:
      'Decentralized cryptocurrency platform interface designed for exploring digital assets, earning opportunities, and community reward contests.',
    metrics: [
      { label: 'Category', value: 'Crypto' },
      { label: 'Features', value: 'Trade & Earn' },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://static-exchnge.onrender.com/',
    githubUrl: 'https://github.com/Kehad',
  },
  {
    id: 'proj-quotegenerator',
    bayNumber: 8,
    title: 'Kehad Quote Generator',
    subtitle: 'Dynamic Daily Wisdom & Motivation App',
    progress: 0.92,
    accentColor: '#14b8a6', // Teal
    hologramType: 'cube',
    description:
      'Dynamic web application delivering an endless stream of curated quotes for daily motivation and reflection, complete with local favorites and quick sharing.',
    metrics: [
      { label: 'Category', value: 'Utility' },
      { label: 'Feed', value: 'Instant Quotes' },
    ],
    techStack: ['React', 'TypeScript', 'CSS3'],
    liveUrl: 'https://kehad-quotes-generator.onrender.com/',
    githubUrl: 'https://github.com/Kehad',
  },
  {
    id: 'proj-calculator',
    bayNumber: 9,
    title: 'Kehad Calculator',
    subtitle: 'Responsive Everyday Online Arithmetic Utility',
    progress: 0.94,
    accentColor: '#06b6d4', // Cyan
    hologramType: 'cylinder',
    description:
      'Clean, versatile online calculator built for fast and reliable arithmetic calculations for students and professionals.',
    metrics: [
      { label: 'Category', value: 'Utility' },
      { label: 'Precision', value: 'Instant Eval' },
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://kehad-calculator.onrender.com/',
    githubUrl: 'https://github.com/Kehad',
  },
];
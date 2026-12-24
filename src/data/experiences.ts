import { ExperienceItem } from '../types/experience';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'stop-1',
    stationNumber: 1,
    stationName: 'Station 01 // Foundations',
    role: 'Mobile Application Developer',
    company: 'QUIDROP',
    location: 'Remote',
    period: 'Jan 2025 — Dec 2025',
    type: 'Full-time',
    progress: 0.52,
    accentColor: '#3b82f6', // Blue-to-indigo gradient in card HTML
    summary:
      'Developed the Quidrop interface, integrated APIs for dynamic data management, and optimized responsiveness and performance across devices.',
    highlights: [
      'Collaborated with backend developers to integrate APIs for dynamic data management.',
      'Developed the Quidrop interface, ensuring a seamless user experience.',
      'Implemented responsive design to ensure optimal performance across all devices.',
      'Worked closely with UI/UX designers to translate designs into functional, user-friendly interfaces.',
      'Optimized website performance, enhancing load times and interactivity.',
      'Ensured cross-browser compatibility for a consistent user experience.',
    ],
    techStack: ['React Native', 'TypeScript', 'Next.js', 'Node.js', 'Tailwind'],
    metrics: [
      { label: 'Core Highlights', value: '6' },
      { label: 'Stack Tools', value: '5' },
    ],
  },
  {
    id: 'stop-2',
    stationNumber: 2,
    stationName: 'Station 02 // Scale Interchange',
    role: 'Junior Frontend Developer (Contract)',
    company: 'LOKATALENT',
    location: 'Remote',
    period: 'Aug 2024 — Jan 2025',
    type: 'Contract',
    progress: 0.62,
    accentColor: '#f97316', // Orange-to-amber gradient in card HTML
    summary:
      'Built dual-role dashboards for users and service providers, integrated third-party APIs, and delivered mobile-responsive interfaces.',
    highlights: [
      'Built the dashboard for both the user and the service provider.',
      'Collaborated with the backend developer to integrate the API.',
      'Worked with UX/UI designers to implement visually appealing and user-friendly interfaces.',
      'Ensured the website was mobile responsive.',
      'Integrated third-party APIs seamlessly into existing systems, expanding feature sets and capabilities.',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
    metrics: [
      { label: 'Dashboards Built', value: '2' },
      { label: 'Stack Tools', value: '4' },
    ],
  },
  {
    id: 'stop-3',
    stationNumber: 3,
    stationName: 'Station 03 // Innovation Terminal',
    role: 'Web Developer Intern',
    company: 'CR8IVITI',
    location: 'Remote',
    period: 'July 2023 — Aug 2024',
    type: 'Internship',
    progress: 0.75,
    accentColor: '#34d399', // Emerald-to-teal gradient in card HTML
    summary:
      'Created custom websites and navigation experiences aligned with brand identity and visual design specifications.',
    highlights: [
      'Created custom websites by harnessing HTML, CSS and JavaScript skills.',
      'Collaborated with web designers to match visual design intent.',
      'Designed web pages to enhance branding and navigation.',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'React'],
    metrics: [
      { label: 'Core Highlights', value: '3' },
      { label: 'Stack Tools', value: '4' },
    ],
  },
];
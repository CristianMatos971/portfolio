export default {
  meta: {
    title: '[YOUR NAME] — Portfolio',
  },
  brand: {
    name: '[YOUR NAME]',
    monogram: 'YN',
    location: '[YOUR CITY, BR]',
    status: 'Available for new projects',
  },
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    contact: 'Contact',
    cta: "Let's talk",
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    adminDev: 'Admin',
  },
  hero: {
    eyebrow: "HELLO, I'M",
    name: '[YOUR NAME]',
    lead: 'Developer focused on building functional, modern, and well-crafted digital experiences.',
    supporting: 'Turning ideas into digital solutions with attention to experience, quality, and detail.',
    primaryCta: 'View projects',
    secondaryCta: 'About me',
  },
  about: {
    eyebrow: '01 / ABOUT',
    heading: 'A bit about me.',
    body: 'I am a developer interested in technology, software engineering, and crafting digital experiences. I enjoy turning ideas into practical solutions, exploring new tools, and continuously raising the quality of what I build.',
    secondaryBody:
      'I value readable code, clear interfaces, and simple decisions that age well — balancing solid engineering with visual care.',
    focusTitle: 'Areas of interest & stack',
    groups: [
      {
        title: 'Interfaces & Web',
        items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Next.js'],
      },
      {
        title: 'Systems & Back-End',
        items: ['Node.js', 'REST API', 'PostgreSQL', 'Git', 'Docker'],
      },
      {
        title: 'Experiments & Games',
        items: ['Godot', 'GDScript', 'WebGL', 'Figma'],
      },
    ],
  },
  projects: {
    eyebrow: '02 / PROJECTS',
    heading: 'Selected projects.',
    supporting: 'A selection of projects, experiments, and solutions I have built.',
    featuredLabel: 'Featured',
    exploreCta: 'Explore project',
    empty: 'No projects available yet.',
    modal: {
      close: 'Close project details',
      client: 'Context',
      technologies: 'Technologies',
      links: 'Links',
      gallery: 'Gallery',
    },
  },
  contact: {
    eyebrow: '03 / CONTACT',
    heading: "Let's build something together?",
    supporting: 'I am open to discussing opportunities, projects, and interesting ideas.',
    channels: [
      {
        id: 'email',
        label: 'Email',
        value: 'your.email@example.com',
        href: 'mailto:your.email@example.com',
        external: false,
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/your-username',
        href: 'https://github.com/your-username',
        external: true,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/your-username',
        href: 'https://linkedin.com/in/your-username',
        external: true,
      },
    ],
  },
  footer: {
    backToTop: 'Back to top',
    rights: 'All rights reserved.',
  },
  title: '[YOUR NAME]',
  description: 'Developer focused on building functional, modern, and well-crafted digital experiences.',
  badge: 'Available for new projects',
  adminLink: 'Manage projects (Dev)',
}

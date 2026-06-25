// ---------------------------------------------------------------------------
// All your editable portfolio content lives here.
// Update these values with your real info — no need to touch any component files.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'MB Akshay Kumar',
  role: 'MERN Stack Developer',
  // Put your photo at client/src/assets/profile.jpg (or .png) and it will show up automatically.
  // If no photo is added, a placeholder initials avatar is shown instead.
  photo: '/src/assets/profile.jpg',
  summary:
    'I build full-stack web applications end to end — MongoDB, Express, React, Node.js — from data models and APIs to interfaces people actually enjoy using. Comfortable owning a feature from a blank repo through to production.',
  email: 'mbakshaykumar@gmail.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://linkedin.com/in/your-username',
  location: 'Kerala,Malappuram',
  stats: [
    { num: '3+', label: 'YEARS BUILDING' },
    { num: '12', label: 'PROJECTS SHIPPED' },
    { num: 'MERN', label: 'CORE STACK' },
  ],
};

export const stack = {
  frontend: ['React', 'Redux Toolkit', 'Next.js', 'Tailwind CSS', 'Bootstrap'],
  backend: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
  database: ['MongoDB', 'Mongoose'],
  devops: ['Docker', 'GitHub Actions', 'AWS', 'Nginx'],
  tooling: ['Git', 'GitHub', 'VS Code', 'Postman', 'Jest', 'Figma'],
};

export const projects = [
  {
    title: 'Hospital Management System',
    period: '2025-2026',
    description:
      'Transforming healthcare management by providing a smart and efficient platform for seamless patient records, appointment scheduling, doctor coordination, and streamlined hospital operations.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Digital Library',
    period: '2025-2026',
    description:
      'Revolutionizing knowledge access through a smart digital library platform that enables seamless book management, easy access to resources, and an enhanced user reading experience.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    demoUrl: '#',
    codeUrl: '#',
  },
];

export const experience = [
  {
    period: '2026 — present',
    role: 'AI/ML Intern',
    company: 'CuranovaAI',
    description:
      'Driving innovation as an AI/ML Intern by developing intelligent systems, transforming data into insights, and creating impactful real-world solutions through artificial intelligence.',
  },
];

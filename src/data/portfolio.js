export const profile = {
  name: 'Chandni',
  logo: '<dev.Chandni/>',
  title: 'Frontend Developer',
  tagline:
    '10+ years crafting modern, scalable, and high-performance web applications with React & Next.js.',
  summary:
    'Frontend Developer with 10+ years of experience in designing and developing responsive, scalable, and high-performance web applications. Proficient in React.js, Next.js, JavaScript, HTML5, CSS3, and Tailwind CSS. Experienced in building reusable UI components, integrating REST APIs, optimizing application performance, and delivering intuitive user experiences.',
  email: 'chandnisingh591@gmail.com',
  linkedin: 'https://www.linkedin.com/feed/',
  resumeUrl: '#',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export const aboutParagraphs = [
  'I am a Frontend Developer with over 10 years of professional experience designing and developing responsive, user-friendly web applications. Throughout my career, I have worked on enterprise applications, dashboards, e-commerce platforms, and customer-facing products.',
  'My expertise lies in building scalable applications using React.js and Next.js while following modern frontend architecture and best practices. I enjoy transforming UI/UX designs into clean, reusable, and maintainable code that delivers excellent user experiences.',
  'I am passionate about performance optimization, responsive design, accessibility, and continuously learning new frontend technologies.',
]

export const aboutHighlights = [
  { label: 'Experience', value: '10+ Years', icon: 'calendar', featured: true },
  { label: 'Specialization', value: 'React & Next.js', icon: 'code' },
  { label: 'Focus', value: 'Performance & UX', icon: 'zap' },
  { label: 'Approach', value: 'Clean Architecture', icon: 'layers' },
]

export const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Styling',
    skills: ['CSS Modules', 'Responsive Design', 'Flexbox', 'Grid', 'Tailwind CSS'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'npm', 'Chrome DevTools'],
  },
  {
    title: 'Other',
    skills: [
      'REST APIs',
      'Responsive Web Design',
      'Performance Optimization',
      'Component-Based Architecture',
    ],
  },
]

export const technicalSkills = [
  { category: 'Frameworks', skills: 'React.js, Next.js' },
  { category: 'Languages', skills: 'JavaScript, HTML5, CSS3' },
  { category: 'Styling', skills: 'Tailwind CSS, CSS3' },
  { category: 'Version Control', skills: 'Git, GitHub' },
  { category: 'Tools', skills: 'VS Code, npm' },
  { category: 'APIs', skills: 'REST API' },
]

export const experience = [
  {
    role: 'Frontend Developer (Technical Lead)',
    company: 'Agiliad Technologies',
    duration: 'Nov 2022 – April 2025',
    technologies: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Jest'],
    responsibilities: [
      'Developed scalable React applications for enterprise clients',
      'Built reusable UI component libraries used across multiple products',
      'Integrated REST APIs and optimized data-fetching patterns',
      'Improved application performance and Core Web Vitals scores',
      'Collaborated closely with designers and backend developers',
    ],
    achievements: [
      'Reduced page load time by 40% through code splitting and lazy loading',
      'Led migration of legacy codebase to Next.js App Router',
      'Mentored junior developers on React best practices',
    ],
  },
  {
    role: 'Frontend Developer (Technical Lead)',
    company: 'Chetu India Pvt. Ltd.',
    duration: 'April 2019 – Nov 2022',
    technologies: ['React.js', 'JavaScript', 'CSS3', 'Redux', 'REST APIs', 'HTML5', 'Tailwind CSS'],
    responsibilities: [
      'Built responsive e-commerce platforms and customer dashboards',
      'Implemented pixel-perfect UI from Figma and Adobe XD designs',
      'Maintained cross-browser compatibility across all deliverables',
      'Worked in agile teams delivering features on tight deadlines',
    ],
    achievements: [
      'Delivered multiple client projects on time with high satisfaction ratings',
      'Introduced component-based architecture reducing dev time by 25%',
      'Grew from frontend developer to technical lead within 2 years, mentoring a team of 5+ developers'
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Brancosoft Pvt. Ltd.',
    duration: 'Nov 2017 – April 2019',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Bootstrap'],
    responsibilities: [
      'Developed responsive landing pages and marketing websites',
      'Converted static designs into interactive web experiences',
      'Assisted in API integration and form validation',
      'Performed QA testing and bug fixes across browsers',
    ],
    achievements: [
      'Contributed to award-winning agency portfolio website',
      'Intract directly with clients to understand requirements and deliver solutions'
    ],
  },
   {
    role: 'Frontend Developer',
    company: 'WNI Technologies Pvt. Ltd.',
    duration: 'March 2016 – Nov 2017',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Bootstrap'],
    responsibilities: [
      'Developed responsive landing pages and marketing websites',
      'Converted static designs into interactive web experiences'
    ],
    achievements: [
      'Contributed to create the web presence of multiple clients',
      'Grew from junior developer to full-time developer within few months',
    ],
  },
]

export const projects = [
  {
    name: 'Chatbot AI Agent',
    description:
      'AI-powered chatbot application providing intelligent responses, conversation flow, and a polished user experience.',
    technologies: ['React.js', 'Tailwind CSS', 'AI Chat', 'Realtime Messaging'],
    features: ['Chat Interface', 'Conversation History', 'Smart Suggestions', 'Responsive Design'],
    demo: 'https://expence-tracker-tj2s.vercel.app/',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    name: 'SaaS Landing Page',
    description:
      'Modern SaaS marketing page with animated sections, pricing features, and conversion-driven UX.',
    technologies: ['Next.js', 'Framer Motion', 'Tailwind CSS'],
    features: ['SSR & SEO', 'Dark Mode', 'Contact Forms', 'Performance Optimized'],
    demo: 'https://chat-flow-saas-landing.vercel.app/',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    name: 'Task Management App',
    description:
      'Collaborative project management tool with drag-and-drop boards, team assignments, and real-time updates.',
    technologies: ['React.js', 'Redux', 'Firebase', 'CSS Modules'],
    features: ['Drag & Drop', 'Real-time Sync', 'Team Collaboration', 'Notifications'],
    demo: null,
    gradient: 'from-emerald-500 to-teal-600',
  },
]

export const services = [
  {
    title: 'Frontend Development',
    description: 'Building fast, accessible, and pixel-perfect user interfaces from design to deployment.',
    icon: 'code',
  },
  {
    title: 'React Development',
    description: 'Scalable component architectures, state management, and modern React patterns.',
    icon: 'react',
  },
  {
    title: 'Next.js Development',
    description: 'SSR, SSG, and full-stack-ready Next.js applications optimized for SEO and speed.',
    icon: 'layers',
  },
  {
    title: 'Responsive Web Design',
    description: 'Flawless experiences across all devices with mobile-first, adaptive layouts.',
    icon: 'smartphone',
  },
  {
    title: 'UI Implementation',
    description: 'Translating Figma and design systems into production-ready, reusable components.',
    icon: 'palette',
  },
  {
    title: 'Performance Optimization',
    description: 'Core Web Vitals tuning, lazy loading, and bundle optimization for blazing speed.',
    icon: 'zap',
  },
]

export const whyHireMe = [
  {
    title: '10+ Years of Frontend Experience',
    desc: 'A decade of shipping production-grade interfaces for startups and enterprises alike.',
    icon: 'award',
    featured: true,
    stat: '10+',
  },
  {
    title: 'Clean & Maintainable Code',
    desc: 'Readable, tested, and scalable architecture your team can grow with.',
    icon: 'code',
  },
  {
    title: 'Responsive Web Design',
    desc: 'Pixel-perfect, mobile-first layouts across every device and breakpoint.',
    icon: 'smartphone',
  },
  {
    title: 'Strong React Ecosystem',
    desc: 'Deep expertise in React, Next.js, and the modern frontend toolchain.',
    icon: 'layers',
  },
  {
    title: 'Performance-Focused Development',
    desc: 'Core Web Vitals tuning, lazy loading, and bundle optimization.',
    icon: 'zap',
  },
  {
    title: 'Cross-Browser Compatibility',
    desc: 'Flawless experiences across Chrome, Safari, Firefox, and Edge.',
    icon: 'globe',
    wide: true,
  },
  {
    title: 'Team Collaboration',
    desc: 'Clear communication with designers, PMs, and backend engineers.',
    icon: 'users',
  },
  {
    title: 'Problem Solving',
    desc: 'Turning complex requirements into elegant, user-friendly solutions.',
    icon: 'lightbulb',
  },
]

export const testimonials = [
  {
    quote:
      'Chandni delivered exceptional work on our dashboard redesign. Her attention to detail and React expertise made the project a huge success.',
    author: 'Sarah Mitchell',
    role: 'Product Manager, Tech Solutions Inc.',
  },
  {
    quote:
      'One of the most reliable frontend developers I have worked with. She consistently ships high-quality code ahead of schedule.',
    author: 'James Carter',
    role: 'Engineering Lead, Digital Agency Co.',
  },
]

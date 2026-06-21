/** @typedef {{ name: string, items: string[] }} SkillCategory */

/** @typedef {{ title: string, summary: string, tech: string[], highlights: string[], github?: string, live?: string }} Project */

/** @typedef {{ title: string, company: string, location: string, date: string, summary: string, highlights: string[], icon: string }} WorkExperience */

/** @typedef {{ degree: string, institution: string, location: string, date: string, score: string, icon: string }} EducationItem */

/** @typedef {{ icon: string, title: string, subtitle: string, date: string, detail: string }} Achievement */

export const personalInfo = {
  name: 'Subrat Senapati',
  roles: ['Full Stack Developer', 'Android Developer'],
  tagline:
    'B.Tech CSE student crafting scalable full-stack web apps and native Android experiences with clean architecture and modern tooling.',
  email: 'subratasenapati392@gmail.com',
  phone: '+91 8926631810',
  phoneHref: 'tel:+918926631810',
  location: 'Bhubaneswar, Odisha, India',
  github: 'https://github.com/Subrat-Senapati',
  linkedin: 'https://linkedin.com/in/subrat-senapati',
  resumePath: '/resume.pdf',
  cgpa: '9.61',
};

/** @type {SkillCategory[]} */
export const skillCategories = [
  {
    name: 'Programming Languages',
    items: [
      'C',
      'C++',
      'Java',
      'Python',
      'JavaScript',
      'TypeScript',
      'Kotlin',
      'SQL',
    ],
  },
  {
    name: 'Frontend Development',
    items: [
      'HTML5',
      'CSS3',
      'React.js',
      'Responsive Design',
    ],
  },
  {
    name: 'Backend Development',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Socket.IO',
    ],
  },
  {
    name: 'Mobile Development',
    items: [
      'Android Development',
      'Jetpack Compose',
      'MVVM',
      'Retrofit',
      'Android Studio',
    ],
  },
  {
    name: 'Databases',
    items: [
      'MongoDB',
      'Firebase Firestore',
      'Firebase Realtime Database',
    ],
  },
  {
    name: 'Tools & Platforms',
    items: [
      'Git',
      'GitHub',
      'Postman',
      'VS Code',
      'MongoDB Compass',
      'Firebase Console',
    ],
  },
  // {
  //   name: 'Core Concepts',
  //   items: [
  //     'Data Structures & Algorithms',
  //     'Object-Oriented Programming',
  //     'DBMS',
  //     'Operating Systems',
  //     'Computer Networks',
  //   ],
  // },
];

export const aboutSummary = [
  `I'm a B.Tech Computer Science student at Silicon University (CGPA: ${personalInfo.cgpa}), specializing in Full Stack Web Development and Native Android Development. I focus on building intuitive user experiences backed by scalable, maintainable code.`,
  'From EV charging platforms with secure payment flows to real-time video chat and e-commerce Android apps, I apply strong fundamentals in data structures, OOP, and REST APIs across the MERN stack and Kotlin with Jetpack Compose.',
  'Recognized as Winner of Reverse Engineering at RISE 2026 and Runner-up in Lead-o-Mania (GDG Developer Summit), I thrive in competitive, problem-solving environments and continuously sharpen my software engineering craft.',
];

/** @type {Project[]} */
export const projects = [
  {
    title: 'UniCharge',
    summary: 'Full-stack EV charging platform with slot booking and Razorpay payments.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay'],
    github: 'https://github.com/Subrat-Senapati/UniCharge',
    live: 'https://unicharge-website.onrender.com/',
    highlights: [
      'User auth, slot reservation & live station availability',
      'Razorpay integration for secure checkout',
      'React UI with Node.js / Express REST APIs',
    ],
  },
  {
    title: 'Clot',
    summary: 'Native Android e-commerce app with Compose UI and Firebase backend.',
    tech: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'Firebase'],
    github: 'https://github.com/Subrat-Senapati/Clot',
    highlights: [
      'Material Design UI built with Jetpack Compose',
      'Retrofit integration with dummyJSON APIs',
      'MVVM architecture with Firebase Realtime Database',
    ],
  },
  {
    title: 'VeeChat',
    summary: 'Real-time peer-to-peer video chat with room-based WebRTC sessions.',
    tech: ['React', 'Node.js', 'Socket.io', 'WebRTC'],
    github: 'https://github.com/Subrat-Senapati/VeeChat',
    live: 'https://veechat.onrender.com/',
    highlights: [
      'WebRTC video streaming with Socket.io signaling',
      'Room-based session architecture in React',
      'Node.js backend for connection & event handling',
    ],
  },
];

/** @type {WorkExperience[]} */
export const workExperience = [
  {
    title: 'Android Development Trainee',
    company: 'Ingenious-Tech',
    location: 'Bhubaneswar, Odisha',
    date: 'Jun 2025 – Jul 2025',
    summary: 'Hands-on Android training with Kotlin, Jetpack Compose, and Firebase.',
    highlights: [
      'Built Compose UI screens and Material Design navigation flows',
      'Integrated Firebase auth and realtime data handling',
      'Applied MVVM architecture and modern state management',
    ],
    icon: '📱',
  },
  {
    title: 'MERN Development Intern',
    company: 'Codebeat Team',
    location: 'Bhubaneswar, Odisha',
    date: 'Jun 2024 – Jul 2024',
    summary: 'Full-stack internship building MERN applications from frontend to API layer.',
    highlights: [
      'Developed React components and Express / MongoDB REST APIs',
      'Implemented auth, database operations & API integrations',
      'Collaborated on modules using Git and clean coding practices',
    ],
    icon: '💻',
  },
];

/** @type {EducationItem[]} */
export const education = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Silicon University',
    location: 'Bhubaneswar, Odisha',
    date: '2023 – Present',
    score: 'CGPA 9.61',
    icon: '🎓',
  },
  {
    degree: 'Higher Secondary (12th)',
    institution: 'Adyant Higher Secondary School',
    location: 'Bhubaneswar, Odisha',
    date: '2021 – 2023',
    score: '87.17%',
    icon: '🏫',
  },
  {
    degree: 'High School (10th)',
    institution: 'Panchayat Raj High School',
    location: 'Cuttack, Odisha',
    date: '2019 – 2021',
    score: '91.33%',
    icon: '🎒',
  },
];

/** @type {Achievement[]} */
export const achievements = [
  {
    icon: '🏆',
    title: 'Winner — Reverse Engineering',
    subtitle: "Silicon Achievers' Club, RISE 2026",
    date: '10th–11th Apr 2026',
    detail:
      'Awarded 1st position for outstanding performance in Reverse Engineering held at Silicon University, Odisha.',
  },
  {
    icon: '🥈',
    title: 'Runner-up — Lead-o-Mania',
    subtitle: 'GDG on Campus, Developer Summit',
    date: '21st–22nd Feb 2025',
    detail:
      'Secured 2nd position among 100+ participants, demonstrating strong problem-solving skills.',
  },
];

export const PROFILE = {
  name: 'Shivang Namdeo',
  initials: 'SN',
  firstName: 'Shivang',
  lastName: 'Namdeo',
  roleLine1: 'Web',
  roleLine2: 'Developer',
  tagline: 'Computer Science Undergraduate · NASA Space Apps Top-10 Finalist',
  location: 'Bhopal, Madhya Pradesh, India',
  phone: '+91 7067941288',
  email: 'shivangnamdeon@gmail.com',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://linkedin.com',
  scenes: {
    hero: '/images/scene-hero.jpg',
    skills: '/images/scene-skills.jpg',
    projects: '/images/scene-projects.jpg',
    contact: '/images/scene-contact.jpg',
    about: '/images/scene-about.jpg',
    intro: '/images/scene-intro.jpg',
  },
  photos: {
    studio: '/images/portrait-studio.jpg',
    blazer: '/images/portrait-blazer.jpg',
  },
};

export const INTRO_LINES = [
  'I am Shivang Namdeo from Bhopal, Madhya Pradesh — I completed my schooling at Lotus English Higher Secondary School and am pursuing my B.Tech in Computer Science & Engineering at LNCT&E (CGPA 7.98).',
  'My core skills span JavaScript, Java, HTML, CSS, Responsive Web Design, REST APIs, SQL, DBMS, OOP, DSA, Git, GitHub, and Prompt Engineering.',
  'Currently, I am focused on crafting fluid, interactive frontend interfaces and full-stack web applications backed by clean APIs and databases.',
  'I have worked on collaborative web projects including AstroVision, SmartChef, and FoodieCart across desktop, tablet, and mobile.',
  'I bring real hackathon experience as a Top-10 Finalist at the NASA Space Apps Challenge (Jabalpur, 2025) and participant at IIIT Delhi’s Foodoscope "Fork It" Challenge.',
];

export const SKILL_CATEGORIES = [
  'All',
  'Languages',
  'Frontend',
  'Databases & CS',
  'Tools & AI',
];

export const SKILLS = [
  {
    name: 'JavaScript',
    short: 'JS',
    category: 'Languages',
    iconKey: 'javascript',
    color: '#F7DF1E',
    detail: 'ES6+, DOM & async REST APIs',
  },
  {
    name: 'Java',
    short: 'Java',
    category: 'Languages',
    iconKey: 'java',
    color: '#F89820',
    detail: 'OOP & Data Structures',
  },
  {
    name: 'HTML5',
    short: 'HTML',
    category: 'Languages',
    iconKey: 'html5',
    color: '#E34F26',
    detail: 'Semantic & accessible markup',
  },
  {
    name: 'CSS3',
    short: 'CSS',
    category: 'Languages',
    iconKey: 'css3',
    color: '#38BDF8',
    detail: 'Fluid layouts & animations',
  },
  {
    name: 'Responsive UI',
    short: 'Responsive',
    category: 'Frontend',
    iconKey: 'responsive',
    color: '#38BDF8',
    detail: 'Desktop, tablet & mobile',
  },
  {
    name: 'REST APIs',
    short: 'REST API',
    category: 'Frontend',
    iconKey: 'restapi',
    color: '#34D399',
    detail: 'Dynamic backend integration',
  },
  {
    name: 'Flex & Grid',
    short: 'Grid',
    category: 'Frontend',
    iconKey: 'grid',
    color: '#A78BFA',
    detail: 'Dashboards, cards & sliders',
  },
  {
    name: 'Cross-Device',
    short: 'Cross-UI',
    category: 'Frontend',
    iconKey: 'devices',
    color: '#FB7185',
    detail: 'Browser & viewport parity',
  },
  {
    name: 'SQL & Schema',
    short: 'SQL',
    category: 'Databases & CS',
    iconKey: 'sql',
    color: '#60A5FA',
    detail: 'Queries, joins & aggregates',
  },
  {
    name: 'DBMS',
    short: 'DBMS',
    category: 'Databases & CS',
    iconKey: 'dbms',
    color: '#2DD4BF',
    detail: 'Relational database design',
  },
  {
    name: 'OOP',
    short: 'OOP',
    category: 'Databases & CS',
    iconKey: 'oop',
    color: '#FBBF24',
    detail: 'Modular object architecture',
  },
  {
    name: 'DSA & OS',
    short: 'DSA / OS',
    category: 'Databases & CS',
    iconKey: 'dsa',
    color: '#C084FC',
    detail: 'Algorithms & core CS',
  },
  {
    name: 'Git',
    short: 'Git',
    category: 'Tools & AI',
    iconKey: 'git',
    color: '#F05032',
    detail: 'Commits & team branching',
  },
  {
    name: 'GitHub',
    short: 'GitHub',
    category: 'Tools & AI',
    iconKey: 'github',
    color: '#E4E4E7',
    detail: 'Collaborative version control',
  },
  {
    name: 'VS Code',
    short: 'VS Code',
    category: 'Tools & AI',
    iconKey: 'vscode',
    color: '#007ACC',
    detail: 'Fast UI & API workflow',
  },
  {
    name: 'Prompt Eng.',
    short: 'Prompts',
    category: 'Tools & AI',
    iconKey: 'prompt',
    color: '#F59E0B',
    detail: 'NASSCOM FutureSkills certified',
  },
  {
    name: 'ChatGPT & Copilot',
    short: 'AI / LLM',
    category: 'Tools & AI',
    iconKey: 'ai',
    color: '#10B981',
    detail: 'AI-accelerated development',
  },
];

export const PROJECTS = [
  {
    id: 'astrovision',
    number: '01',
    year: '2025',
    title: 'AstroVision',
    subtitle: 'NASA Satellite Data Platform for Urban City Planning',
    badge: 'Top-10 Finalist · NASA Space Apps',
    accent: '#38BDF8',
    image: '/images/project-astrovision.svg',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'Landsat & MODIS'],
    role: 'Frontend Developer · Team Project',
    summary:
      'Converts NASA Landsat and MODIS satellite observations into an accessible urban city-planning dashboard surfacing heat islands, low vegetation, and unplanned growth.',
    highlights: [
      'Built a web application converting NASA Landsat and MODIS satellite data into an accessible dashboard for urban city planning, surfacing high-temperature, low-vegetation, and unplanned-development zones.',
      'Developed the responsive frontend (HTML, CSS, JavaScript) including navigation, dashboard layouts, and card-based views; integrated backend REST APIs to dynamically render satellite data across desktop, tablet, and mobile.',
      'Presented as a top-10 finalist solution at NASA Space Apps Challenge, Jabalpur Edition (2025).',
    ],
    metrics: [
      { label: 'Recognition', value: 'Top 10 Finalist' },
      { label: 'Datasets', value: 'Landsat + MODIS' },
      { label: 'Focus', value: 'Urban Climate' },
    ],
  },
  {
    id: 'smartchef',
    number: '02',
    year: '2025',
    title: 'SmartChef',
    subtitle: 'AI-Powered Recipe Recommendation Platform',
    badge: 'IIIT Delhi Foodoscope "Fork It"',
    accent: '#34D399',
    image: '/images/project-smartchef.svg',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'RecipeDB', 'FlavorDB'],
    role: 'Frontend Developer · Team Project',
    summary:
      'Recommends dishes from user-uploaded ingredient photos powered by RecipeDB and FlavorDB datasets, complete with a step-by-step AI cooking assistant.',
    highlights: [
      'Built the responsive frontend for an AI-powered recipe platform that recommends dishes from user-uploaded ingredient photos, using data from the RecipeDB and FlavorDB datasets, with a step-by-step AI cooking assistant.',
      'Implemented recipe browsing, detail pages, sign-up/login, and feedback interface, integrating with backend REST APIs to render AI-generated recommendations.',
      'Built for IIIT Delhi Foodoscope "Fork It" Challenge 2025 (via Unstop).',
    ],
    metrics: [
      { label: 'Datasets', value: 'RecipeDB & FlavorDB' },
      { label: 'Input', value: 'Ingredient Photo' },
      { label: 'Guide', value: 'AI Step Assistant' },
    ],
  },
  {
    id: 'foodiecart',
    number: '03',
    year: '2025',
    title: 'FoodieCart',
    subtitle: 'Responsive E-Commerce Food Ordering Platform',
    badge: 'End-to-End Ordering Flow',
    accent: '#F59E0B',
    image: '/images/project-foodiecart.svg',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Flexbox & Grid', 'Git & GitHub'],
    role: 'Frontend & UI Component Developer',
    summary:
      'Responsive online food-ordering application delivering seamless menu discovery, interactive image galleries, customer review sliders, and live cart management.',
    highlights: [
      'Built a responsive food-ordering web application enabling menu browsing, product detail views, and cart management for an end-to-end online ordering flow.',
      'Developed interactive UI components, including an image gallery and reviews slider, ensuring cross-device responsiveness using CSS Flexbox and Grid.',
      'Collaborated with a team using Git and GitHub for version control and code sharing throughout development.',
    ],
    metrics: [
      { label: 'Flow', value: 'Menu → Cart' },
      { label: 'Layout', value: 'Flexbox & Grid' },
      { label: 'Workflow', value: 'Git / GitHub' },
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech, Computer Science & Engineering',
    institution: 'Lakshmi Narain College of Technology & Excellence (RGPV)',
    period: '2023 – Present',
    score: 'CGPA: 7.98 (till 5th Semester)',
  },
  {
    degree: '12th Standard (MP Board)',
    institution: 'Lotus English Higher Secondary School',
    period: '2022 – 2023',
    score: '89.2%',
  },
  {
    degree: '10th Standard (MP Board)',
    institution: 'Lotus English Higher Secondary School',
    period: '2020 – 2021',
    score: '95%',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Prompt Engineering and ChatGPT',
    issuer: 'NASSCOM FutureSkills Prime (IT-ITeS SSC)',
    date: 'Issued Sep 2026',
  },
  {
    title: 'Java + Data Structures & Algorithms',
    issuer: 'Apna College',
    date: 'Completed',
  },
];

export const HONORS_AND_VOLUNTEERING = [
  {
    title: 'NASA Space Apps Challenge, Jabalpur Edition (2025)',
    type: 'Top-10 Finalist',
    detail:
      'Selected among Top 10 finalist teams; collaborated on a data-driven solution for urban sustainability presenting AstroVision.',
  },
  {
    title: 'Foodoscope "Fork It" Challenge 2025',
    type: 'IIIT Delhi (Unstop)',
    detail:
      'Participated with team project SmartChef, integrating RecipeDB & FlavorDB REST APIs.',
  },
  {
    title: 'Volunteer — RAAHAT: Be The Change Maker',
    type: 'Social Welfare Club · LNCT&E (2025)',
    detail:
      'Supported underprivileged children through education & personality development sessions and organized ration kit, clothing, and daily essential donation drives in Bhopal.',
  },
];

export const VISITOR_ROLES = [
  'Recruiter',
  'Hiring Manager',
  'Founder',
  'Client',
  'Collaborator',
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  society: 'IES' | 'PES' | 'SBJC';
  bio: string;
  initials: string;
  accent: string;
  image: string;
}

export interface MandateEvent {
  id: string;
  title: string;
  date: string;
  society: 'IES' | 'PES' | 'JOINT';
  location: string;
  attendees: string;
  summary: string;
  highlights: string[];
  coverImage: string;
  gallery: string[];
  codeSnippet: string;
}

export interface Achievement {
  id: string;
  title: string;
  year: string;
  award: string;
  description: string;
  accent: string;
}

export interface ArchivePhoto {
  id: string;
  title: string;
  date: string;
  category: string;
  image: string;
  tall?: boolean;
}

export const CHAPTER_INFO = {
  name: "IEEE IES / PES ENET'Com SBJC",
  shortName: "ENET'Com SBJC",
  tagline: 'Powering Industry. Energizing the Future.',
  introTitle: 'Where Industrial Electronics Meets Sustainable Power',
  introBody:
    "The IEEE IES & PES ENET'Com Student Branch Joint Chapter brings together students interested in industrial electronics, power and energy, technology, innovation and professional development.",
  stats: [
    { value: '120+', label: 'Technical activities' },
    { value: '18', label: 'Workshops' },
    { value: '2', label: 'Outreach initiatives' },
    { value: 'R8', label: 'Community events' },
  ],
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'm1',
    name: 'Mohamed Ghazi Dabbech',
    role: 'Chair',
    society: 'SBJC',
    bio: 'Industrial Computing Engineering student at ENET’Com leading the executive board, coordinating chapter initiatives, and connecting AI, intelligent industrial systems, and student innovation.',
    initials: 'MG',
    accent: '#E87722',
    image: '/images/real/officers/ghazi.png',
  },
  {
    id: 'm2',
    name: 'Malek Drira',
    role: 'Vice Chair',
    society: 'SBJC',
    bio: 'Supporting executive board coordination, following up on chapter initiatives, and fostering teamwork and professional growth across IEEE IES & PES ENET’Com SBJC.',
    initials: 'MD',
    accent: '#00994D',
    image: '/images/real/officers/malek.png',
  },
  {
    id: 'm3',
    name: 'Mohamed Idriss Mokdadi',
    role: 'Programs Coordinator',
    society: 'IES',
    bio: 'Planning and coordinating technical activities, bootcamps, and workshops that connect ENET’Com students with emerging industrial and engineering technologies.',
    initials: 'MI',
    accent: '#00629B',
    image: '/images/real/officers/idriss.png',
  },
  {
    id: 'm4',
    name: 'Rahma Rekik',
    role: 'Secretary',
    society: 'PES',
    bio: 'Electronic and Communication Systems Engineering student managing official chapter documentation, meeting coordination, and executive communication.',
    initials: 'RR',
    accent: '#006633',
    image: '/images/real/officers/rahma.png',
  },
  {
    id: 'm5',
    name: 'Ahmed Ammar',
    role: 'Treasurer',
    society: 'IES',
    bio: 'Leading financial organization through budget planning, expense monitoring, and transparent resource management to power sustainable student initiatives.',
    initials: 'AA',
    accent: '#D9772B',
    image: '/images/real/officers/ahmed.png',
  },
  {
    id: 'm6',
    name: 'Eya Elleuch',
    role: 'Webmaster',
    society: 'PES',
    bio: 'Maintaining the chapter’s digital presence and web platform, showcasing activities, achievements, and opportunities to the broader IEEE community.',
    initials: 'EE',
    accent: '#1289CC',
    image: '/images/real/officers/eya.png',
  },
];

export const MANDATE_EVENTS: MandateEvent[] = [
  {
    id: 'e1',
    title: 'Session with a Region 4 Member',
    date: '20 FEB 2026',
    society: 'PES',
    location: 'Online · With IEEE PES ENIG SB',
    attendees: 'Cross-Region Session',
    summary:
      'An online session hosted by IEEE IES PES ENET’Com SBJC and IEEE PES ENIG SB with Mr. Ryan Flaskamp, IEEE PES Scholar, IEEE ISU SB President, and member of IEEE Region 4, sharing insights on power systems, grid planning, and IEEE leadership.',
    highlights: [
      'Hosted jointly with IEEE PES ENIG SB',
      'IEEE PES Scholar & Region 4 perspective',
      'Internships, senior design & grid careers',
    ],
    coverImage: '/images/real/events/pic-a1.jpeg',
    gallery: [
      '/images/real/events/pic-a1.jpeg',
      '/images/real/events/Session enig.jpg',
    ],
    codeSnippet: `<event id="region4-session">\n  <society>IEEE PES</society>\n  <speaker>Ryan Flaskamp (R4)</speaker>\n  <date>20 Feb 2026</date>\n</event>`,
  },
  {
    id: 'e2',
    title: 'Ramadhan Sessions — Session 1',
    date: '26 FEB 2026',
    society: 'IES',
    location: 'Virtual · With IEEE IAS & ENET’Com SB',
    attendees: 'Interactive Talk',
    summary:
      'Machine Learning for Stability Prediction in Industrial Power Networks, led by Ms. Islem Chakroun (Industrial Computer Science Engineer & AI specialist), demonstrating how ML predicts instability and detects anomalies in industrial power systems.',
    highlights: [
      'ML for industrial power network stability',
      'Anomaly detection in complex grids',
      'Jointly hosted with IEEE IAS ENET’Com SBC',
    ],
    coverImage: '/images/real/events/pic-a2.jpeg',
    gallery: [
      '/images/real/events/pic-a2.jpeg',
      '/images/real/events/ramadhan session 1.jpg',
    ],
    codeSnippet: `<event id="ramadhan-1">\n  <topic>ML Power Stability</topic>\n  <speaker>Islem Chakroun</speaker>\n  <date>26 Feb 2026</date>\n</event>`,
  },
  {
    id: 'e3',
    title: 'Ramadhan Sessions — Session 2',
    date: '19 MAR 2026',
    society: 'JOINT',
    location: 'Virtual · With WIE, EMBS & ENET’Com SB',
    attendees: 'Joint Webinar',
    summary:
      'Cybersecurity Trends in the Age of AI, an online talk by Miss Rahma Benslema organized with IEEE WIE ENET’Com SAG, IEEE EMBS ENET’Com SBC, and IEEE ENET’Com SB, covering threat landscapes and AI-era defense.',
    highlights: [
      'Cybersecurity fundamentals & threat models',
      'How AI reshapes modern cyber defense',
      'Multi-unit IEEE ENET’Com collaboration',
    ],
    coverImage: '/images/real/events/pic-a3.jpeg',
    gallery: [
      '/images/real/events/pic-a3.jpeg',
      '/images/real/events/ramadhan session 2.jpg',
    ],
    codeSnippet: `<event id="ramadhan-2">\n  <topic>AI Cybersecurity</topic>\n  <speaker>Rahma Benslema</speaker>\n  <date>19 Mar 2026</date>\n</event>`,
  },
  {
    id: 'e4',
    title: 'Data Science Bootcamp',
    date: '03–05 APR 2026',
    society: 'IES',
    location: 'ENET’Com, Sfax',
    attendees: '3-Day Bootcamp',
    summary:
      'Organized with IEEE IAS ENET’Com SBC, IEEE WIE ENET’Com SAG, and IEEE ENET’Com SB, led by Youssef Salhi and Khalil Zaghla—progressing from analytical foundations to feature engineering, data preprocessing, and baseline ML models.',
    highlights: [
      '3-day hands-on Data Science & ML track',
      'Feature engineering & data preprocessing',
      'Led by Youssef Salhi & Khalil Zaghla',
    ],
    coverImage: '/images/real/events/pic-a4.jpeg',
    gallery: [
      '/images/real/events/pic-a4.jpeg',
      '/images/real/gallery/pic-g4.jpeg',
      '/images/real/events/Data Science Bootcamp collectif photo.jpg',
      '/images/real/events/Data Science bootcamp.jpg',
    ],
    codeSnippet: `<event id="ds-bootcamp">\n  <society>IEEE IES + IAS</society>\n  <duration>3 Days</duration>\n  <date>03–05 Apr 2026</date>\n</event>`,
  },
  {
    id: 'e5',
    title: 'IEEE Education Week',
    date: '13 & 17 APR 2026',
    society: 'JOINT',
    location: 'Online & EL AMENA School, Sfax',
    attendees: 'STEM Outreach',
    summary:
      'Two activities celebrating IEEE Education Week: an online Growth Mindset session led by Ms. Ons Smida on 13 April, followed by a STEM visit to EL AMENA School with Arduino demos using IR, flame, and ultrasonic sensors.',
    highlights: [
      'Growth Mindset session with Ons Smida',
      'Hands-on Arduino sensor demos at EL AMENA',
      'With IEEE RAS ENET’Com & JCI Sakiet Eddaier',
    ],
    coverImage: '/images/real/events/pic-a5.jpeg',
    gallery: [
      '/images/real/events/pic-a5.jpeg',
      '/images/real/events/Education week.jpg',
    ],
    codeSnippet: `<event id="education-week">\n  <type>STEM + Mindset</type>\n  <school>EL AMENA</school>\n  <date>13 & 17 Apr 2026</date>\n</event>`,
  },
  {
    id: 'e6',
    title: 'PES Kids 2026',
    date: '21 APR 2026',
    society: 'PES',
    location: 'Dokhan El Mahatta School',
    attendees: 'Youth Outreach',
    summary:
      'A school outreach visit to Dokhan El Mahatta focused on smart cities and renewable energy, organized with IEEE WIE ENET’Com SAG and IEEE RAS ENET’Com SBC—introducing students to solar, wind, hydropower, and sensors.',
    highlights: [
      'Solar, wind & hydropower demonstrations',
      'Interactive smart-city sensor activities',
      'Inspiring sustainable energy awareness',
    ],
    coverImage: '/images/real/events/pic-a6.jpeg',
    gallery: [
      '/images/real/events/pic-a6.jpeg',
      '/images/real/events/PES Kids.jpg',
    ],
    codeSnippet: `<event id="pes-kids-26">\n  <society>IEEE PES</society>\n  <focus>Renewable Energy</focus>\n  <date>21 Apr 2026</date>\n</event>`,
  },
  {
    id: 'e7',
    title: 'PES Day Celebration',
    date: '22 APR 2026',
    society: 'PES',
    location: 'Maison De Jeune Sakiet Ezzit',
    attendees: 'Half-Day Summit',
    summary:
      'Our PES Day 2026 kick-off featuring three rotating roundtables—Smart Cities 2030 (Boudour Ammar), DevOps in Action (Youssef Kossomtini), and S.M.A.R.T Leaders in the AI Era (Ranim Zouari)—concluding with a blackout survival grid game.',
    highlights: [
      '3 rotating expert roundtables',
      'Blackout survival grid-manager game',
      'PES Day 2026 flagship kick-off',
    ],
    coverImage: '/images/real/events/pic-a7.jpeg',
    gallery: [
      '/images/real/events/pic-a7.jpeg',
      '/images/real/gallery/pic-g7.jpeg',
      '/images/real/events/PES Day Celebration collectif photo.jpg',
      '/images/real/events/PES Day Celebration.jpg',
    ],
    codeSnippet: `<event id="pes-day-26">\n  <society>IEEE PES</society>\n  <roundtables>3 tracks</roundtables>\n  <date>22 Apr 2026</date>\n</event>`,
  },
  {
    id: 'e8',
    title: 'PES Day Webinar',
    date: '24 APR 2026',
    society: 'PES',
    location: 'Online Webinar',
    attendees: 'Community Talk',
    summary:
      'A PES Day webinar titled “Everyday Innovation: From Simple Solutions to Sustainable Impact” led by Mr. Wael R. Abdulmajeed, sharing practical perspectives on creative engineering and sustainable energy impact.',
    highlights: [
      'Led by Mr. Wael R. Abdulmajeed',
      'Practical sustainable engineering mindset',
      'Part of IEEE PES Day 2026 program',
    ],
    coverImage: '/images/real/events/pic-a8.jpeg',
    gallery: [
      '/images/real/events/pic-a8.jpeg',
      '/images/real/events/PES Day Webinar.jpg',
    ],
    codeSnippet: `<event id="pes-webinar">\n  <speaker>Wael R. Abdulmajeed</speaker>\n  <theme>Sustainable Impact</theme>\n  <date>24 Apr 2026</date>\n</event>`,
  },
  {
    id: 'e9',
    title: 'Blood Donation Campaign',
    date: '28 APR 2026',
    society: 'JOINT',
    location: 'ENET’Com Campus, Sfax',
    attendees: 'All SB Units',
    summary:
      'A campus-wide humanitarian initiative uniting all IEEE ENET’Com Student Branch units to promote solidarity, teamwork, and social responsibility with strong student and volunteer participation.',
    highlights: [
      'All IEEE ENET’Com SB units united',
      'High campus donor turnout',
      'Community solidarity & logistics',
    ],
    coverImage: '/images/real/events/pic-a9.jpeg',
    gallery: [
      '/images/real/events/pic-a9.jpeg',
      '/images/real/events/Blood donation.jpg',
    ],
    codeSnippet: `<event id="blood-donation">\n  <type>Social Impact</type>\n  <units>All ENETCom SB</units>\n  <date>28 Apr 2026</date>\n</event>`,
  },
  {
    id: 'e10',
    title: 'IoT Bootcamp',
    date: '2026 MANDATE',
    society: 'IES',
    location: 'ENET’Com, Sfax',
    attendees: 'Technical Bootcamp',
    summary:
      'A hands-on technical bootcamp immersing participants in connected embedded hardware, sensor acquisition, and industrial IoT prototyping.',
    highlights: [
      'Connected embedded systems & sensors',
      'Hands-on hardware prototyping',
      'Industrial IoT architecture',
    ],
    coverImage: '/images/real/events/pic-a10.jpeg',
    gallery: [
      '/images/real/events/pic-a10.jpeg',
      '/images/real/gallery/pic-g10.jpeg',
      '/images/real/events/IoT Bootcamp.jpg',
      '/images/real/events/IOT Bootcamp announcement.jpg',
    ],
    codeSnippet: `<event id="iot-bootcamp">\n  <society>IEEE IES</society>\n  <focus>Embedded & IoT</focus>\n  <location>ENET'Com</location>\n</event>`,
  },
];

export const UPCOMING_EVENT = {
  title: 'ElectroSpark 2.0 & PowerWise AI',
  date: 'OCT – DEC 2026',
  location: 'ENET’Com Technopole, Sfax',
  description:
    'Following ElectroSpark 2.0 and IES Day 2026, our next flagship innovation challenge PowerWise AI brings together smart energy optimization, industrial automation, and applied AI.',
  tags: ['ElectroSpark 2.0', 'IES Day 2026', 'PowerWise AI'],
};

export const ACHIEVEMENTS_COVER_IMAGE = '/images/pespes.png';

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    title: 'HPSBC 2025 Award',
    year: '2025',
    award: 'IEEE PES',
    description:
      'The chapter received the HPSBC Award, recognizing its dedication, creativity, and continuous efforts to deliver impactful clean-energy initiatives.',
    accent: '#D4AF37',
  },
  {
    id: 'a2',
    title: 'IES Hubs & Nodes Winners',
    year: '2025',
    award: 'IEEE IES Tunisia Section',
    description:
      'Won the IES Hubs and Nodes local competition and qualified to represent the IEEE IES Tunisia Section Chapter at the Africa-level competition.',
    accent: '#00994D',
  },
  {
    id: 'a3',
    title: 'IES Day Best Video Contest',
    year: '2025',
    award: 'IEEE IES Global',
    description:
      'Recognized as a winner of the IES Day 2025 Best Video Contest, reflecting the chapter’s creativity and effective technical communication.',
    accent: '#E87722',
  },
  {
    id: 'a4',
    title: '2026 Flagship Momentum',
    year: '2026',
    award: 'ENET’Com SBJC',
    description:
      'Delivering 10+ major workshops, bootcamps, and outreach programs across Sfax leading into ElectroSpark 2.0, IES Day 2026, and PowerWise AI.',
    accent: '#1289CC',
  },
];

const REAL_ARCHIVE_ITEMS: Array<Omit<ArchivePhoto, 'id'>> = [
  { title: 'PES Day Celebration', date: '22 Apr 2026', category: 'PES', image: '/images/real/events/PES Day Celebration collectif photo.jpg', tall: true },
  { title: 'Data Science Bootcamp', date: '03–05 Apr 2026', category: 'IES', image: '/images/real/events/Data Science Bootcamp collectif photo.jpg' },
  { title: 'IES Hubs & Nodes Winners', date: '2025', category: 'IES', image: '/images/real/events/IES Hubs and Nodes.jpg' },
  { title: 'IEEE Education Week', date: '17 Apr 2026', category: 'JOINT', image: '/images/real/events/Education week.jpg' },
  { title: 'PES Kids Outreach', date: '21 Apr 2026', category: 'PES', image: '/images/real/events/PES Kids.jpg', tall: true },
  { title: 'Blood Donation Campaign', date: '28 Apr 2026', category: 'JOINT', image: '/images/real/events/Blood donation.jpg' },
  { title: 'IoT Bootcamp Lab', date: '2026', category: 'IES', image: '/images/real/events/IoT Bootcamp.jpg' },
  { title: 'HPSBC 2025 Award', date: '2025', category: 'PES', image: '/images/real/gallery/pic-w1.jpeg' },
  { title: 'IES Hubs & Nodes', date: '2025', category: 'IES', image: '/images/real/gallery/pic-w2.jpeg' },
  { title: 'IES Day Video Award', date: '2025', category: 'IES', image: '/images/real/gallery/pic-w3.jpeg' },
  { title: 'Data Science Workshop', date: 'Apr 2026', category: 'IES', image: '/images/real/gallery/pic-g4.jpeg' },
  { title: 'PES Day Roundtables', date: '22 Apr 2026', category: 'PES', image: '/images/real/gallery/pic-g7.jpeg' },
  { title: 'IoT Hardware Session', date: '2026', category: 'IES', image: '/images/real/gallery/pic-g10.jpeg', tall: true },
  { title: 'Ramadhan Session 1', date: '26 Feb 2026', category: 'IES', image: '/images/real/events/ramadhan session 1.jpg' },
  { title: 'Ramadhan Session 2', date: '19 Mar 2026', category: 'JOINT', image: '/images/real/events/ramadhan session 2.jpg' },
  { title: 'Region 4 & ENIG Session', date: '20 Feb 2026', category: 'PES', image: '/images/real/events/Session enig.jpg' },
  { title: 'PES Day Keynote', date: '22 Apr 2026', category: 'PES', image: '/images/real/events/PES Day Celebration.jpg' },
  { title: 'PES Day Webinar', date: '24 Apr 2026', category: 'PES', image: '/images/real/events/PES Day Webinar.jpg' },
  { title: 'Data Science Cohort', date: 'Apr 2026', category: 'IES', image: '/images/real/events/Data Science bootcamp.jpg' },
  { title: 'Chapter Recognition', date: '2025', category: 'PES', image: '/images/real/gallery/hbcp10.jpg' },
  { title: 'IoT Bootcamp Launch', date: '2026', category: 'IES', image: '/images/real/events/IOT Bootcamp announcement.jpg' },
];

export const ARCHIVE_PHOTOS: ArchivePhoto[] = REAL_ARCHIVE_ITEMS.map((item, i) => ({
  id: `arch-${i + 1}`,
  ...item,
}));

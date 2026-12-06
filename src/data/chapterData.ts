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
  image?: string;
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
    image: '/images/real/officers/ghazi.webp',
  },
  {
    id: 'm2',
    name: 'Malek Drira',
    role: 'Vice Chair',
    society: 'SBJC',
    bio: 'Supporting executive board coordination, following up on chapter initiatives, and fostering teamwork and professional growth across IEEE IES & PES ENET’Com SBJC.',
    initials: 'MD',
    accent: '#00994D',
    image: '/images/real/officers/malek.webp',
  },
  {
    id: 'm3',
    name: 'Mohamed Idriss Mokdadi',
    role: 'Programs Coordinator',
    society: 'IES',
    bio: 'Planning and coordinating technical activities, bootcamps, and workshops that connect ENET’Com students with emerging industrial and engineering technologies.',
    initials: 'MI',
    accent: '#00629B',
    image: '/images/real/officers/idriss.webp',
  },
  {
    id: 'm4',
    name: 'Rahma Rekik',
    role: 'Secretary',
    society: 'PES',
    bio: 'Electronic and Communication Systems Engineering student managing official chapter documentation, meeting coordination, and executive communication.',
    initials: 'RR',
    accent: '#006633',
    image: '/images/real/officers/rahma.webp',
  },
  {
    id: 'm5',
    name: 'Ahmed Ammar',
    role: 'Treasurer',
    society: 'IES',
    bio: 'Leading financial organization through budget planning, expense monitoring, and transparent resource management to power sustainable student initiatives.',
    initials: 'AA',
    accent: '#D9772B',
    image: '/images/real/officers/ahmed.webp',
  },
  {
    id: 'm6',
    name: 'Eya Elleuch',
    role: 'Webmaster',
    society: 'PES',
    bio: 'Maintaining the chapter’s digital presence and web platform, showcasing activities, achievements, and opportunities to the broader IEEE community.',
    initials: 'EE',
    accent: '#1289CC',
    image: '/images/real/officers/eya.webp',
  },
];

export const MANDATE_EVENTS: MandateEvent[] = [
  {
    id: 'e-15',
    title: 'Smart Grids and Sustainable Energy Conference',
    date: '05 FEB 2025',
    society: 'PES',
    location: 'ENET’Com · With IAS, RAS & ENET’Com SB',
    attendees: 'Conference',
    summary:
      'A conference on the role of smart grids in sustainable energy, hosted with IEEE IAS ENET’Com SBC, IEEE RAS ENET’Com SBC and IEEE ENET’Com SB. Mr. Ahmad Mohamed Ali Harb shared insights on improving efficiency, integrating renewables and ensuring reliable power.',
    highlights: [
      'Keynote by Mr. Ahmad Mohamed Ali Harb',
      'Smart grids, renewables & reliable power',
      'With IEEE IAS, RAS & ENET’Com SB',
    ],
    coverImage: '/images/real/events/smart-grids-conference.webp',
    gallery: ['/images/real/events/smart-grids-conference.webp'],
    codeSnippet: `<event id="smart-grids-conference">\n  <society>IEEE PES</society>\n  <speaker>Ahmad Mohamed Ali Harb</speaker>\n  <date>05 Feb 2025</date>\n</event>`,
  },
  {
    id: 'e-14',
    title: 'AI Bootcamp',
    date: '15–23 FEB 2025',
    society: 'IES',
    location: 'ENET’Com · With IEEE IAS ENET’Com SBC',
    attendees: '5-Session Bootcamp',
    summary:
      'A five-session AI bootcamp organized with IEEE IAS ENET’Com SBC. It introduced participants to AI fundamentals, deep learning and advanced topics, combining theory with hands-on coding.',
    highlights: [
      'Organized with IEEE IAS ENET’Com SBC',
      '5 sessions: AI fundamentals to deep learning',
      'Theory combined with hands-on coding',
    ],
    coverImage: '/images/real/events/ai-bootcamp.webp',
    gallery: ['/images/real/events/ai-bootcamp.webp'],
    codeSnippet: `<event id="ai-bootcamp">\n  <society>IEEE IES & IAS</society>\n  <format>5-Session Bootcamp</format>\n  <date>15–23 Feb 2025</date>\n</event>`,
  },
  {
    id: 'e-13',
    title: 'TechTrek Days',
    date: '06 & 09 APR 2025',
    society: 'JOINT',
    location: 'Sfax · With IEEE ENET’Com SB & JCI Sakiet Edair',
    attendees: 'STEM Outreach',
    summary:
      'TechTrek, a two-day STEM outreach event for scouts and children held during IEEE Education Week. It was organized by IEEE ENET’Com SB with its chapters and affinity group and JCI Sakiet Edair, with interactive workshops in AI, robotics and energy-related technologies that introduced smart energy concepts, automation and sustainable power solutions.',
    highlights: [
      'IEEE Education Week 2-day STEM outreach',
      'AI, robotics & smart energy workshops',
      'With IEEE ENET’Com SB & JCI Sakiet Edair',
    ],
    coverImage: '/images/real/events/techtrek-days.webp',
    gallery: ['/images/real/events/techtrek-days.webp'],
    codeSnippet: `<event id="techtrek-days">\n  <society>IEEE JOINT</society>\n  <occasion>IEEE Education Week</occasion>\n  <date>06 & 09 Apr 2025</date>\n</event>`,
  },
  {
    id: 'e-12',
    title: 'PES Day School Visit',
    date: '23 APR 2025',
    society: 'PES',
    location: 'Sfax · With IEEE WIE ENET’Com SAG',
    attendees: 'School Outreach',
    summary:
      'An interactive school visit organized with IEEE WIE ENET’Com SAG. Hands-on activities and demonstrations raised pupils’ awareness of renewable energy and sparked their interest in STEM.',
    highlights: [
      'Organized with IEEE WIE ENET’Com SAG',
      'Hands-on renewable energy demonstrations',
      'Sparking STEM interest among pupils',
    ],
    coverImage: '/images/real/events/pes-day-school-visit.webp',
    gallery: ['/images/real/events/pes-day-school-visit.webp'],
    codeSnippet: `<event id="pes-day-school-visit">\n  <society>IEEE PES & WIE</society>\n  <occasion>PES Day 2025</occasion>\n  <date>23 Apr 2025</date>\n</event>`,
  },
  {
    id: 'e-11',
    title: 'Electric Vehicles and Charging Infrastructures Webinar',
    date: '24 APR 2025',
    society: 'PES',
    location: 'Virtual · With PES DeKUT SB, Tunisia & Kenya',
    attendees: 'Online Panel',
    summary:
      'An online panel organized with IEEE PES DeKUT SB, IEEE PES Tunisia Chapter and IEEE PES Kenya Chapter, with Ms. Achouak Guirat, Mr. Arnold Omolo, Ms. Faith Waraki and Mr. Boubaker Siala. It covered electric vehicle technologies, charging infrastructure and their integration into modern power systems.',
    highlights: [
      'PES Day 2025 international panel',
      'With PES DeKUT SB, Tunisia & Kenya Chapters',
      'EV technologies, charging & power grid integration',
    ],
    coverImage: '/images/real/events/ev-charging-webinar.webp',
    gallery: ['/images/real/events/ev-charging-webinar.webp'],
    codeSnippet: `<event id="ev-charging-webinar">\n  <society>IEEE PES</society>\n  <occasion>PES Day 2025</occasion>\n  <date>24 Apr 2025</date>\n</event>`,
  },
  {
    id: 'e-10',
    title: 'Opening Ceremony 2025',
    date: '14 SEP 2025',
    society: 'JOINT',
    location: 'Sfax · IEEE ENET’Com SB',
    attendees: 'Opening Ceremony',
    summary:
      'The IEEE ENET’Com Student Branch opening ceremony for the new academic year. The chapter ran a booth where students discovered the missions of IEEE, IES and PES and the benefits of IEEE membership.',
    highlights: [
      'IEEE ENET’Com SB academic year kickoff',
      'Chapter booth introducing IEEE, IES & PES',
      'Student outreach & IEEE membership benefits',
    ],
    coverImage: '/images/real/events/opening-ceremony-2025.webp',
    gallery: ['/images/real/events/opening-ceremony-2025.webp'],
    codeSnippet: `<event id="opening-ceremony-2025">\n  <society>IEEE IES & PES</society>\n  <format>Opening Ceremony</format>\n  <date>14 Sep 2025</date>\n</event>`,
  },
  {
    id: 'e-9',
    title: 'ElectroSpark',
    date: '28 SEP 2025',
    society: 'JOINT',
    location: 'Sfax · ENET’Com',
    attendees: 'Flagship Event',
    summary:
      'A full-day technical event that launched the IEEE IES PES ENET’Com Student Branch Joint Chapter. It combined training, round tables and team-building activities on power and energy systems, renewable energy and industrial electronics, and gave an overview of the IEEE Industrial Electronics Society and its international opportunities.',
    highlights: [
      'Launch of IEEE IES PES ENET’Com SBJC',
      'Training, round tables & team-building activities',
      'Power, renewable energy & industrial electronics',
    ],
    coverImage: '/images/real/events/electrospark.webp',
    gallery: ['/images/real/events/electrospark.webp'],
    codeSnippet: `<event id="electrospark">\n  <society>IEEE IES & PES</society>\n  <format>Flagship Event</format>\n  <date>28 Sep 2025</date>\n</event>`,
  },
  {
    id: 'e-8',
    title: 'Arduino Bootcamp',
    date: '27 SEP – 13 OCT 2025',
    society: 'JOINT',
    location: 'ENET’Com · With IEEE RAS ENET’Com SBC',
    attendees: 'Technical Bootcamp',
    summary:
      'Four hands-on sessions in robotics and Arduino programming, organized with IEEE RAS ENET’Com SBC, with projects on industrial electronics, power and energy systems, automation and smart technologies. An internal competition on 13 October closed the bootcamp and winners received certificates.',
    highlights: [
      '4 hands-on robotics & Arduino sessions',
      'Industrial electronics, power & smart tech projects',
      'Closed with internal competition & certificates',
    ],
    coverImage: '/images/real/events/arduino-bootcamp.webp',
    gallery: ['/images/real/events/arduino-bootcamp.webp'],
    codeSnippet: `<event id="arduino-bootcamp">\n  <society>IEEE JOINT & RAS</society>\n  <format>Technical Bootcamp</format>\n  <date>27 Sep – 13 Oct 2025</date>\n</event>`,
  },
  {
    id: 'e-7',
    title: 'Git and GitHub Session',
    date: '07 OCT 2025',
    society: 'JOINT',
    location: 'Virtual · With RAS SBC & ENET’Com SB',
    attendees: 'Online Session',
    summary:
      'The second online session of IEEE Day 2025, organized with IEEE RAS ENET’Com SBC and IEEE ENET’Com SB. Mr. Mohamed Amin Bouaziz introduced the fundamentals of Git and GitHub.',
    highlights: [
      'Second online session of IEEE Day 2025',
      'Led by Mr. Mohamed Amin Bouaziz',
      'With IEEE RAS ENET’Com SBC & ENET’Com SB',
    ],
    coverImage: '/images/real/events/git-github-session.webp',
    gallery: ['/images/real/events/git-github-session.webp'],
    codeSnippet: `<event id="git-github-session">\n  <society>IEEE JOINT</society>\n  <speaker>Mohamed Amin Bouaziz</speaker>\n  <date>07 Oct 2025</date>\n</event>`,
  },
  {
    id: 'e-6',
    title: 'Project Management Session',
    date: '09 OCT 2025',
    society: 'JOINT',
    location: 'Virtual · With WIE SAG & ENET’Com SB',
    attendees: 'Online Session',
    summary:
      'The fourth online session of IEEE Day 2025, organized with IEEE ENET’Com WIE SAG and IEEE ENET’Com SB. Ms. Lilia Ben Ammar covered project management basics, key methodologies and essential skills for planning and team coordination.',
    highlights: [
      'Fourth online session of IEEE Day 2025',
      'Led by Ms. Lilia Ben Ammar',
      'With IEEE ENET’Com WIE SAG & ENET’Com SB',
    ],
    coverImage: '/images/real/events/project-management-session.webp',
    gallery: ['/images/real/events/project-management-session.webp'],
    codeSnippet: `<event id="project-management-session">\n  <society>IEEE JOINT</society>\n  <speaker>Lilia Ben Ammar</speaker>\n  <date>09 Oct 2025</date>\n</event>`,
  },
  {
    id: 'e-5',
    title: 'Blood Donation Campaign',
    date: '13 OCT 2025',
    society: 'JOINT',
    location: 'ENET’Com · With JCI Gremda Association',
    attendees: '50+ Donors',
    summary:
      'A blood donation campaign for IEEE Day 2025, organized by IEEE ENET’Com SB with its chapters and affinity group and JCI Gremda Association, with more than 50 donors. It reflected IEEE’s commitment to community service, social responsibility and student involvement.',
    highlights: [
      'IEEE Day 2025 social impact initiative',
      'More than 50 blood donors participated',
      'With IEEE ENET’Com SB & JCI Gremda Association',
    ],
    coverImage: '/images/real/events/blood-donation-campaign.webp',
    gallery: ['/images/real/events/blood-donation-campaign.webp'],
    codeSnippet: `<event id="blood-donation-campaign">\n  <society>IEEE JOINT</society>\n  <occasion>IEEE Day 2025</occasion>\n  <date>13 Oct 2025</date>\n</event>`,
  },
  {
    id: 'e-4',
    title: 'Encouraging Student Research and Paper Submissions',
    date: '16 NOV 2025',
    society: 'IES',
    location: 'ENET’Com · IES Day 2025',
    attendees: 'Technical Event',
    summary:
      'A technical event for IES Day 2025 on research and scientific publishing, with the sessions Initiation to the Research Paper and From Search to Research. Members were guided on choosing research topics, conducting literature reviews, applying methodologies and presenting findings, with interactive workshops, peer feedback and mentorship.',
    highlights: [
      'Initiation to the Research Paper & From Search to Research',
      'Literature reviews, methodologies & presenting findings',
      'Interactive workshops, peer feedback & mentorship',
    ],
    coverImage: '/images/real/events/student-research-papers.webp',
    gallery: ['/images/real/events/student-research-papers.webp'],
    codeSnippet: `<event id="student-research-papers">\n  <society>IEEE IES</society>\n  <occasion>IES Day 2025</occasion>\n  <date>16 Nov 2025</date>\n</event>`,
  },
  {
    id: 'e-3',
    title: 'Industrial Visit to SNA',
    date: '19 NOV 2025',
    society: 'IES',
    location: 'SNA · With IEEE IAS & CASS ENET’Com SBC',
    attendees: 'Industrial Visit',
    summary:
      'An industrial visit to SNA, a Tunisian manufacturer of advanced industrial systems, organized with IEEE IAS ENET’Com SBC and IEEE CASS ENET’Com SBC. Students gained hands-on insights into embedded systems, power electronics and smart manufacturing, and explored careers at the link between academia and industry.',
    highlights: [
      'IES Day & IAS Mentoring Week 2.0',
      'Embedded systems, power electronics & smart manufacturing',
      'Jointly organized with IEEE IAS & CASS ENET’Com SBC',
    ],
    coverImage: '/images/real/events/industrial-visit-sna.webp',
    gallery: ['/images/real/events/industrial-visit-sna.webp'],
    codeSnippet: `<event id="industrial-visit-sna">\n  <society>IEEE IES, IAS & CASS</society>\n  <occasion>IES Day 2025</occasion>\n  <date>19 Nov 2025</date>\n</event>`,
  },
  {
    id: 'e-2',
    title: 'Hands-On Robotics Workshop',
    date: '21 NOV 2025',
    society: 'IES',
    location: 'ENET’Com · With IEEE RAS ENET’Com SBC',
    attendees: 'Hands-on Workshop',
    summary:
      'A hands-on robotics workshop organized with IEEE RAS ENET’Com SBC, where students designed, built and programmed robotic systems. It highlighted applications in automation, control and energy-efficient technologies.',
    highlights: [
      'Organized with IEEE RAS ENET’Com SBC',
      'Design, build & program robotic systems',
      'Automation, control & energy-efficient tech',
    ],
    coverImage: '/images/real/events/hands-on-robotics-workshop.webp',
    gallery: ['/images/real/events/hands-on-robotics-workshop.webp'],
    codeSnippet: `<event id="hands-on-robotics">\n  <society>IEEE IES & RAS</society>\n  <occasion>IES Day 2025</occasion>\n  <date>21 Nov 2025</date>\n</event>`,
  },
  {
    id: 'e-1',
    title: 'E-Mobility: Technologies, Infrastructure and Smart Grids',
    date: '24 NOV 2025',
    society: 'IES',
    location: 'Virtual · IES Day 2025',
    attendees: 'Online Session',
    summary:
      'An online session for IES Day 2025 on e-mobility technologies, charging infrastructure and smart grids.',
    highlights: [
      'Part of the IES Day 2025 celebration',
      'E-mobility technologies & EV trends',
      'Charging infrastructure & smart grids',
    ],
    coverImage: '/images/real/events/e-mobility-session.webp',
    gallery: ['/images/real/events/e-mobility-session.webp'],
    codeSnippet: `<event id="e-mobility-session">\n  <society>IEEE IES</society>\n  <occasion>IES Day 2025</occasion>\n  <date>24 Nov 2025</date>\n</event>`,
  },
  {
    id: 'e0',
    title: 'AI Hands-on Session',
    date: '26 NOV 2025',
    society: 'IES',
    location: 'Sfax · IES Day 2025',
    attendees: 'Hands-on Workshop',
    summary:
      'A hands-on AI session held in Sfax as part of the IES Day 2025 celebration.',
    highlights: [
      'Part of the IES Day 2025 celebration',
      'Practical, hands-on AI workshop',
      'Held in Sfax with student participants',
    ],
    coverImage: '/images/real/events/ai-hands-on-session.webp',
    gallery: ['/images/real/events/ai-hands-on-session.webp'],
    codeSnippet: `<event id="ai-hands-on-session">\n  <society>IEEE IES</society>\n  <occasion>IES Day 2025</occasion>\n  <date>26 Nov 2025</date>\n</event>`,
  },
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
    coverImage: '/images/real/events/pic-a1.webp',
    gallery: ['/images/real/events/Session enig.webp'],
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
    coverImage: '/images/real/events/pic-a2.webp',
    gallery: ['/images/real/events/ramadhan session 1.webp'],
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
    coverImage: '/images/real/events/pic-a3.webp',
    gallery: ['/images/real/events/ramadhan session 2.webp'],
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
    coverImage: '/images/real/events/pic-a4.webp',
    gallery: [
      '/images/real/events/Data Science Bootcamp collectif photo.webp',
      '/images/real/events/Data Science bootcamp.webp',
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
    coverImage: '/images/real/events/pic-a5.webp',
    gallery: ['/images/real/events/Education week.webp'],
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
    coverImage: '/images/real/events/pic-a6.webp',
    gallery: ['/images/real/events/PES Kids.webp'],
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
    coverImage: '/images/real/events/pic-a7.webp',
    gallery: [
      '/images/real/events/PES Day Celebration collectif photo.webp',
      '/images/real/events/PES Day Celebration.webp',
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
    coverImage: '/images/real/events/pic-a8.webp',
    gallery: ['/images/real/events/PES Day Webinar.webp'],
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
    coverImage: '/images/real/events/pic-a9.webp',
    gallery: ['/images/real/events/Blood donation.webp'],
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
    coverImage: '/images/real/events/pic-a10.webp',
    gallery: [
      '/images/real/events/IoT Bootcamp.webp',
      '/images/real/events/IOT Bootcamp announcement.webp',
    ],
    codeSnippet: `<event id="iot-bootcamp">\n  <society>IEEE IES</society>\n  <focus>Embedded & IoT</focus>\n  <location>ENET'Com</location>\n</event>`,
  },
  {
    id: 'e11',
    title: 'STEPS 3.0 Orientation Campaign',
    date: 'AUG 2026',
    society: 'JOINT',
    location: 'ENET’Com & Online',
    attendees: 'Orientation',
    summary:
      'Annual orientation campaign for newly graduated preparatory-cycle and baccalaureate students, presenting ENET’Com specializations, curricula, admission rankings, and alumni advice.',
    highlights: [
      'Engineering specialization guides',
      'Alumni & engineer mentorship',
      'Admission ranking insights',
    ],
    coverImage: '/images/real/events/steps-3-lg.webp',
    gallery: ['/images/real/events/steps-3-lg.webp'],
    codeSnippet: `<event id="steps-3">\n  <society>IEEE ENET'Com SB</society>\n  <focus>Orientation</focus>\n  <program>STEPS 3.0</program>\n</event>`,
  },
  {
    id: 'e12',
    title: 'Integration Days Booth',
    date: 'SEP 2026',
    society: 'JOINT',
    location: 'ENET’Com Campus',
    attendees: 'New Students',
    summary:
      'Interactive welcome booth during ENET’Com Integration Days introducing newly admitted students to IEEE, membership benefits, and Student Branch activities.',
    highlights: [
      'Interactive games & Q&A',
      'IEEE membership onboarding',
      'STEPS 3.0 prep team mentoring',
    ],
    coverImage: '/images/real/events/integration-days-lg.webp',
    gallery: ['/images/real/events/integration-days-lg.webp'],
    codeSnippet: `<event id="integration-days">\n  <society>IEEE ENET'Com SB</society>\n  <focus>Welcoming Students</focus>\n  <location>ENET'Com</location>\n</event>`,
  },
  {
    id: 'e13',
    title: 'Opening Ceremony: New Year, New Spirit',
    date: '13 SEP 2026',
    society: 'JOINT',
    location: 'Youth Center of Sakiet Ezzit',
    attendees: 'SBJC Members',
    summary:
      'Academic year kickoff under the motto “New Year, New Spirit” with Student Branch Advisor Mr. Mohamed Neji, board presentations, booth tour, Bingo Challenge, and Catch the Flag.',
    highlights: [
      'Chapter board & roadmap reveal',
      'Advisor welcome & booth tour',
      'Team Bingo & Catch the Flag',
    ],
    coverImage: '/images/real/events/opening-ceremony-lg.webp',
    gallery: ['/images/real/events/opening-ceremony-lg.webp'],
    codeSnippet: `<event id="opening-ceremony">\n  <society>IEEE ENET'Com SBJC</society>\n  <date>2026-09-13</date>\n  <location>Sakiet Ezzit</location>\n</event>`,
  },
  {
    id: 'e14',
    title: 'The Interview: Land Your Next Role With Confidence',
    date: '06 OCT 2026',
    society: 'JOINT',
    location: 'ENET’Com, Sfax',
    attendees: 'IEEE Day 2026',
    summary:
      'Career-readiness session for IEEE Day 2026 equipping engineering students with practical interview strategies, technical communication skills, and confidence.',
    highlights: [
      'Technical & HR interview prep',
      'Career readiness coaching',
      'IEEE Day 2026 celebration',
    ],
    coverImage: '/images/real/events/ieeeday-interview-lg.webp',
    gallery: ['/images/real/events/ieeeday-interview-lg.webp'],
    codeSnippet: `<event id="ieee-day-interview">\n  <society>IEEE ENET'Com</society>\n  <date>2026-10-06</date>\n  <focus>Career Prep</focus>\n</event>`,
  },
  {
    id: 'e15',
    title: 'IES Day 2026 Celebration',
    date: 'NOV 2026',
    society: 'IES',
    location: 'ENET’Com, Sfax',
    attendees: 'IES Day 2026',
    summary:
      'Flagship IES Day 2026 celebration at ENET’Com bringing together students, officers, and partners to highlight industrial electronics innovation.',
    highlights: [
      'IES Day 2026 showcase',
      'Chapter community gathering',
      'Industrial electronics focus',
    ],
    coverImage: '/images/real/events/iesday-celebration-lg.webp',
    gallery: ['/images/real/events/iesday-celebration-lg.webp'],
    codeSnippet: `<event id="ies-day-2026">\n  <society>IEEE IES</society>\n  <focus>IES Day 2026</focus>\n  <location>ENET'Com</location>\n</event>`,
  },
  {
    id: 'e16',
    title: 'Advanced Power Electronics for Electric Transportation',
    date: 'NOV 2026',
    society: 'JOINT',
    location: 'ENET’Com, Sfax',
    attendees: 'IES Day Keynote',
    summary:
      'Technical keynote exploring advanced power electronics architectures, converters, and efficiency challenges in modern electric transportation systems.',
    highlights: [
      'EV power electronics',
      'Converter & drivetrain efficiency',
      'IES Day 2026 keynote',
    ],
    coverImage: '/images/real/events/iesday-keynote-lg.webp',
    gallery: ['/images/real/events/iesday-keynote-lg.webp'],
    codeSnippet: `<event id="iesday-keynote">\n  <society>IEEE IES / PES</society>\n  <focus>Electric Transportation</focus>\n</event>`,
  },
  {
    id: 'e17',
    title: 'Industrial Visit to SIAF',
    date: 'NOV 2026',
    society: 'IES',
    location: 'SIAF, Sfax',
    attendees: 'Industrial Visit',
    summary:
      'Industrial visit organized with IEEE IAS ENET’Com SBC offering students hands-on exposure to CAD/CAM, CNC machining, quality inspection, and industrial robotics.',
    highlights: [
      'CAD/CAM & CNC machining',
      'Quality inspection workflows',
      'Industrial robotics in action',
    ],
    coverImage: '/images/real/events/iesday-siaf-lg.webp',
    gallery: ['/images/real/events/iesday-siaf-lg.webp'],
    codeSnippet: `<event id="iesday-siaf">\n  <society>IEEE IES & IAS</society>\n  <focus>Industrial Visit</focus>\n  <location>SIAF</location>\n</event>`,
  },
  {
    id: 'e18',
    title: 'AI & Computer Vision School Visit',
    date: 'NOV 2026',
    society: 'IES',
    location: 'Abou El Kacem Chebbi High School',
    attendees: 'STEM Outreach',
    summary:
      'Educational visit organized with IEEE WIE ENET’Com SAG introducing high school students to Artificial Intelligence and Computer Vision through interactive games.',
    highlights: [
      'AI & Computer Vision basics',
      'Three interactive STEM games',
      'Joint IES & WIE outreach',
    ],
    coverImage: '/images/real/events/iesday-school-visit-lg.webp',
    gallery: ['/images/real/events/iesday-school-visit-lg.webp'],
    codeSnippet: `<event id="iesday-school-visit">\n  <society>IEEE IES & WIE</society>\n  <focus>AI & Vision Outreach</focus>\n</event>`,
  },
  {
    id: 'e19',
    title: 'Exploring Augmented and Virtual Reality',
    date: '20 NOV 2026',
    society: 'IES',
    location: 'Centre Sectoriel, Sfax',
    attendees: 'Technical Session',
    summary:
      'In-person session led by Mr. Youssef Neji (Full-Stack Developer at TDS) covering AR/VR fundamentals, development pipelines, industrial training, and AI integration.',
    highlights: [
      'AR & VR development fundamentals',
      'Industrial & engineering use cases',
      'AI-powered immersive experiences',
    ],
    coverImage: '/images/real/events/iesday-arvr-lg.webp',
    gallery: ['/images/real/events/iesday-arvr-lg.webp'],
    codeSnippet: `<event id="iesday-arvr">\n  <society>IEEE IES</society>\n  <date>2026-11-20</date>\n  <focus>AR / VR & AI</focus>\n</event>`,
  },
  {
    id: 'e20',
    title: 'PowerWise AI',
    date: '05–06 DEC 2026',
    society: 'JOINT',
    location: 'ENET’Com, Sfax',
    attendees: 'Flagship Event',
    summary:
      'Two-day flagship event on energy optimization in intelligent systems and FPGA hardware prototypes with IEEE RAS & CASS ENET’Com SBCs, featuring a panel with Mr. Jalel Ktari and Ms. Ghada Boukettaya, booth expo, and technical challenge.',
    highlights: [
      'FPGA energy optimization session',
      'Expert panel & booth expo',
      'Hardware prototype challenge',
    ],
    coverImage: '/images/real/events/powerwise-poster-lg.webp',
    gallery: ['/images/real/events/powerwise-poster-lg.webp'],
    codeSnippet: `<event id="powerwise-ai">\n  <society>IEEE IES / PES</society>\n  <date>2026-12-05</date>\n  <focus>FPGA & Energy AI</focus>\n</event>`,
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

export const ACHIEVEMENTS_COVER_IMAGE = '/images/pespes.webp';

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    title: 'HPSBC 2025 Award',
    year: '2025',
    award: 'IEEE PES',
    description:
      'The chapter received the HPSBC Award, recognizing its dedication, creativity, and continuous efforts to deliver impactful clean-energy initiatives.',
    accent: '#D4AF37',
    image: '/images/real/events/award-hpsbc-lg.webp',
  },
  {
    id: 'a2',
    title: 'IES Hubs & Nodes Winners',
    year: '2025',
    award: 'IEEE IES Tunisia Section',
    description:
      'Won the IES Hubs and Nodes local competition and qualified to represent the IEEE IES Tunisia Section Chapter at the Africa-level competition.',
    accent: '#00994D',
    image: '/images/real/events/award-hubs-nodes-lg.webp',
  },
  {
    id: 'a3',
    title: 'IES Day Best Video Contest',
    year: '2025',
    award: 'IEEE IES Global',
    description:
      'Recognized as a winner of the IES Day 2025 Best Video Contest, reflecting the chapter’s creativity and effective technical communication.',
    accent: '#E87722',
    image: '/images/real/events/award-video-contest-lg.webp',
  },
  {
    id: 'a4',
    title: 'PESTGM 7.0 Best Media Event Award',
    year: '2025',
    award: 'IEEE PES',
    description:
      'The chapter received the Best Media Event Award at PESTGM 7.0, recognizing its impactful media coverage and outreach.',
    accent: '#00994D',
    image: '/images/real/events/award-media-event-lg.webp',
  },
];

const REAL_ARCHIVE_ITEMS: Array<Omit<ArchivePhoto, 'id'>> = [
  { title: 'PES Day Celebration', date: '22 Apr 2026', category: 'PES', image: '/images/real/events/PES Day Celebration collectif photo.webp', tall: true },
  { title: 'Data Science Bootcamp', date: '03–05 Apr 2026', category: 'IES', image: '/images/real/events/Data Science Bootcamp collectif photo.webp' },
  { title: 'IES Hubs & Nodes Winners', date: '2025', category: 'IES', image: '/images/real/events/IES Hubs and Nodes.webp' },
  { title: 'IEEE Education Week', date: '17 Apr 2026', category: 'JOINT', image: '/images/real/events/Education week.webp' },
  { title: 'PES Kids Outreach', date: '21 Apr 2026', category: 'PES', image: '/images/real/events/PES Kids.webp', tall: true },
  { title: 'Blood Donation Campaign', date: '28 Apr 2026', category: 'JOINT', image: '/images/real/events/Blood donation.webp' },
  { title: 'IoT Bootcamp Lab', date: '2026', category: 'IES', image: '/images/real/events/IoT Bootcamp.webp' },
  { title: 'HPSBC 2025 Award', date: '2025', category: 'PES', image: '/images/real/gallery/pic-w1.webp' },
  { title: 'IES Hubs & Nodes', date: '2025', category: 'IES', image: '/images/real/gallery/pic-w2.webp' },
  { title: 'IES Day Video Award', date: '2025', category: 'IES', image: '/images/real/gallery/pic-w3.webp' },
  { title: 'Data Science Workshop', date: 'Apr 2026', category: 'IES', image: '/images/real/gallery/pic-g4.webp' },
  { title: 'PES Day Roundtables', date: '22 Apr 2026', category: 'PES', image: '/images/real/gallery/pic-g7.webp' },
  { title: 'IoT Hardware Session', date: '2026', category: 'IES', image: '/images/real/gallery/pic-g10.webp', tall: true },
  { title: 'Ramadhan Session 1', date: '26 Feb 2026', category: 'IES', image: '/images/real/events/ramadhan session 1.webp' },
  { title: 'Ramadhan Session 2', date: '19 Mar 2026', category: 'JOINT', image: '/images/real/events/ramadhan session 2.webp' },
  { title: 'Region 4 & ENIG Session', date: '20 Feb 2026', category: 'PES', image: '/images/real/events/Session enig.webp' },
  { title: 'PES Day Keynote', date: '22 Apr 2026', category: 'PES', image: '/images/real/events/PES Day Celebration.webp' },
  { title: 'PES Day Webinar', date: '24 Apr 2026', category: 'PES', image: '/images/real/events/PES Day Webinar.webp' },
  { title: 'Data Science Cohort', date: 'Apr 2026', category: 'IES', image: '/images/real/events/Data Science bootcamp.webp' },
  { title: 'Chapter Recognition', date: '2025', category: 'PES', image: '/images/real/gallery/hbcp10.webp' },
  { title: 'IoT Bootcamp Launch', date: '2026', category: 'IES', image: '/images/real/events/IOT Bootcamp announcement.webp' },
  { title: 'PowerWise AI', date: '05–06 Dec 2026', category: 'JOINT', image: '/images/real/events/powerwise-poster-lg.webp', tall: true },
  { title: 'Opening Ceremony 2026', date: '13 Sep 2026', category: 'JOINT', image: '/images/real/events/opening-ceremony-lg.webp' },
  { title: 'IES Day 2026 Celebration', date: 'Nov 2026', category: 'IES', image: '/images/real/events/iesday-celebration-lg.webp' },
  { title: 'AR & VR Session', date: '20 Nov 2026', category: 'IES', image: '/images/real/events/iesday-arvr-lg.webp' },
  { title: 'SIAF Industrial Visit', date: 'Nov 2026', category: 'IES', image: '/images/real/events/iesday-siaf-lg.webp' },
  { title: 'PESTGM 7.0 Best Media Event', date: '2025', category: 'PES', image: '/images/real/events/award-media-event-lg.webp' },
  { title: 'Spotlight Series 2.0 Award', date: '2025', category: 'JOINT', image: '/images/real/events/award-creative-star-lg.webp' },
];

export const ARCHIVE_PHOTOS: ArchivePhoto[] = REAL_ARCHIVE_ITEMS.map((item, i) => ({
  id: `arch-${i + 1}`,
  ...item,
}));

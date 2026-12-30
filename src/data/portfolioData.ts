import skillMsWordImg from '../assets/images/skill_ms_word_1797938074331.jpg';
import skillMsExcelImg from '../assets/images/skill_ms_excel_1797938077590.jpg';
import skillMsPowerPointImg from '../assets/images/skill_ms_powerpoint_1797938076580.jpg';
import cardAboutDeskImg from '../assets/images/card_about_student_desk_1797938076050.jpg';
import skillPythonImg from '../assets/images/skill_python_programming_1797940379016.jpg';
import skillWebsiteDevImg from '../assets/images/skill_website_dev_1797940378932.jpg';
import skillGameDevImg from '../assets/images/skill_game_dev_1797940379127.jpg';
import activitySchoolEventsImg from '../assets/images/activity_school_events_1797938169484.jpg';
import activityProjectsImg from '../assets/images/activity_projects_assignments_1797938170191.jpg';
import activityComputerTasksImg from '../assets/images/activity_computer_tasks_1797938169341.jpg';
import activityCreativeImg from '../assets/images/activity_creative_educational_1797938170731.jpg';
import activityTeamworkImg from '../assets/images/activity_teamwork_1797938171640.jpg';
import activityLearningSkillsImg from '../assets/images/activity_learning_skills_1797938171146.jpg';

export const PERSONAL_INFO = {
  name: 'Jaweriya Aqeel',
  monogram: 'JA',
  profession: 'Student',
  grade: '9th Grade',
  introduction:
    "Hello! I'm Jaweriya Aqeel, a passionate and creative 9th-grade student who loves learning new things, exploring technology, and developing my computer skills.",
  aboutMe:
    'I am a hardworking and enthusiastic student. I enjoy learning computer applications, participating in school activities, completing creative tasks, and improving my knowledge. I am always excited to explore new skills and challenges.',
  careerGoal:
    'My goal is to improve my computer skills, learn web development and modern technology, and become a skilled and successful professional in the future.',
};

export interface SkillCardItem {
  id: string;
  title: string;
  category: 'Documents' | 'Spreadsheets' | 'Presentations' | 'About' | 'Skill';
  label: string;
  summary: string;
  overview: string;
  highlights: string[];
  focusArea: string;
  image: string;
  imageAlt: string;
  colSpan: string;
  aspectClass: string;
  nameOnly?: boolean;
}

export interface ActivityEntry {
  id: string;
  title: string;
  topic: 'School' | 'Computer' | 'Creative' | 'Teamwork';
  subtitle: string;
  excerpt: string;
  body: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface StrengthItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  rotation: string;
  column: 'left' | 'right';
  offsetClass: string;
  imageClass?: string;
}

export const COMPUTER_SKILLS_AND_ABOUT: SkillCardItem[] = [
  {
    id: 'ms-word',
    title: 'MS Word',
    category: 'Documents',
    label: 'Computer Skill',
    summary: 'Creating and formatting documents.',
    overview:
      'I use MS Word to write, structure, and format clean school assignments, notes, and documents with neat layouts and clear readability.',
    highlights: [
      'Creating new documents from scratch',
      'Formatting headings, fonts, and paragraphs',
      'Organizing school assignments neatly',
      'Preparing clear, well-structured written work',
    ],
    focusArea: 'Document creation & formatting',
    image: skillMsWordImg,
    imageAlt:
      'Microsoft Word interface on a dark laptop screen featuring the blue W icon, ribbon toolbar, and formatted document page',
    colSpan: 'md:col-span-7',
    aspectClass: 'aspect-[16/10] md:aspect-auto md:h-[420px] lg:h-[460px]',
  },
  {
    id: 'ms-excel',
    title: 'MS Excel',
    category: 'Spreadsheets',
    label: 'Computer Skill',
    summary:
      'Creating spreadsheets, organizing data, using formulas, and applying filters.',
    overview:
      'With MS Excel, I organize information into structured tables, calculate values using formulas, and apply filters to find and compare data quickly.',
    highlights: [
      'Creating structured spreadsheets',
      'Organizing data cleanly in rows and columns',
      'Using formulas for calculations',
      'Applying filters to sort and view information',
    ],
    focusArea: 'Spreadsheets, formulas & filters',
    image: skillMsExcelImg,
    imageAlt:
      'Microsoft Excel spreadsheet interface showing the green X icon, rows, columns, structured table, filter headers, and SUM formula bar',
    colSpan: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-[420px] lg:h-[460px]',
  },
  {
    id: 'ms-powerpoint',
    title: 'MS PowerPoint',
    category: 'Presentations',
    label: 'Computer Skill',
    summary: 'Creating attractive presentations and slides.',
    overview:
      'I enjoy turning school topics and creative ideas into visually attractive PowerPoint presentations with clear slide layouts and engaging flow.',
    highlights: [
      'Designing attractive presentation slides',
      'Structuring ideas clearly slide by slide',
      'Supporting school projects visually',
      'Presenting information in an easy-to-read format',
    ],
    focusArea: 'Attractive presentations & slides',
    image: skillMsPowerPointImg,
    imageAlt:
      'Microsoft PowerPoint editing interface on a dark laptop showing the orange P icon, slide thumbnails, and presentation canvas',
    colSpan: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-[420px] lg:h-[460px]',
  },
  {
    id: 'about-me',
    title: 'About Me',
    category: 'About',
    label: '9th Grade Student',
    summary:
      'Hardworking and enthusiastic student excited to explore new skills and challenges.',
    overview: PERSONAL_INFO.aboutMe,
    highlights: [
      'Passionate about learning computer applications',
      'Active participant in school activities',
      'Enjoys completing creative tasks',
      'Committed to improving knowledge every day',
    ],
    focusArea: 'Growth, creativity & dedication',
    image: cardAboutDeskImg,
    imageAlt:
      'Minimalist twilight student study desk with laptop, open grid notebook, and fountain pen',
    colSpan: 'md:col-span-7',
    aspectClass: 'aspect-[16/10] md:aspect-auto md:h-[420px] lg:h-[460px]',
  },
  {
    id: 'python-programming',
    title: 'Python Programming',
    category: 'Skill',
    label: '',
    summary: '',
    overview: '',
    highlights: [],
    focusArea: '',
    image: skillPythonImg,
    imageAlt:
      'Python Programming code editor on a dark monitor featuring the blue and yellow Python logo',
    colSpan: 'md:col-span-4',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-[420px] lg:h-[460px]',
    nameOnly: true,
  },
  {
    id: 'website-development',
    title: 'Website Development',
    category: 'Skill',
    label: '',
    summary: '',
    overview: '',
    highlights: [],
    focusArea: '',
    image: skillWebsiteDevImg,
    imageAlt:
      'Website Development workspace on a dark monitor displaying code editor and responsive website layout',
    colSpan: 'md:col-span-4',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-[420px] lg:h-[460px]',
    nameOnly: true,
  },
  {
    id: 'game-development',
    title: 'Game Development',
    category: 'Skill',
    label: '',
    summary: '',
    overview: '',
    highlights: [],
    focusArea: '',
    image: skillGameDevImg,
    imageAlt:
      'Game Development 3D engine editor on a dark monitor with a wireless game controller on the desk',
    colSpan: 'md:col-span-4',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-[420px] lg:h-[460px]',
    nameOnly: true,
  },
];

export const SCHOOL_ACTIVITIES: ActivityEntry[] = [
  {
    id: 'school-events',
    title: 'Participating in school activities and events',
    topic: 'School',
    subtitle: 'Active participation',
    excerpt:
      'Taking part in school activities and events to build confidence, stay engaged, and contribute positively.',
    body: [
      'I enjoy participating actively in school activities and events throughout the academic year.',
      'Being involved helps me build communication skills, collaborate with classmates, and stay excited about learning.',
    ],
    image: activitySchoolEventsImg,
    imageAlt:
      'High school students raising hands and participating actively in a classroom educational event',
    imagePosition: 'scale-110 object-center',
  },
  {
    id: 'projects-assignments',
    title: 'Preparing school projects and assignments',
    topic: 'School',
    subtitle: 'Organized coursework',
    excerpt:
      'Carefully planning, researching, and completing school projects and assignments on time.',
    body: [
      'Preparing school projects and assignments allows me to apply what I learn in class while strengthening my time management.',
      'I focus on keeping my work neat, thoughtful, and well-organized from start to finish.',
    ],
    image: activityProjectsImg,
    imageAlt:
      'School notebooks, open textbook, handwritten assignment pages, ruler, and pens on a dark study desk',
  },
  {
    id: 'powerpoint-presentations',
    title: 'Creating PowerPoint presentations',
    topic: 'Computer',
    subtitle: 'MS PowerPoint',
    excerpt:
      'Designing attractive, easy-to-follow slides to share school topics and creative ideas.',
    body: [
      'Creating PowerPoint presentations is one of my favorite ways to combine technology and creativity.',
      'I organize key points clearly so each slide is attractive, readable, and helpful during class presentations.',
    ],
    image: skillMsPowerPointImg,
    imageAlt: 'Laptop displaying Microsoft PowerPoint presentation slides and editing interface',
  },
  {
    id: 'computer-tasks',
    title: 'Working on computer-related tasks',
    topic: 'Computer',
    subtitle: 'Practical skills',
    excerpt:
      'Practicing hands-on computer applications including MS Word, MS Excel, and MS PowerPoint.',
    body: [
      'Working on computer-related tasks helps me become more confident with everyday digital tools.',
      'From formatting documents to organizing spreadsheet data, I enjoy improving my accuracy and speed with practice.',
    ],
    image: activityComputerTasksImg,
    imageAlt: 'Focused student working on a laptop and desktop computer at a tidy desk',
  },
  {
    id: 'creative-educational',
    title: 'Participating in creative and educational activities',
    topic: 'Creative',
    subtitle: 'Imagination & study',
    excerpt:
      'Joining creative and educational tasks that spark curiosity and fresh ideas.',
    body: [
      'I like activities that encourage creative thinking alongside learning.',
      'Whether designing slides or solving classroom tasks, approaching work creatively makes learning enjoyable.',
    ],
    image: activityCreativeImg,
    imageAlt:
      'Open sketchbook with botanical and geometric drawings, watercolor palette, colored pencils, and school craft project materials',
  },
  {
    id: 'teamwork-collaboration',
    title: 'Teamwork and collaboration',
    topic: 'Teamwork',
    subtitle: 'Working together',
    excerpt:
      'Collaborating with classmates, sharing responsibilities, and supporting group goals.',
    body: [
      'Working well in a team means listening carefully, communicating clearly, and contributing my best effort.',
      'Collaboration teaches me how different ideas come together to create stronger results.',
    ],
    image: activityTeamworkImg,
    imageAlt: 'Students smiling and working together on a school project with a laptop and notebooks',
  },
  {
    id: 'learning-improving',
    title: 'Learning new things and improving my skills',
    topic: 'Creative',
    subtitle: 'Continuous growth',
    excerpt:
      'Always curious to explore new concepts, strengthen computer skills, and embrace challenges.',
    body: [
      'Every new task is an opportunity to learn something useful and improve my abilities.',
      'Looking ahead, I am excited to keep building my computer foundation and eventually learn web development and modern technology.',
    ],
    image: activityLearningSkillsImg,
    imageAlt: 'Dedicated student reading an open textbook beside a laptop and handwritten study notes',
  },
];

export const ALL_STRENGTHS = [
  'Quick Learner',
  'Creative Thinking',
  'Hardworking',
  'Time Management',
  'Teamwork',
  'Communication Skills',
  'Problem Solving',
];

export const STRENGTH_CARDS: StrengthItem[] = [
  {
    id: 'str-01',
    title: 'Quick Learner',
    category: 'Strength',
    caption:
      'Picks up new computer applications, concepts, and classroom tasks with enthusiasm and focus.',
    image: activityLearningSkillsImg,
    imageAlt: 'Dedicated student studying with an open textbook and laptop',
    rotation: '-rotate-3',
    column: 'left',
    offsetClass: 'mt-16 md:mt-24',
  },
  {
    id: 'str-02',
    title: 'Creative Thinking',
    category: 'Strength',
    caption:
      'Brings fresh, attractive ideas to presentations, school projects, and everyday tasks.',
    image: activityCreativeImg,
    imageAlt: 'Creative sketchbook, drawings, watercolors, and school project materials',
    rotation: 'rotate-3',
    column: 'right',
    offsetClass: 'mt-48 md:mt-64',
  },
  {
    id: 'str-03',
    title: 'Hardworking',
    category: 'Strength',
    caption:
      'Approaches studies, computer practice, and responsibilities with dedication and consistency.',
    image: activityProjectsImg,
    imageAlt: 'Organized school notebooks, textbook, and handwritten assignments',
    rotation: 'rotate-2',
    column: 'left',
    offsetClass: 'mt-36 md:mt-56',
  },
  {
    id: 'str-04',
    title: 'Time Management',
    category: 'Strength',
    caption:
      'Organizes school assignments, projects, and learning goals effectively to stay on track.',
    image: cardAboutDeskImg,
    imageAlt: 'Minimalist organized student study desk with laptop and grid notebook',
    rotation: '-rotate-2',
    column: 'right',
    offsetClass: 'mt-44 md:mt-72',
  },
  {
    id: 'str-05',
    title: 'Teamwork',
    category: 'Strength',
    caption:
      'Collaborates respectfully with classmates and contributes actively to group activities.',
    image: activityTeamworkImg,
    imageAlt: 'Students collaborating together around a laptop and notebooks',
    rotation: '-rotate-3',
    column: 'left',
    offsetClass: 'mt-36 md:mt-56',
  },
  {
    id: 'str-06',
    title: 'Communication & Problem Solving',
    category: 'Strengths',
    caption:
      'Combines clear communication skills with thoughtful problem solving to overcome challenges.',
    image: activityComputerTasksImg,
    imageAlt: 'Focused student solving computer tasks on a laptop and monitor',
    rotation: 'rotate-2',
    column: 'right',
    offsetClass: 'mt-40 md:mt-64',
  },
];

export const STATS = [
  {
    value: '9th',
    numeric: 9,
    suffix: 'th',
    label: 'Current Class',
    description: 'Passionate and creative student focused on learning every day.',
  },
  {
    value: '3',
    numeric: 3,
    suffix: '',
    label: 'Computer Skills',
    description: 'Hands-on with MS Word, MS Excel, and MS PowerPoint.',
  },
  {
    value: '7',
    numeric: 7,
    suffix: '',
    label: 'Core Strengths',
    description: 'From quick learning and creativity to teamwork and problem solving.',
  },
];

export const FOOTER_LINKS = [
  { name: 'Home', to: '/' },
  { name: 'Skills', to: '/work' },
  { name: 'Activities', to: '/journal' },
  { name: 'Profile', to: '/resume' },
];

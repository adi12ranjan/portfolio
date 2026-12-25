/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, links, Formspree ID, or project screenshots.
 * Leave any optional link empty ("") or keep "[your ...]" to hide its button automatically.
 */
export const PORTFOLIO = {
  profile: {
    name: 'Aditya Ranjan',
    firstName: 'Aditya',
    initials: 'AR',
    roleLine: "I'm a first-year B.Tech CSE student at NERIST.",
    instituteShort: 'NERIST',
    instituteFull: 'North Eastern Regional Institute of Science and Technology',
    degree: 'B.Tech in Computer Science & Engineering',
    year: 'First year',
    tagline:
      "I study Computer Science at NERIST. Right now I'm learning C++, Python, and web development, and sharing what I build along the way.",
    heroRotatingLines: [
      'print("Learning C++ one problem at a time")',
      'print("Writing small tools in Python")',
      'print("Building web apps with care")',
      'print("I built Smriti for cognitive care")'
    ]
  },

  links: {
    github: 'https://github.com/adi12ranjan',
    email: '', // e.g. 'you@example.com' (hidden while empty)
    linkedin: '' // e.g. 'https://linkedin.com/in/your-handle' (hidden while empty)
  },

  intro: {
    filename: 'portfolio.cpp',
    command: 'g++ portfolio.cpp -o portfolio && ./portfolio',
    output: "Hello, I'm Aditya",
    codeLines: [
      '#include <iostream>',
      '',
      'int main() {',
      '    std::cout << "Hello, I\'m Aditya" << std::endl;',
      '    return 0;',
      '}'
    ]
  },

  about: {
    filename: 'about.py',
    plainTitle: 'A little about me',
    paragraphs: [
      "I'm Aditya Ranjan, a first-year B.Tech CSE student at NERIST (North Eastern Regional Institute of Science and Technology).",
      'Most of my time goes into learning C++, Python, and web development by writing code and building small projects.',
      'One project I built is Smriti, a voice-first web app designed to support elderly people with dementia and their caregivers.'
    ],
    pythonLines: [
      'class Aditya:',
      '    name = "Aditya Ranjan"',
      '    degree = "B.Tech CSE"',
      '    year = "1st year"',
      '    institute = "NERIST"',
      '    skills = ["C++", "Python", "Web Development"]',
      '    project = "Smriti"',
      '    github = "github.com/adi12ranjan"'
    ]
  },

  skills: {
    heading: 'Skills',
    subtitle: 'Languages I practise every week and the tools I picked up while building Smriti',
    core: [
      {
        name: 'C++',
        icon: 'cplusplus',
        iconSource: 'simple',
        note: 'Core language I study and practise in class and on problems',
        tint: 'peach'
      },
      {
        name: 'Python',
        icon: 'python',
        iconSource: 'simple',
        note: 'My go-to language for quick scripts and trying out ideas',
        tint: 'butter'
      },
      {
        name: 'Web Development',
        icon: 'globe',
        iconSource: 'lucide',
        note: 'HTML, CSS, and JavaScript for putting projects on the web',
        tint: 'sage'
      }
    ],
    projectStackNote: 'Used to build Smriti',
    projectStack: [
      { name: 'Next.js', icon: 'nextdotjs', iconSource: 'simple' },
      { name: 'React', icon: 'react', iconSource: 'simple' },
      { name: 'TypeScript', icon: 'typescript', iconSource: 'simple' },
      { name: 'Tailwind CSS', icon: 'tailwindcss', iconSource: 'simple' },
      { name: 'Firebase', icon: 'firebase', iconSource: 'simple' },
      { name: 'Web Speech API', icon: 'mic', iconSource: 'lucide' },
      { name: 'Vercel', icon: 'vercel', iconSource: 'simple' }
    ]
  },

  featuredProject: {
    label: 'Featured project',
    name: 'Smriti',
    tagline:
      'I built Smriti as a voice-first web app for cognitive care, designed to support elderly people with dementia.',
    codeUrl: 'https://github.com/adi12ranjan/Smriti',
    liveUrl: '', // Paste your Vercel URL here to show "Live demo" button automatically
    tech: [
      { name: 'Next.js', icon: 'nextdotjs', iconSource: 'simple' },
      { name: 'React', icon: 'react', iconSource: 'simple' },
      { name: 'TypeScript', icon: 'typescript', iconSource: 'simple' },
      { name: 'Tailwind CSS', icon: 'tailwindcss', iconSource: 'simple' },
      { name: 'Firebase', icon: 'firebase', iconSource: 'simple' },
      { name: 'Web Speech API', icon: 'mic', iconSource: 'lucide' },
      { name: 'Vercel', icon: 'vercel', iconSource: 'simple' }
    ],
    problem:
      'Most web apps rely on small text, crowded menus, and silent screens. For elderly people living with dementia, that makes simple daily tasks frustrating. Caregivers also need one calm place to keep reminders, family notes, and emergency contact details handy.',
    solution:
      'I put voice navigation, read-aloud in five languages, adaptive games, on-screen and spoken reminders, and a caregiver view inside one readable web app with larger text, high contrast, and dark mode options.',
    features: [
      {
        title: 'Adaptive cognitive games',
        description: 'Memory, focus, and pattern games whose difficulty adjusts to accuracy',
        icon: 'puzzle',
        tint: 'peach'
      },
      {
        title: 'Mind Sprint picture recall',
        description: 'A short picture recall challenge built around visual prompts',
        icon: 'image',
        tint: 'butter'
      },
      {
        title: 'Family Name Challenge',
        description: 'Recognition practice using familiar family photos',
        icon: 'users',
        tint: 'sage'
      },
      {
        title: 'On-screen & spoken reminders',
        description: 'Reminders with visual and spoken alerts while the app is open',
        icon: 'bell-ring',
        tint: 'peach'
      },
      {
        title: 'Multilingual read-aloud',
        description:
          'Supports English, Hindi, Bengali, Assamese, and Manipuri (Manipuri uses a Bengali voice)',
        icon: 'volume-2',
        tint: 'sage'
      },
      {
        title: 'English voice commands',
        description: 'Move around the app using spoken English commands',
        icon: 'mic',
        tint: 'butter'
      },
      {
        title: 'Caregiver view',
        description: 'Activity insights, family notes, and an emergency contact in one place',
        icon: 'heart-handshake',
        tint: 'peach'
      },
      {
        title: 'Orientation card',
        description: 'A clear day, date, and time display right on the home screen',
        icon: 'calendar-clock',
        tint: 'sage'
      },
      {
        title: 'Display options',
        description: 'Switchable larger text, high contrast, and dark mode controls',
        icon: 'contrast',
        tint: 'butter'
      }
    ],
    /**
     * Drop real screenshots into /public/screenshots/ and set `src` below,
     * e.g. src: '/screenshots/smriti-home.png'
     */
    screenshots: [
      {
        id: 'home',
        tabLabel: 'Home',
        title: 'Orientation card & voice-first home',
        urlLabel: 'smriti / home',
        src: '',
        alt: 'Smriti home view showing day, date, and time orientation card with read-aloud languages'
      },
      {
        id: 'activities',
        tabLabel: 'Activities',
        title: 'Adaptive games & Mind Sprint',
        urlLabel: 'smriti / activities',
        src: '',
        alt: 'Smriti activities view showing memory, focus, pattern, Mind Sprint, and Family Name Challenge'
      },
      {
        id: 'caregiver',
        tabLabel: 'Caregiver',
        title: 'Caregiver view & reminders',
        urlLabel: 'smriti / caregiver',
        src: '',
        alt: 'Smriti caregiver view showing reminders, activity insights, family notes, and emergency contact'
      }
    ]
  },

  journey: {
    heading: 'Journey',
    subtitle: 'Where things stand so far — just the real steps',
    commits: [
      {
        tag: 'now',
        tone: 'sage',
        message: 'Built Smriti, a voice-first web app for cognitive care',
        detail:
          'Used Next.js, React, TypeScript, Tailwind CSS, Firebase, Web Speech API, and Vercel. The source code is up on GitHub.',
        meta: 'github.com/adi12ranjan/Smriti'
      },
      {
        tag: 'learning',
        tone: 'butter',
        message: 'Practising C++, Python, and web development',
        detail:
          'Working through core C++ problems, small Python scripts, and frontend projects to get more comfortable building things from scratch.',
        meta: 'C++ · Python · Web'
      },
      {
        tag: 'start',
        tone: 'peach',
        message: 'Started B.Tech CSE at NERIST',
        detail:
          'Joined North Eastern Regional Institute of Science and Technology as a first-year Computer Science and Engineering student.',
        meta: 'NERIST · 1st year'
      }
    ]
  },

  contact: {
    heading: 'Say hello',
    subtitle: 'Write a quick note below or find my code on GitHub',
    /**
     * Formspree setup:
     * 1. Sign up at https://formspree.io/
     * 2. Click "+ New Form" and choose the email where messages should arrive
     * 3. Copy the ID from https://formspree.io/f/YOUR_ID
     * 4. Paste ONLY the ID below (for example: 'xpzgabcd')
     */
    formspreeId: 'mjyrjyrv',
    commandHeader: './send_message --to aditya'
  }
};

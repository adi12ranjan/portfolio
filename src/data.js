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
      "I study Computer Science at NERIST. I build web and mobile projects while learning C++, Python, and web fundamentals.",
    heroRotatingLines: [
      'print("Building web apps and Android apps")',
      'print("Learning C++ and Python")',
      'print("My team VISION and I built Smriti")',
      'print("Built Mera Udhaar offline Android app")',
      'print("Built Coach progressive web app")'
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
      'I build web and mobile projects while strengthening my fundamentals in C++, Python, HTML, CSS, and JavaScript.',
      'My team VISION and I built Smriti for cognitive care, and on my own I built Mera Udhaar (an offline Android app) and Coach (a progressive web app).'
    ],
    pythonLines: [
      'class Aditya:',
      '    name = "Aditya Ranjan"',
      '    degree = "B.Tech CSE"',
      '    year = "1st year"',
      '    institute = "NERIST"',
      '    languages = ["C++", "Python"]',
      '    web = ["HTML", "CSS", "JavaScript"]',
      '    builds = ["Web apps", "Android apps"]',
      '    creations = ["Smriti", "Mera Udhaar", "Coach"]',
      '    github = "github.com/adi12ranjan"'
    ]
  },

  skills: {
    heading: 'Skills',
    subtitle: 'Languages I have learned and the technologies used across my projects',
    groups: [
      {
        title: 'Languages',
        items: [
          { name: 'C++', icon: 'cplusplus', iconSource: 'simple', note: 'Learned', tint: 'peach' },
          { name: 'Python', icon: 'python', iconSource: 'simple', note: 'Learned', tint: 'butter' },
          { name: 'TypeScript', icon: 'typescript', iconSource: 'simple', note: 'Smriti, Mera Udhaar', tint: 'sage' }
        ]
      },
      {
        title: 'Web',
        items: [
          { name: 'HTML', icon: 'html5', iconSource: 'simple', note: 'Web', tint: 'peach' },
          { name: 'CSS', icon: 'css3', iconSource: 'simple', note: 'Web', tint: 'sage' },
          { name: 'JavaScript', icon: 'javascript', iconSource: 'simple', note: 'Web', tint: 'butter' },
          { name: 'React', icon: 'react', iconSource: 'simple', note: 'Smriti', tint: 'sage' },
          { name: 'Next.js', icon: 'nextdotjs', iconSource: 'simple', note: 'Smriti', tint: 'butter' },
          { name: 'Tailwind CSS', icon: 'tailwindcss', iconSource: 'simple', note: 'Smriti', tint: 'peach' },
          { name: 'Web Speech API', icon: 'mic', iconSource: 'lucide', note: 'Smriti', tint: 'sage' }
        ]
      },
      {
        title: 'Mobile',
        items: [
          { name: 'React Native', icon: 'react', iconSource: 'simple', note: 'Mera Udhaar', tint: 'sage' },
          { name: 'Expo', icon: 'expo', iconSource: 'simple', note: 'Mera Udhaar', tint: 'butter' }
        ]
      },
      {
        title: 'Data and cloud',
        items: [
          { name: 'Firebase', icon: 'firebase', iconSource: 'simple', note: 'Smriti', tint: 'butter' },
          { name: 'SQLite', icon: 'sqlite', iconSource: 'simple', note: 'Mera Udhaar', tint: 'sage' },
          { name: 'Google Drive API', icon: 'googledrive', iconSource: 'simple', note: 'Mera Udhaar', tint: 'peach' }
        ]
      },
      {
        title: 'Tools',
        items: [
          { name: 'EAS Build', icon: 'android', iconSource: 'simple', note: 'Mera Udhaar', tint: 'sage' },
          { name: 'Vercel', icon: 'vercel', iconSource: 'simple', note: 'Smriti', tint: 'butter' }
        ]
      }
    ]
  },

  creations: {
    heading: 'Creations',
    subtitle: 'Things I have built so far — open any card to read the full details',
    items: [
      {
        id: 'smriti',
        name: 'Smriti',
        label: 'A voice-first web app for cognitive care',
        frameType: 'browser',
        oneLine:
          'My team VISION and I built Smriti as a voice-first web app for cognitive care, designed to support elderly people with dementia.',
        codeUrl: 'https://github.com/adi12ranjan/Smriti',
        liveUrl: '', // Paste your Vercel URL here to show "Live demo" button automatically
        apkUrl: '',
        team: {
          name: 'Team VISION',
          leader: 'Aditya Ranjan',
          members: [
            'Virat Singh',
            'Tarun Goswami',
            'Puspa Yadab',
            'Zaira Shahid',
            'Ayekpam Athoisana Chanu'
          ]
        },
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
          'We put voice navigation, read-aloud in five languages, adaptive games, on-screen and spoken reminders, and a caregiver view inside one readable web app with larger text, high contrast, and dark mode options.',
        role: '',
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
         * Expected images in /public/screenshots/:
         *   smriti-home.png, smriti-activities.png, smriti-caregiver.png
         * Leave src empty ("") until those files exist so no broken image shows.
         */
        screenshots: [
          {
            id: 'home',
            tabLabel: 'Home',
            title: 'Orientation card & voice-first home',
            urlLabel: 'smriti / home',
            src: '', // set to '/screenshots/smriti-home.png' once added
            alt: 'Smriti home view showing day, date, and time orientation card with read-aloud languages'
          },
          {
            id: 'activities',
            tabLabel: 'Activities',
            title: 'Adaptive games & Mind Sprint',
            urlLabel: 'smriti / activities',
            src: '', // set to '/screenshots/smriti-activities.png' once added
            alt: 'Smriti activities view showing memory, focus, pattern, Mind Sprint, and Family Name Challenge'
          },
          {
            id: 'caregiver',
            tabLabel: 'Caregiver',
            title: 'Caregiver view & reminders',
            urlLabel: 'smriti / caregiver',
            src: '', // set to '/screenshots/smriti-caregiver.png' once added
            alt: 'Smriti caregiver view showing reminders, activity insights, family notes, and emergency contact'
          }
        ]
      },
      {
        id: 'mera-udhaar',
        name: 'Mera Udhaar',
        label: 'A digital credit ledger for shopkeepers',
        frameType: 'phone',
        oneLine:
          'An offline-first Android app that helps shopkeepers record customer credit, calculate amounts by weight and collect payments.',
        description:
          'It replaces the paper udhaar notebook with a simple, searchable list, so shopkeepers can track money customers owe and follow up with a call.',
        codeUrl: '', // Add GitHub URL to show "View code" button
        liveUrl: '',
        apkUrl: '', // Add APK download URL to show "Download APK" button
        tech: [
          { name: 'React Native', icon: 'react', iconSource: 'simple' },
          { name: 'Expo', icon: 'expo', iconSource: 'simple' },
          { name: 'TypeScript', icon: 'typescript', iconSource: 'simple' },
          { name: 'SQLite', icon: 'sqlite', iconSource: 'simple' },
          { name: 'Google Drive API', icon: 'googledrive', iconSource: 'simple' },
          { name: 'EAS Build', icon: 'android', iconSource: 'simple' }
        ],
        problem: '',
        solution: '',
        role: 'I came up with the idea after looking at how shopkeepers track credit in paper notebooks. I planned the features and design, built the app, tested it on my phone and released the Android APK.',
        features: [
          {
            title: 'Add, search, edit and delete customer credit records',
            description: 'Keep customer credit entries organised in one searchable list',
            icon: 'user-plus',
            tint: 'peach'
          },
          {
            title: 'Call a customer directly from the app',
            description: 'Follow up on payments with a single tap from the entry list',
            icon: 'phone',
            tint: 'sage'
          },
          {
            title: 'Calculate amounts from weight and minimum or maximum rate per kg, then mark them Paid or Later',
            description: 'Work out the total from weight and rate per kg and track payment status',
            icon: 'scale',
            tint: 'butter'
          },
          {
            title: 'Daily saved entries with totals for weight, received, pending and overall',
            description: 'Review saved daily totals without manual tallying',
            icon: 'calendar-days',
            tint: 'butter'
          },
          {
            title: 'Works offline, with data stored on the phone',
            description: 'All records stay available on the device without an internet connection',
            icon: 'wifi-off',
            tint: 'sage'
          },
          {
            title: 'Optional Google Drive backup and restore',
            description: 'Back up and restore ledger data using Google Drive when desired',
            icon: 'cloud',
            tint: 'peach'
          }
        ],
        /**
         * Drop real phone screenshots into /public/udhaar/ and set `src` below,
         * e.g. src: '/udhaar/home.png'
         */
        screenshots: [
          {
            id: 'udhaar-list',
            tabLabel: 'List',
            title: 'Customer credit list',
            src: '/udhaar/udhaar-list.jpeg',
            alt: 'Mera Udhaar customer credit list with search bar, edit mode toggle, amount owed, and call button'
          },
          {
            id: 'udhaar-add',
            tabLabel: 'Add',
            title: 'Add a new customer',
            src: '/udhaar/udhaar-add.jpeg',
            alt: 'Mera Udhaar new customer form with date, time, name, location, amount to pay, and phone number'
          },
          {
            id: 'udhaar-details',
            tabLabel: 'Details',
            title: 'Customer entry details',
            src: '/udhaar/udhaar-details.jpeg',
            alt: 'Mera Udhaar customer details view showing amount to pay, location, date, time, phone number, and call button'
          }
        ]
      },
      {
        id: 'coach',
        name: 'Coach',
        label: 'Coaching management web app',
        type: 'Progressive Web App (PWA)',
        frameType: 'browser',
        oneLine:
          'A progressive web app for coaching institutes to manage attendance, homework, fees and student alerts.',
        codeUrl: '',
        liveUrl: 'https://coach-pwa-qa.4adityaranjan.workers.dev/',
        apkUrl: '',
        tech: [],
        problem: '',
        solution: '',
        role: '',
        features: [
          {
            title: 'Attendance',
            description: 'Track and manage student attendance',
            icon: 'clipboard-check',
            tint: 'sage'
          },
          {
            title: 'Homework',
            description: 'Assign and follow up on homework',
            icon: 'book-open',
            tint: 'butter'
          },
          {
            title: 'Fees',
            description: 'Manage coaching fee records',
            icon: 'wallet',
            tint: 'peach'
          },
          {
            title: 'Student alerts',
            description: 'Share updates and alerts with students',
            icon: 'bell',
            tint: 'sage'
          }
        ],
        screenshots: [
          {
            id: 'coach-preview',
            tabLabel: 'Preview',
            title: 'Coach web app',
            urlLabel: 'coach / pwa',
            src: '',
            alt: 'Coach progressive web app screenshot placeholder'
          }
        ]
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
        message: 'Built Coach, a progressive web app for coaching institutes',
        detail:
          'A PWA to manage attendance, homework, fees, and student alerts.',
        meta: 'Progressive Web App (PWA)'
      },
      {
        tag: 'project',
        tone: 'butter',
        message: 'Built Mera Udhaar, an offline-first Android app',
        detail:
          'Built with React Native, Expo, TypeScript, SQLite, Google Drive API, and EAS Build for shopkeepers to track customer credit.',
        meta: 'Android app · Offline-first'
      },
      {
        tag: 'team project',
        tone: 'peach',
        message: 'My team VISION and I built Smriti, a voice-first web app for cognitive care',
        detail:
          'Built with Team VISION using Next.js, React, TypeScript, Tailwind CSS, Firebase, Web Speech API, and Vercel. The source code is up on GitHub.',
        meta: 'github.com/adi12ranjan/Smriti'
      },
      {
        tag: 'learning',
        tone: 'butter',
        message: 'Learned C++, Python, HTML, CSS, and JavaScript',
        detail:
          'Building web and mobile projects while practising core programming fundamentals.',
        meta: 'C++ · Python · HTML · CSS · JS'
      },
      {
        tag: 'start',
        tone: 'sage',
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

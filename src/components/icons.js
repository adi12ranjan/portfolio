import {
  siAndroid,
  siCplusplus,
  siExpo,
  siFirebase,
  siGithub,
  siGoogledrive,
  siHtml5,
  siCss3,
  siJavascript,
  siNextdotjs,
  siPython,
  siReact,
  siSqlite,
  siTailwindcss,
  siTypescript,
  siVercel
} from 'simple-icons';
import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  BellRing,
  BookOpen,
  CalendarClock,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Cloud,
  Code2,
  Contrast,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  HeartHandshake,
  Image,
  LayoutDashboard,
  Linkedin,
  Mail,
  Menu,
  Mic,
  Phone,
  Puzzle,
  Scale,
  Search,
  Send,
  ShieldCheck,
  SkipForward,
  Smartphone,
  Terminal,
  UserPlus,
  Users,
  Volume2,
  Wallet,
  WifiOff,
  Wrench,
  X,
  createElement
} from 'lucide';

const SIMPLE_ICONS = {
  android: siAndroid,
  cplusplus: siCplusplus,
  css3: siCss3,
  expo: siExpo,
  firebase: siFirebase,
  github: siGithub,
  googledrive: siGoogledrive,
  html5: siHtml5,
  javascript: siJavascript,
  nextdotjs: siNextdotjs,
  python: siPython,
  react: siReact,
  sqlite: siSqlite,
  tailwindcss: siTailwindcss,
  typescript: siTypescript,
  vercel: siVercel
};

const LUCIDE_ICONS = {
  'arrow-down-right': ArrowDownRight,
  'arrow-up-right': ArrowUpRight,
  bell: Bell,
  'bell-ring': BellRing,
  'book-open': BookOpen,
  'calendar-clock': CalendarClock,
  'calendar-days': CalendarDays,
  'chevron-down': ChevronDown,
  'chevron-up': ChevronUp,
  'clipboard-check': ClipboardCheck,
  cloud: Cloud,
  'code-2': Code2,
  contrast: Contrast,
  download: Download,
  'external-link': ExternalLink,
  'file-text': FileText,
  'git-branch': GitBranch,
  globe: Globe,
  'heart-handshake': HeartHandshake,
  image: Image,
  'layout-dashboard': LayoutDashboard,
  linkedin: Linkedin,
  mail: Mail,
  menu: Menu,
  mic: Mic,
  phone: Phone,
  puzzle: Puzzle,
  scale: Scale,
  search: Search,
  send: Send,
  'shield-check': ShieldCheck,
  'skip-forward': SkipForward,
  smartphone: Smartphone,
  terminal: Terminal,
  'user-plus': UserPlus,
  users: Users,
  'volume-2': Volume2,
  wallet: Wallet,
  'wifi-off': WifiOff,
  wrench: Wrench,
  x: X
};

/**
 * Returns an inline SVG string for either a Simple Icons brand logo or a Lucide UI icon.
 */
export function renderIcon(name, source = 'lucide', className = '') {
  const cls = className ? ` class="${className}"` : '';

  if (source === 'simple') {
    const icon = SIMPLE_ICONS[name];
    if (!icon) return '';
    return `<svg${cls} viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false"><path d="${icon.path}"></path></svg>`;
  }

  const lucideNode = LUCIDE_ICONS[name];
  if (!lucideNode) return '';
  const attrs = {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 24 24',
    width: 18,
    height: 18,
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': 1.5,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
    focusable: 'false'
  };
  if (className) attrs.class = className;
  const el = createElement(['svg', attrs, lucideNode]);
  return el.outerHTML;
}

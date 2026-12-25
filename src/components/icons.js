import {
  siCplusplus,
  siPython,
  siNextdotjs,
  siReact,
  siTypescript,
  siTailwindcss,
  siFirebase,
  siVercel,
  siGithub
} from 'simple-icons';
import {
  ArrowDownRight,
  ArrowUpRight,
  BellRing,
  CalendarClock,
  Code2,
  Contrast,
  ExternalLink,
  GitBranch,
  Globe,
  HeartHandshake,
  Image,
  Linkedin,
  Mail,
  Menu,
  Mic,
  Puzzle,
  Send,
  SkipForward,
  Terminal,
  Users,
  Volume2,
  X,
  createElement
} from 'lucide';

const SIMPLE_ICONS = {
  cplusplus: siCplusplus,
  python: siPython,
  nextdotjs: siNextdotjs,
  react: siReact,
  typescript: siTypescript,
  tailwindcss: siTailwindcss,
  firebase: siFirebase,
  vercel: siVercel,
  github: siGithub
};

const LUCIDE_ICONS = {
  'arrow-down-right': ArrowDownRight,
  'arrow-up-right': ArrowUpRight,
  'bell-ring': BellRing,
  'calendar-clock': CalendarClock,
  'code-2': Code2,
  contrast: Contrast,
  'external-link': ExternalLink,
  'git-branch': GitBranch,
  globe: Globe,
  'heart-handshake': HeartHandshake,
  image: Image,
  linkedin: Linkedin,
  mail: Mail,
  menu: Menu,
  mic: Mic,
  puzzle: Puzzle,
  send: Send,
  'skip-forward': SkipForward,
  terminal: Terminal,
  users: Users,
  'volume-2': Volume2,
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

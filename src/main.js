import './styles/tokens.css';
import './styles/base.css';
import './styles/intro.css';
import './styles/sections.css';
import './styles/terminal.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { PORTFOLIO } from './data.js';
import { escapeHtml, prefersReducedMotion } from './utils/helpers.js';
import { renderHeader, initHeader } from './components/header.js';
import { renderHero, initHeroTyper } from './components/hero.js';
import { renderAbout } from './components/about.js';
import { renderSkills } from './components/skills.js';
import { renderProject, initProjectTabs } from './components/project.js';
import { renderJourney } from './components/journey.js';
import { renderContact, initContactForm } from './components/contact.js';
import { runIntro } from './components/intro.js';
import { initMiniTerminal } from './components/miniTerminal.js';

// Automatically bundles src/assets/hero-nature.{jpg,jpeg,png,webp} if present
const heroAssets = import.meta.glob('./assets/hero-nature.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default'
});
const HERO_IMAGE_URL = Object.values(heroAssets)[0] || '';

gsap.registerPlugin(ScrollTrigger);

function renderFooter(profile) {
  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <span>${escapeHtml(profile.name)} · ${escapeHtml(profile.instituteShort)}</span>
        <span class="footer-credit">Hero photo: <a href="https://unsplash.com/photos/6J--NXulQCs" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;text-underline-offset:3px">Paul Jarvis</a></span>
        <button type="button" class="footer-trigger" id="footer-terminal-btn">
          <span>Terminal</span>
          <kbd class="kbd">\`</kbd>
        </button>
      </div>
    </footer>
  `;
}

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  function update() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

function initAnimations() {
  if (prefersReducedMotion()) return;

  gsap.from('.hero-reveal', {
    y: 12,
    opacity: 0,
    duration: 0.48,
    stagger: 0.06,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });

  document.querySelectorAll('.reveal').forEach((el) => {
    gsap.from(el, {
      y: 14,
      opacity: 0,
      duration: 0.46,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true
      }
    });
  });
}

function mountApp() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    ${renderHeader(PORTFOLIO.profile)}
    <main id="main-content">
      ${renderHero(PORTFOLIO.profile, PORTFOLIO.links, HERO_IMAGE_URL)}
      ${renderAbout(PORTFOLIO.about)}
      ${renderSkills(PORTFOLIO.skills)}
      ${renderProject(PORTFOLIO.featuredProject)}
      ${renderJourney(PORTFOLIO.journey)}
      ${renderContact(PORTFOLIO.contact, PORTFOLIO.links)}
    </main>
    ${renderFooter(PORTFOLIO.profile)}
  `;

  initHeader();
  initProjectTabs(PORTFOLIO.featuredProject);
  initContactForm(PORTFOLIO.contact);
  initMiniTerminal(PORTFOLIO);
  initScrollProgress();

  runIntro(PORTFOLIO.intro, () => {
    initHeroTyper(PORTFOLIO.profile.heroRotatingLines);
    initAnimations();
    ScrollTrigger.refresh();
  });
}

mountApp();

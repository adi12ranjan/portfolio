import { escapeHtml, highlightPythonLine, isFilled, prefersReducedMotion } from '../utils/helpers.js';
import { renderIcon } from './icons.js';

export function renderHero(profile, links, heroImageUrl = '') {
  const githubLink = isFilled(links.github)
    ? `<a class="hero-meta-link" href="${escapeHtml(links.github)}" target="_blank" rel="noopener noreferrer">github.com/adi12ranjan</a>`
    : '';

  const bgImg = heroImageUrl
    ? `<img class="hero-bg-img" src="${escapeHtml(heroImageUrl)}" alt="" aria-hidden="true" loading="eager" decoding="async" />`
    : '';

  return `
    <section id="top" class="hero-section" aria-label="Introduction">
      <div class="hero-backdrop" aria-hidden="true">${bgImg}</div>
      <div class="hero-scrim" aria-hidden="true"></div>

      <div class="container hero-content">
        <div class="hero-grid">
          <div class="hero-main">
            <h1 class="hero-name hero-reveal">${escapeHtml(profile.name)}</h1>

            <p class="hero-role hero-reveal">${escapeHtml(profile.roleLine)}</p>

            <div class="hero-typer-box hero-reveal" aria-live="polite">
              <span class="hero-typer-prefix">&gt;&gt;&gt;</span>
              <span class="hero-typer-line"><span class="hero-typer-text" id="hero-typer-text">${highlightPythonLine(profile.heroRotatingLines[0])}</span><span class="hero-caret" aria-hidden="true"></span></span>
            </div>

            <div class="hero-actions hero-reveal">
              <a href="#creations" class="btn btn-primary">
                <span>View projects</span>
                ${renderIcon('arrow-down-right', 'lucide')}
              </a>
              <a href="#contact" class="btn btn-secondary">
                <span>Contact</span>
                ${renderIcon('mail', 'lucide')}
              </a>
            </div>
          </div>

          <aside class="hero-aside hero-reveal" aria-label="Quick profile details">
            <p class="hero-tagline">${escapeHtml(profile.tagline)}</p>
            <ul class="hero-meta-list">
              <li class="hero-meta-row">
                <span class="hero-meta-key">College</span>
                <span class="hero-meta-val">${escapeHtml(profile.instituteFull)}</span>
              </li>
              <li class="hero-meta-row">
                <span class="hero-meta-key">Year</span>
                <span class="hero-meta-val">${escapeHtml(profile.year)}, B.Tech CSE</span>
              </li>
              <li class="hero-meta-row">
                <span class="hero-meta-key">Focus</span>
                <span class="hero-meta-val">Web &amp; Android apps · C++, Python</span>
              </li>
              ${
                githubLink
                  ? `<li class="hero-meta-row">
                      <span class="hero-meta-key">GitHub</span>
                      <span class="hero-meta-val">${githubLink}</span>
                    </li>`
                  : ''
              }
            </ul>
          </aside>
        </div>
      </div>
    </section>
  `;
}

/**
 * Cycles through Python print() lines with a calm typing/deleting effect.
 */
export function initHeroTyper(lines) {
  const el = document.getElementById('hero-typer-text');
  if (!el || !Array.isArray(lines) || lines.length === 0) return;

  if (prefersReducedMotion()) {
    el.innerHTML = highlightPythonLine(lines[0]);
    return;
  }

  let lineIndex = 0;
  let charIndex = lines[0].length;
  let deleting = true;
  let timerId = null;

  function tick() {
    const current = lines[lineIndex];

    if (deleting) {
      charIndex = Math.max(0, charIndex - 1);
      el.innerHTML = highlightPythonLine(current.slice(0, charIndex));

      if (charIndex === 0) {
        deleting = false;
        lineIndex = (lineIndex + 1) % lines.length;
        timerId = window.setTimeout(tick, 320);
      } else {
        timerId = window.setTimeout(tick, 24);
      }
    } else {
      charIndex = Math.min(current.length, charIndex + 1);
      el.innerHTML = highlightPythonLine(current.slice(0, charIndex));

      if (charIndex === current.length) {
        deleting = true;
        timerId = window.setTimeout(tick, 2200);
      } else {
        timerId = window.setTimeout(tick, 44);
      }
    }
  }

  timerId = window.setTimeout(tick, 2000);
  return () => window.clearTimeout(timerId);
}

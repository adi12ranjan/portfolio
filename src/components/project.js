import { escapeHtml, isFilled } from '../utils/helpers.js';
import { renderIcon } from './icons.js';

function renderSmritiPreview(id) {
  if (id === 'home') {
    const now = new Date();
    const timeStr = new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(now);
    const dateStr = new Intl.DateTimeFormat('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    }).format(now);

    return `
      <div class="smriti-ui" aria-label="Smriti home view preview">
        <div class="smriti-ui-head">
          <span class="smriti-ui-brand">Smriti</span>
          <span class="smriti-ui-pill">Voice ready</span>
        </div>

        <div class="smriti-home-grid">
          <div class="smriti-clock-card">
            <div class="smriti-clock-time">${escapeHtml(timeStr)}</div>
            <div class="smriti-clock-date">${escapeHtml(dateStr)}</div>
          </div>

          <div class="smriti-voice-card">
            <div>
              <h4 class="smriti-voice-title">Read aloud &amp; voice commands</h4>
              <p class="smriti-voice-desc">
                English voice navigation, plus read-aloud in five languages (Manipuri uses a Bengali voice).
              </p>
            </div>
            <div class="smriti-lang-tags">
              <span class="smriti-lang-tag">English</span>
              <span class="smriti-lang-tag">Hindi</span>
              <span class="smriti-lang-tag">Bengali</span>
              <span class="smriti-lang-tag">Assamese</span>
              <span class="smriti-lang-tag">Manipuri</span>
            </div>
          </div>
        </div>

        <div class="smriti-ui-foot">
          <span>Orientation card on the home screen</span>
          <span>Larger text · High contrast · Dark mode</span>
        </div>
      </div>
    `;
  }

  if (id === 'activities') {
    return `
      <div class="smriti-ui" aria-label="Smriti activities view preview">
        <div class="smriti-ui-head">
          <span class="smriti-ui-brand">Activities</span>
          <span class="smriti-ui-pill smriti-ui-pill--peach">Adapts to accuracy</span>
        </div>

        <div class="smriti-mod-grid">
          <div class="smriti-mod-card smriti-mod-card--peach">
            <h4 class="smriti-mod-title">Mind Sprint</h4>
            <p class="smriti-mod-sub">Picture recall challenge</p>
          </div>
          <div class="smriti-mod-card smriti-mod-card--butter">
            <h4 class="smriti-mod-title">Family Name Challenge</h4>
            <p class="smriti-mod-sub">Uses familiar family photos</p>
          </div>
          <div class="smriti-mod-card">
            <h4 class="smriti-mod-title">Memory &amp; Focus</h4>
            <p class="smriti-mod-sub">Gentle games that adjust difficulty</p>
          </div>
          <div class="smriti-mod-card">
            <h4 class="smriti-mod-title">Pattern games</h4>
            <p class="smriti-mod-sub">Clear prompts with read-aloud support</p>
          </div>
        </div>

        <div class="smriti-ui-foot">
          <span>No scores fabricated — structure preview</span>
          <span>Readable buttons &amp; spacing</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="smriti-ui" aria-label="Smriti caregiver view preview">
      <div class="smriti-ui-head">
        <span class="smriti-ui-brand">Caregiver view</span>
        <span class="smriti-ui-pill">Alerts while app is open</span>
      </div>

      <div class="smriti-care-list">
        <div class="smriti-care-row">
          <span class="smriti-care-left">
            <span class="smriti-care-dot smriti-care-dot--peach"></span>
            <span>Reminders</span>
          </span>
          <span class="smriti-care-meta">On-screen &amp; spoken alerts</span>
        </div>
        <div class="smriti-care-row">
          <span class="smriti-care-left">
            <span class="smriti-care-dot"></span>
            <span>Activity insights</span>
          </span>
          <span class="smriti-care-meta">Simple session overview</span>
        </div>
        <div class="smriti-care-row">
          <span class="smriti-care-left">
            <span class="smriti-care-dot smriti-care-dot--butter"></span>
            <span>Family notes</span>
          </span>
          <span class="smriti-care-meta">Shared notes for caregivers</span>
        </div>
        <div class="smriti-care-row">
          <span class="smriti-care-left">
            <span class="smriti-care-dot smriti-care-dot--peach"></span>
            <span>Emergency contact</span>
          </span>
          <span class="smriti-care-meta">Quick to find when needed</span>
        </div>
      </div>

      <div class="smriti-ui-foot">
        <span>Structure preview of the caregiver view</span>
        <span>Built with Firebase &amp; Next.js</span>
      </div>
    </div>
  `;
}

export function renderProject(project) {
  const hasLive = isFilled(project.liveUrl);
  const hasCode = isFilled(project.codeUrl);
  const shots = project.screenshots;

  const techPills = project.tech
    .map(
      (t) => `
        <span class="tech-pill">
          ${renderIcon(t.icon, t.iconSource)}
          <span>${escapeHtml(t.name)}</span>
        </span>
      `
    )
    .join('');

  const tabsMarkup = shots
    .map(
      (shot, idx) => `
        <button
          type="button"
          class="showcase-tab"
          role="tab"
          id="smriti-tab-${escapeHtml(shot.id)}"
          aria-selected="${idx === 0 ? 'true' : 'false'}"
          aria-controls="smriti-panel"
          data-shot-id="${escapeHtml(shot.id)}"
        >
          ${escapeHtml(shot.tabLabel || shot.title)}
        </button>
      `
    )
    .join('');

  const featureItems = project.features
    .map(
      (feat) => `
        <li class="feature-item reveal">
          <div class="icon-tile icon-tile--${escapeHtml(feat.tint || 'sage')}">
            ${renderIcon(feat.icon, 'lucide')}
          </div>
          <div>
            <h4 class="feature-title">${escapeHtml(feat.title)}</h4>
            <p class="feature-desc">${escapeHtml(feat.description)}</p>
          </div>
        </li>
      `
    )
    .join('');

  const firstShot = shots[0];
  const initialBody = isFilled(firstShot.src)
    ? `<img src="${escapeHtml(firstShot.src)}" alt="${escapeHtml(firstShot.alt)}" />`
    : renderSmritiPreview(firstShot.id);

  return `
    <section id="smriti" class="section" aria-labelledby="smriti-heading">
      <div class="container">
        <div class="smriti-stage reveal">
          <div class="project-hero">
            <div>
              <p class="eyebrow">
                <span class="eyebrow-dot" aria-hidden="true"></span>
                ${escapeHtml(project.label)}
              </p>
              <h2 class="project-name" id="smriti-heading">${escapeHtml(project.name)}</h2>
              <p class="project-tagline">${escapeHtml(project.tagline)}</p>
            </div>

            <div class="project-actions">
              ${
                hasLive
                  ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                      <span>Live demo</span>
                      ${renderIcon('external-link', 'lucide')}
                    </a>`
                  : ''
              }
              ${
                hasCode
                  ? `<a href="${escapeHtml(project.codeUrl)}" target="_blank" rel="noopener noreferrer" class="btn ${hasLive ? 'btn-secondary' : 'btn-primary'}">
                      ${renderIcon('github', 'simple')}
                      <span>View code</span>
                    </a>`
                  : ''
              }
            </div>
          </div>

          <div class="project-tech-row" aria-label="Smriti technologies">
            ${techPills}
          </div>

          <div class="showcase-wrap">
            <div class="showcase-bar">
              <div class="showcase-tabs" role="tablist" aria-label="Smriti screen views">
                ${tabsMarkup}
              </div>
              <span class="showcase-note" id="smriti-caption">
                ${escapeHtml(firstShot.title)} · UI preview
              </span>
            </div>

            <div class="large-browser">
              <div class="browser-chrome">
                <div class="browser-dots" aria-hidden="true">
                  <span class="browser-dot browser-dot--peach"></span>
                  <span class="browser-dot browser-dot--butter"></span>
                  <span class="browser-dot"></span>
                </div>
                <div class="browser-url" id="smriti-url">${escapeHtml(firstShot.urlLabel)}</div>
              </div>
              <div
                class="large-browser-viewport"
                id="smriti-panel"
                role="tabpanel"
                aria-labelledby="smriti-tab-${escapeHtml(firstShot.id)}"
              >
                ${initialBody}
              </div>
            </div>
          </div>

          <div class="project-story">
            <div class="story-card">
              <h3 class="story-label">Why I built it</h3>
              <p>${escapeHtml(project.problem)}</p>
            </div>
            <div class="story-card story-card--sage">
              <h3 class="story-label">What I built</h3>
              <p>${escapeHtml(project.solution)}</p>
            </div>
          </div>

          <h3 class="project-subhead">
            <span>What's inside Smriti</span>
            <span class="project-subhead-note">${project.features.length} features</span>
          </h3>
          <ul class="features-list">${featureItems}</ul>
        </div>
      </div>
    </section>
  `;
}

export function initProjectTabs(project) {
  const tabs = Array.from(document.querySelectorAll('.showcase-tab'));
  const panel = document.getElementById('smriti-panel');
  const urlEl = document.getElementById('smriti-url');
  const captionEl = document.getElementById('smriti-caption');
  if (!tabs.length || !panel) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.getAttribute('data-shot-id');
      const shot = project.screenshots.find((s) => s.id === id);
      if (!shot) return;

      tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      panel.setAttribute('aria-labelledby', tab.id);
      if (urlEl) urlEl.textContent = shot.urlLabel;
      if (captionEl) {
        captionEl.textContent = isFilled(shot.src) ? shot.title : `${shot.title} · UI preview`;
      }
      panel.innerHTML = isFilled(shot.src)
        ? `<img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.alt)}" />`
        : renderSmritiPreview(shot.id);
    });
  });
}

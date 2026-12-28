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
          <span>Structure preview</span>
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

function renderCardThumbnail(item) {
  const firstShot = item.screenshots?.[0];

  if (item.frameType === 'phone') {
    const shots = item.screenshots || [];
    const firstShot = shots[0];
    const hasImg = firstShot && isFilled(firstShot.src);
    const hasMultiple = shots.length > 1;
    const switcher = hasMultiple
      ? `<div class="phone-tabs" role="tablist" aria-label="${escapeHtml(item.name)} screenshots">
          ${shots
            .map(
              (shot, idx) => `
                <button
                  type="button"
                  class="phone-tab"
                  role="tab"
                  aria-selected="${idx === 0 ? 'true' : 'false'}"
                  data-phone-project="${escapeHtml(item.id)}"
                  data-phone-src="${escapeHtml(shot.src)}"
                  data-phone-alt="${escapeHtml(shot.alt)}"
                  data-phone-title="${escapeHtml(shot.title)}"
                >
                  ${escapeHtml(shot.tabLabel || shot.title)}
                </button>
              `
            )
            .join('')}
        </div>`
      : '';

    return `
      <div class="creation-media creation-media--phone">
        <div class="phone-frame">
          <div class="phone-notch" aria-hidden="true"></div>
          <div class="phone-screen">
            ${
              hasImg
                ? `<img class="phone-active-img" data-phone-img="${escapeHtml(item.id)}" src="${escapeHtml(firstShot.src)}" alt="${escapeHtml(firstShot.alt)}" loading="lazy" />`
                : `
                  <div class="phone-placeholder">
                    <div class="icon-tile icon-tile--sage">${renderIcon('smartphone', 'lucide')}</div>
                    <span class="phone-placeholder-title">Screenshot placeholder</span>
                    <span class="phone-placeholder-sub">Add app images in <code>/public/udhaar/</code></span>
                  </div>
                `
            }
          </div>
          <div class="phone-home-bar" aria-hidden="true"></div>
        </div>
        ${switcher}
      </div>
    `;
  }

  const hasImg = firstShot && isFilled(firstShot.src);
  const now = new Date();
  const timeStr = new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).format(now);
  const dateStr = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  }).format(now);

  return `
    <div class="creation-media creation-media--browser">
      <div class="mini-browser">
        <div class="mini-browser-chrome">
          <div class="browser-dots" aria-hidden="true">
            <span class="browser-dot browser-dot--peach"></span>
            <span class="browser-dot browser-dot--butter"></span>
            <span class="browser-dot"></span>
          </div>
          <div class="mini-browser-url">${escapeHtml(firstShot?.urlLabel || item.name.toLowerCase())}</div>
        </div>
        <div class="mini-browser-body">
          ${
            hasImg
              ? `<img src="${escapeHtml(firstShot.src)}" alt="${escapeHtml(firstShot.alt)}" loading="lazy" />`
              : item.id === 'smriti'
                ? `
                <div class="mini-smriti-preview">
                  <div class="mini-smriti-top">
                    <span class="mini-smriti-brand">Smriti</span>
                    <span class="smriti-ui-pill">Voice ready</span>
                  </div>
                  <div class="mini-smriti-clock">
                    <span class="mini-smriti-time">${escapeHtml(timeStr)}</span>
                    <span class="mini-smriti-date">${escapeHtml(dateStr)}</span>
                  </div>
                  <div class="mini-smriti-langs">EN · HI · BN · AS · MNI</div>
                </div>
              `
                : `
                <div class="browser-placeholder-box">
                  <div class="icon-tile icon-tile--butter">${renderIcon('layout-dashboard', 'lucide')}</div>
                  <span class="phone-placeholder-title">Screenshot placeholder</span>
                  <span class="phone-placeholder-sub">${escapeHtml(item.type || item.label)}</span>
                </div>
              `
          }
        </div>
      </div>
    </div>
  `;
}

function renderActionLinks(item) {
  const buttons = [];

  if (isFilled(item.liveUrl)) {
    buttons.push(`
      <a href="${escapeHtml(item.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary creation-link-btn">
        <span>Live demo</span>
        ${renderIcon('external-link', 'lucide')}
      </a>
    `);
  }

  if (isFilled(item.codeUrl)) {
    buttons.push(`
      <a href="${escapeHtml(item.codeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary creation-link-btn">
        ${renderIcon('github', 'simple')}
        <span>View code</span>
      </a>
    `);
  }

  if (isFilled(item.apkUrl)) {
    buttons.push(`
      <a href="${escapeHtml(item.apkUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary creation-link-btn">
        ${renderIcon('download', 'lucide')}
        <span>Download APK</span>
      </a>
    `);
  }

  return buttons.join('');
}

function renderExpandedDetails(item) {
  const featureItems = item.features
    .map(
      (feat) => `
        <li class="feature-item">
          <div class="icon-tile icon-tile--${escapeHtml(feat.tint || 'sage')}">
            ${renderIcon(feat.icon, 'lucide')}
          </div>
          <div>
            <h5 class="feature-title">${escapeHtml(feat.title)}</h5>
            <p class="feature-desc">${escapeHtml(feat.description)}</p>
          </div>
        </li>
      `
    )
    .join('');

  if (item.frameType === 'browser' && item.screenshots?.length > 1) {
    const firstShot = item.screenshots[0];
    const tabsMarkup = item.screenshots
      .map(
        (shot, idx) => `
          <button
            type="button"
            class="showcase-tab"
            role="tab"
            id="${escapeHtml(item.id)}-tab-${escapeHtml(shot.id)}"
            aria-selected="${idx === 0 ? 'true' : 'false'}"
            aria-controls="${escapeHtml(item.id)}-panel"
            data-project-id="${escapeHtml(item.id)}"
            data-shot-id="${escapeHtml(shot.id)}"
          >
            ${escapeHtml(shot.tabLabel || shot.title)}
          </button>
        `
      )
      .join('');

    const initialBody = isFilled(firstShot.src)
      ? `<img src="${escapeHtml(firstShot.src)}" alt="${escapeHtml(firstShot.alt)}" />`
      : renderSmritiPreview(firstShot.id);

    return `
      <div class="showcase-wrap">
        <div class="showcase-bar">
          <div class="showcase-tabs" role="tablist" aria-label="${escapeHtml(item.name)} screen views">
            ${tabsMarkup}
          </div>
          <span class="showcase-note" id="${escapeHtml(item.id)}-caption">
            ${escapeHtml(firstShot.title)}${isFilled(firstShot.src) ? '' : ' · UI preview'}
          </span>
        </div>

        <div class="large-browser">
          <div class="browser-chrome">
            <div class="browser-dots" aria-hidden="true">
              <span class="browser-dot browser-dot--peach"></span>
              <span class="browser-dot browser-dot--butter"></span>
              <span class="browser-dot"></span>
            </div>
            <div class="browser-url" id="${escapeHtml(item.id)}-url">${escapeHtml(firstShot.urlLabel || '')}</div>
          </div>
          <div
            class="large-browser-viewport"
            id="${escapeHtml(item.id)}-panel"
            role="tabpanel"
            aria-labelledby="${escapeHtml(item.id)}-tab-${escapeHtml(firstShot.id)}"
          >
            ${initialBody}
          </div>
        </div>
      </div>

      ${
        item.problem || item.solution
          ? `<div class="project-story">
              ${
                item.problem
                  ? `<div class="story-card">
                      <h4 class="story-label">${item.team ? 'Why we built it' : 'Why I built it'}</h4>
                      <p>${escapeHtml(item.problem)}</p>
                    </div>`
                  : ''
              }
              ${
                item.solution
                  ? `<div class="story-card story-card--sage">
                      <h4 class="story-label">${item.team ? 'What we built' : 'What I built'}</h4>
                      <p>${escapeHtml(item.solution)}</p>
                    </div>`
                  : ''
              }
            </div>`
          : ''
      }

      ${
        item.team
          ? `<div class="team-card">
              <div class="team-card-head">
                <h4 class="story-label">${escapeHtml(item.team.name)}</h4>
                <span class="team-card-sub">Team project</span>
              </div>
              <div class="team-row">
                <span class="team-role-label">Team leader</span>
                <div class="team-chips">
                  <span class="team-chip team-chip--leader">${escapeHtml(item.team.leader)}</span>
                </div>
              </div>
              <div class="team-row">
                <span class="team-role-label">Members</span>
                <div class="team-chips">
                  ${item.team.members
                    .map((member) => `<span class="team-chip">${escapeHtml(member)}</span>`)
                    .join('')}
                </div>
              </div>
            </div>`
          : ''
      }

      <h4 class="project-subhead">
        <span>All features</span>
        <span class="project-subhead-note">${item.features.length} features</span>
      </h4>
      <ul class="features-list">${featureItems}</ul>
    `;
  }

  if (item.frameType === 'browser' && (!item.screenshots || item.screenshots.length <= 1)) {
    const shot = item.screenshots?.[0];
    const hasImg = shot && isFilled(shot.src);
    return `
      <div class="coach-detail-top">
        <div class="large-browser">
          <div class="browser-chrome">
            <div class="browser-dots" aria-hidden="true">
              <span class="browser-dot browser-dot--peach"></span>
              <span class="browser-dot browser-dot--butter"></span>
              <span class="browser-dot"></span>
            </div>
            <div class="browser-url">${escapeHtml(shot?.urlLabel || item.name.toLowerCase())}</div>
          </div>
          <div class="large-browser-viewport large-browser-viewport--placeholder">
            ${
              hasImg
                ? `<img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.alt)}" />`
                : `
                  <div class="browser-placeholder-box browser-placeholder-box--lg">
                    <div class="icon-tile icon-tile--butter">${renderIcon('layout-dashboard', 'lucide')}</div>
                    <span class="phone-placeholder-title">Screenshot placeholder</span>
                    <span class="phone-placeholder-sub">${escapeHtml(item.type || item.label)}</span>
                  </div>
                `
            }
          </div>
        </div>
      </div>

      <h4 class="project-subhead">
        <span>All features</span>
        <span class="project-subhead-note">${item.features.length} features</span>
      </h4>
      <ul class="features-list">${featureItems}</ul>
    `;
  }

  // Phone-app expanded details (e.g., Mera Udhaar)
  const shots = item.screenshots || [];
  const firstPhoneShot = shots[0];
  const hasMultiplePhone = shots.length > 1;
  const shotsHtml = firstPhoneShot
    ? `
      <div class="udhaar-gallery">
        <div class="phone-frame phone-frame--detail">
          <div class="phone-notch" aria-hidden="true"></div>
          <div class="phone-screen">
            ${
              isFilled(firstPhoneShot.src)
                ? `<img class="phone-active-img" data-phone-img="${escapeHtml(item.id)}-detail" src="${escapeHtml(firstPhoneShot.src)}" alt="${escapeHtml(firstPhoneShot.alt)}" loading="lazy" />`
                : `
                  <div class="phone-placeholder">
                    <div class="icon-tile icon-tile--peach">${renderIcon('smartphone', 'lucide')}</div>
                    <span class="phone-placeholder-title">${escapeHtml(firstPhoneShot.title || 'App screen')}</span>
                    <span class="phone-placeholder-sub">Add screenshots to <code>/public/udhaar/</code></span>
                  </div>
                `
            }
          </div>
          <div class="phone-home-bar" aria-hidden="true"></div>
        </div>
        ${
          hasMultiplePhone
            ? `<div class="phone-tabs" role="tablist" aria-label="${escapeHtml(item.name)} detail screenshots">
                ${shots
                  .map(
                    (shot, idx) => `
                      <button
                        type="button"
                        class="phone-tab"
                        role="tab"
                        aria-selected="${idx === 0 ? 'true' : 'false'}"
                        data-phone-project="${escapeHtml(item.id)}-detail"
                        data-phone-src="${escapeHtml(shot.src)}"
                        data-phone-alt="${escapeHtml(shot.alt)}"
                        data-phone-title="${escapeHtml(shot.title)}"
                      >
                        ${escapeHtml(shot.tabLabel || shot.title)}
                      </button>
                    `
                  )
                  .join('')}
              </div>`
            : ''
        }
        <span class="phone-shot-caption" data-phone-caption="${escapeHtml(item.id)}-detail">${escapeHtml(firstPhoneShot.title || '')}</span>
      </div>
    `
    : '';

  return `
    <div class="udhaar-detail-top">
      <div class="udhaar-detail-copy">
        ${
          item.description
            ? `<div class="story-card">
                <h4 class="story-label">About the app</h4>
                <p>${escapeHtml(item.description)}</p>
              </div>`
            : ''
        }
        ${
          item.role
            ? `<div class="story-card story-card--sage">
                <h4 class="story-label">My role</h4>
                <p>${escapeHtml(item.role)}</p>
              </div>`
            : ''
        }
      </div>

      ${shotsHtml ? `<div class="udhaar-shots-wrap">${shotsHtml}</div>` : ''}
    </div>

    <h4 class="project-subhead">
      <span>All features</span>
      <span class="project-subhead-note">${item.features.length} features</span>
    </h4>
    <ul class="features-list">${featureItems}</ul>
  `;
}

function renderCreationCard(item) {
  const previewFeatures = item.features.slice(0, 3);
  const techList = Array.isArray(item.tech) ? item.tech : [];
  const techPills = techList
    .map(
      (t) => `
        <span class="tech-pill">
          ${renderIcon(t.icon, t.iconSource)}
          <span>${escapeHtml(t.name)}</span>
        </span>
      `
    )
    .join('');

  const keyFeaturesMarkup = previewFeatures
    .map(
      (feat) => `
        <li class="creation-key-item">
          <span class="creation-key-dot creation-key-dot--${escapeHtml(feat.tint || 'sage')}" aria-hidden="true"></span>
          <span>${escapeHtml(feat.title)}</span>
        </li>
      `
    )
    .join('');

  const actionLinks = renderActionLinks(item);

  return `
    <article class="creation-card reveal" id="creation-${escapeHtml(item.id)}" data-creation-id="${escapeHtml(item.id)}">
      <div class="creation-card-top">
        ${renderCardThumbnail(item)}

        <div class="creation-summary">
          <div class="creation-meta-row">
            <span class="creation-label">${escapeHtml(item.label)}</span>
            ${item.type ? `<span class="creation-type-pill">${escapeHtml(item.type)}</span>` : ''}
          </div>
          <h3 class="creation-name">${escapeHtml(item.name)}</h3>
          <p class="creation-oneline">${escapeHtml(item.oneLine)}</p>

          ${
            techPills
              ? `<div class="creation-tech-row" aria-label="${escapeHtml(item.name)} technologies">
                  ${techPills}
                </div>`
              : ''
          }

          <ul class="creation-key-list" aria-label="Key features of ${escapeHtml(item.name)}">
            ${keyFeaturesMarkup}
          </ul>

          <div class="creation-actions">
            <button
              type="button"
              class="btn btn-primary creation-toggle"
              data-toggle-id="${escapeHtml(item.id)}"
              aria-expanded="false"
              aria-controls="details-${escapeHtml(item.id)}"
            >
              <span class="creation-toggle-text">View details</span>
              ${renderIcon('chevron-down', 'lucide', 'creation-toggle-icon')}
            </button>
            ${actionLinks}
          </div>
        </div>
      </div>

      <div class="creation-details" id="details-${escapeHtml(item.id)}" hidden>
        <div class="creation-details-inner">
          ${renderExpandedDetails(item)}
        </div>
      </div>
    </article>
  `;
}

export function renderCreations(creations) {
  const cards = creations.items.map((item) => renderCreationCard(item)).join('');

  return `
    <section id="creations" class="section" aria-labelledby="creations-heading">
      <div class="container">
        <div class="section-header reveal">
          <div>
            <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>Creations</p>
            <h2 class="section-title" id="creations-heading">${escapeHtml(creations.heading)}</h2>
          </div>
          <p class="section-subtitle">${escapeHtml(creations.subtitle)}</p>
        </div>

        <div class="creations-grid">
          ${cards}
        </div>
      </div>
    </section>
  `;
}

export function initCreations(creations) {
  // Expand / collapse details toggles
  document.querySelectorAll('.creation-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-toggle-id');
      const card = document.getElementById(`creation-${id}`);
      const details = document.getElementById(`details-${id}`);
      const label = btn.querySelector('.creation-toggle-text');
      const icon = btn.querySelector('.creation-toggle-icon');
      if (!card || !details || !label) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const nextExpanded = !isExpanded;

      btn.setAttribute('aria-expanded', String(nextExpanded));
      details.hidden = !nextExpanded;
      card.classList.toggle('is-expanded', nextExpanded);
      label.textContent = nextExpanded ? 'Hide details' : 'View details';
      if (icon) {
        icon.outerHTML = renderIcon(
          nextExpanded ? 'chevron-up' : 'chevron-down',
          'lucide',
          'creation-toggle-icon'
        );
      }

      if (nextExpanded) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  // Showcase tabs inside expanded Smriti card
  document.querySelectorAll('.showcase-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const projectId = tab.getAttribute('data-project-id');
      const shotId = tab.getAttribute('data-shot-id');
      const project = creations.items.find((p) => p.id === projectId);
      const shot = project?.screenshots?.find((s) => s.id === shotId);
      if (!project || !shot) return;

      const siblings = document.querySelectorAll(`.showcase-tab[data-project-id="${projectId}"]`);
      const panel = document.getElementById(`${projectId}-panel`);
      const urlEl = document.getElementById(`${projectId}-url`);
      const captionEl = document.getElementById(`${projectId}-caption`);

      siblings.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      if (panel) {
        panel.setAttribute('aria-labelledby', tab.id);
        panel.innerHTML = isFilled(shot.src)
          ? `<img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.alt)}" />`
          : renderSmritiPreview(shot.id);
      }
      if (urlEl) urlEl.textContent = shot.urlLabel || '';
      if (captionEl) {
        captionEl.textContent = isFilled(shot.src) ? shot.title : `${shot.title} · UI preview`;
      }
    });
  });

  // Phone screenshot switchers (Mera Udhaar card + expanded gallery)
  document.querySelectorAll('.phone-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const group = tab.getAttribute('data-phone-project');
      const src = tab.getAttribute('data-phone-src');
      const alt = tab.getAttribute('data-phone-alt') || '';
      const title = tab.getAttribute('data-phone-title') || '';
      if (!group || !src) return;

      document
        .querySelectorAll(`.phone-tab[data-phone-project="${group}"]`)
        .forEach((btn) => btn.setAttribute('aria-selected', String(btn === tab)));

      const img = document.querySelector(`[data-phone-img="${group}"]`);
      if (img) {
        img.setAttribute('src', src);
        img.setAttribute('alt', alt);
      }

      const cap = document.querySelector(`[data-phone-caption="${group}"]`);
      if (cap) {
        cap.textContent = title;
      }
    });
  });
}

import { escapeHtml } from '../utils/helpers.js';
import { renderIcon } from './icons.js';

export function renderSkills(skills) {
  const groups = skills.groups || [];
  const groupCards = groups
    .map((group) => {
      const tiles = group.items
        .map(
          (item) => `
            <li class="skill-tile">
              <span class="icon-tile icon-tile--${escapeHtml(item.tint || 'sage')} skill-tile-icon">
                ${renderIcon(item.icon, item.iconSource)}
              </span>
              <div class="skill-tile-text">
                <span class="skill-tile-name">${escapeHtml(item.name)}</span>
                ${item.note ? `<span class="skill-tile-note">${escapeHtml(item.note)}</span>` : ''}
              </div>
            </li>
          `
        )
        .join('');

      const wideClass = group.items.length >= 5 ? ' skills-group-card--wide' : '';

      return `
        <div class="tactile-card skills-group-card${wideClass} reveal">
          <h3 class="skills-zone-label">${escapeHtml(group.title)}</h3>
          <ul class="skills-tile-grid">${tiles}</ul>
        </div>
      `;
    })
    .join('');

  return `
    <section id="skills" class="section" aria-labelledby="skills-heading">
      <div class="container">
        <div class="section-header reveal">
          <div>
            <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>Skills</p>
            <h2 class="section-title" id="skills-heading">${escapeHtml(skills.heading)}</h2>
          </div>
          <p class="section-subtitle">${escapeHtml(skills.subtitle)}</p>
        </div>

        <div class="skills-groups-grid">
          ${groupCards}
        </div>
      </div>
    </section>
  `;
}

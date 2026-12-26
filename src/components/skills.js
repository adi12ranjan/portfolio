import { escapeHtml } from '../utils/helpers.js';
import { renderIcon } from './icons.js';

export function renderSkills(skills) {
  const coreRows = skills.core
    .map(
      (skill) => `
        <li class="skill-core-row">
          <div class="icon-tile icon-tile--${escapeHtml(skill.tint || 'sage')}">
            ${renderIcon(skill.icon, skill.iconSource)}
          </div>
          <div>
            <h3 class="skill-core-name">${escapeHtml(skill.name)}</h3>
            <p class="skill-core-note">${escapeHtml(skill.note)}</p>
          </div>
        </li>
      `
    )
    .join('');

  const stackChips = skills.projectStack
    .map(
      (tool) => `
        <span class="skill-chip">
          ${renderIcon(tool.icon, tool.iconSource)}
          <span>${escapeHtml(tool.name)}</span>
        </span>
      `
    )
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

        <div class="skills-bento">
          <div class="tactile-card skills-core-card reveal">
            <h3 class="skills-zone-label">Core skills</h3>
            <ul class="skills-core-list">${coreRows}</ul>
          </div>

          <div class="skills-stack-panel reveal">
            <div>
              <h3 class="skills-zone-label">${escapeHtml(skills.projectStackNote)}</h3>
              <p class="skills-stack-copy">
                Tools my team VISION and I used while building Smriti, from frontend to hosting
              </p>
            </div>
            <div class="skills-chip-wrap">${stackChips}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

import { escapeHtml } from '../utils/helpers.js';

export function renderJourney(journey) {
  const items = journey.commits
    .map(
      (item) => `
        <li class="journey-item reveal">
          <div class="journey-rail" aria-hidden="true">
            <span class="journey-dot journey-dot--${escapeHtml(item.tone || 'sage')}"></span>
          </div>
          <div>
            <span class="journey-tag journey-tag--${escapeHtml(item.tone || 'sage')}">${escapeHtml(item.tag)}</span>
            <h3 class="journey-message">${escapeHtml(item.message)}</h3>
            <p class="journey-detail">${escapeHtml(item.detail)}</p>
            <span class="journey-meta">${escapeHtml(item.meta)}</span>
          </div>
        </li>
      `
    )
    .join('');

  return `
    <section id="journey" class="section" aria-labelledby="journey-heading">
      <div class="container">
        <div class="journey-grid">
          <div class="reveal">
            <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>Journey</p>
            <h2 class="section-title" id="journey-heading">${escapeHtml(journey.heading)}</h2>
            <p class="section-subtitle" style="margin-top:12px;text-align:left;justify-self:start">
              ${escapeHtml(journey.subtitle)}
            </p>
          </div>

          <ol class="journey-list">${items}</ol>
        </div>
      </div>
    </section>
  `;
}

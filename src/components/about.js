import { escapeHtml, highlightPythonLine } from '../utils/helpers.js';

export function renderAbout(about) {
  const codeLines = about.pythonLines
    .map(
      (line, idx) =>
        `<div class="code-line"><span class="code-ln">${idx + 1}</span><span>${highlightPythonLine(line)}</span></div>`
    )
    .join('');

  const paragraphs = about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');

  return `
    <section id="about" class="section" aria-labelledby="about-heading">
      <div class="container">
        <div class="about-panel reveal">
          <div class="about-grid">
            <div class="about-plain">
              <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>About</p>
              <h2 class="about-plain-title" id="about-heading">${escapeHtml(about.plainTitle)}</h2>
              ${paragraphs}
            </div>

            <div class="code-card">
              <div class="code-card-header">
                <span>${escapeHtml(about.filename)}</span>
                <span class="code-card-lang">Python</span>
              </div>
              <pre class="code-card-body" aria-label="Python class describing Aditya Ranjan"><code>${codeLines}</code></pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

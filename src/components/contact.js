import { escapeHtml, isFilled } from '../utils/helpers.js';
import { renderIcon } from './icons.js';

export function renderContact(contact, links) {
  const hasFormspree = isFilled(contact.formspreeId);
  const socialTiles = [];

  if (isFilled(links.github)) {
    const label = links.github.replace(/^https?:\/\//, '');
    socialTiles.push(`
      <a href="${escapeHtml(links.github)}" target="_blank" rel="noopener noreferrer" class="social-tile">
        <div class="social-tile-left">
          <div class="icon-tile icon-tile--sage">${renderIcon('github', 'simple')}</div>
          <div style="min-width:0">
            <span class="social-label">GitHub</span>
            <span class="social-handle">${escapeHtml(label)}</span>
          </div>
        </div>
        ${renderIcon('arrow-up-right', 'lucide', 'social-arrow')}
      </a>
    `);
  }

  if (isFilled(links.linkedin)) {
    const label = links.linkedin.replace(/^https?:\/\//, '');
    socialTiles.push(`
      <a href="${escapeHtml(links.linkedin)}" target="_blank" rel="noopener noreferrer" class="social-tile">
        <div class="social-tile-left">
          <div class="icon-tile icon-tile--butter">${renderIcon('linkedin', 'lucide')}</div>
          <div style="min-width:0">
            <span class="social-label">LinkedIn</span>
            <span class="social-handle">${escapeHtml(label)}</span>
          </div>
        </div>
        ${renderIcon('arrow-up-right', 'lucide', 'social-arrow')}
      </a>
    `);
  }

  if (isFilled(links.email)) {
    socialTiles.push(`
      <a href="mailto:${escapeHtml(links.email)}" class="social-tile">
        <div class="social-tile-left">
          <div class="icon-tile icon-tile--peach">${renderIcon('mail', 'lucide')}</div>
          <div style="min-width:0">
            <span class="social-label">Email</span>
            <span class="social-handle">${escapeHtml(links.email)}</span>
          </div>
        </div>
        ${renderIcon('arrow-up-right', 'lucide', 'social-arrow')}
      </a>
    `);
  }

  return `
    <section id="contact" class="section" aria-labelledby="contact-heading">
      <div class="container">
        <div class="section-header reveal">
          <div>
            <p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>Contact</p>
            <h2 class="section-title" id="contact-heading">${escapeHtml(contact.heading)}</h2>
          </div>
          <p class="section-subtitle">${escapeHtml(contact.subtitle)}</p>
        </div>

        <div class="contact-grid">
          <div class="contact-terminal reveal">
            <div class="contact-term-bar">
              <span>${escapeHtml(contact.commandHeader)}</span>
              <span>Formspree</span>
            </div>

            <form
              class="contact-form"
              id="contact-form"
              ${hasFormspree ? `action="https://formspree.io/f/${escapeHtml(contact.formspreeId)}" method="POST"` : ''}
              novalidate
            >
              <div class="term-field">
                <label class="term-label" for="contact-name">--name</label>
                <input
                  class="term-input"
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  autocomplete="name"
                  required
                />
              </div>

              <div class="term-field">
                <label class="term-label" for="contact-email">--email</label>
                <input
                  class="term-input"
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autocomplete="email"
                  required
                />
              </div>

              <div class="term-field">
                <label class="term-label" for="contact-message">--message</label>
                <textarea
                  class="term-textarea"
                  id="contact-message"
                  name="message"
                  placeholder="Write your message"
                  required
                ></textarea>
              </div>

              <div class="contact-form-footer">
                <button type="submit" class="btn btn-primary" id="contact-submit-btn">
                  ${renderIcon('send', 'lucide')}
                  <span>Send message</span>
                </button>
                <p class="form-status" id="contact-status" role="status" aria-live="polite"></p>
              </div>

              ${
                hasFormspree
                  ? ''
                  : `<p class="form-config-note">
                      Formspree isn't connected yet. Paste your Form ID into
                      <code>contact.formspreeId</code> in <code>src/data.js</code> to receive messages here.
                    </p>`
              }
            </form>
          </div>

          <aside class="contact-aside reveal" aria-label="Social links">
            <div>
              <h3 class="contact-aside-title">Elsewhere online</h3>
              <p class="contact-note">
                If you want to talk about C++, Python, web development, or Smriti, feel free to send a note or check my repositories on GitHub.
              </p>
            </div>
            <div class="social-list">
              ${socialTiles.join('')}
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}

export function initContactForm(contact) {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-status');
  const submitBtn = document.getElementById('contact-submit-btn');
  if (!form || !statusEl || !submitBtn) return;

  const hasFormspree = isFilled(contact.formspreeId);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.className = 'form-status';

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      statusEl.classList.add('form-status--error');
      statusEl.textContent = 'Please fill in your name, email, and message';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      statusEl.classList.add('form-status--error');
      statusEl.textContent = 'Please enter a valid email address';
      return;
    }

    if (!hasFormspree) {
      statusEl.classList.add('form-status--error');
      statusEl.textContent = 'Add contact.formspreeId in src/data.js to enable sending';
      return;
    }

    submitBtn.disabled = true;
    statusEl.textContent = 'Sending...';

    try {
      const response = await fetch(`https://formspree.io/f/${encodeURIComponent(contact.formspreeId)}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, message })
      });

      if (response.ok) {
        statusEl.classList.add('form-status--ok');
        statusEl.textContent = 'Message sent. Thanks for writing';
        form.reset();
      } else {
        const data = await response.json().catch(() => null);
        statusEl.classList.add('form-status--error');
        statusEl.textContent =
          data?.errors?.[0]?.message || 'Could not send message. Please try again';
      }
    } catch {
      statusEl.classList.add('form-status--error');
      statusEl.textContent = 'Network issue while sending message';
    } finally {
      submitBtn.disabled = false;
    }
  });
}

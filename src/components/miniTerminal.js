import { escapeHtml, isFilled } from '../utils/helpers.js';
import { renderIcon } from './icons.js';

const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'contact', 'clear'];

export function initMiniTerminal(data) {
  const root = document.getElementById('terminal-root');
  if (!root) return;

  root.innerHTML = `
    <div class="term-backdrop" id="mini-terminal-backdrop" hidden>
      <div
        class="term-window"
        role="dialog"
        aria-modal="true"
        aria-label="Interactive portfolio terminal"
      >
        <div class="term-header">
          <div class="term-header-left">
            ${renderIcon('terminal', 'lucide')}
            <span>aditya@nerist: ~</span>
          </div>
          <div class="term-header-right">
            <kbd class="kbd">Esc</kbd>
            <button type="button" class="term-close" id="mini-terminal-close" aria-label="Close terminal">
              ${renderIcon('x', 'lucide')}
            </button>
          </div>
        </div>

        <div class="term-output" id="mini-terminal-output" aria-live="polite"></div>

        <form class="term-input-row" id="mini-terminal-form" autocomplete="off">
          <span class="term-entry-prompt" aria-hidden="true">$</span>
          <label class="sr-only" for="mini-terminal-input">Terminal command</label>
          <input
            type="text"
            class="term-input-field"
            id="mini-terminal-input"
            placeholder="type a command (try: help)"
            spellcheck="false"
            autocapitalize="off"
          />
        </form>

        <div class="term-footer-bar">
          <div class="term-quick-cmds" aria-label="Quick commands">
            ${QUICK_COMMANDS.map(
              (cmd) => `<button type="button" class="term-chip" data-cmd="${cmd}">${cmd}</button>`
            ).join('')}
          </div>
          <span class="term-hint"><kbd class="kbd">↑</kbd><kbd class="kbd">↓</kbd> history</span>
        </div>
      </div>
    </div>
  `;

  const backdrop = document.getElementById('mini-terminal-backdrop');
  const closeBtn = document.getElementById('mini-terminal-close');
  const output = document.getElementById('mini-terminal-output');
  const form = document.getElementById('mini-terminal-form');
  const input = document.getElementById('mini-terminal-input');
  const openBtn = document.getElementById('open-terminal-btn');
  const footerOpenBtn = document.getElementById('footer-terminal-btn');

  const history = [];
  let historyIndex = -1;
  let lastFocused = null;

  function appendLine(command, html, variant = '') {
    const wrapper = document.createElement('div');
    if (command !== null) {
      const cmdRow = document.createElement('div');
      cmdRow.className = 'term-entry-cmd';
      cmdRow.innerHTML = `<span class="term-entry-prompt">$</span><span>${escapeHtml(command)}</span>`;
      wrapper.appendChild(cmdRow);
    }
    const resRow = document.createElement('div');
    resRow.className = `term-entry-res${variant ? ` term-entry-res--${variant}` : ''}`;
    resRow.innerHTML = html;
    wrapper.appendChild(resRow);
    output.appendChild(wrapper);
    output.scrollTop = output.scrollHeight;
  }

  function showWelcome() {
    output.innerHTML = '';
    appendLine(
      null,
      `Portfolio CLI ready. Type <span style="color:var(--green);font-weight:600">help</span> to list available commands.`,
      'accent'
    );
  }

  function buildCommandResponse(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();

    switch (cmd) {
      case 'help':
        return {
          html: [
            'Available commands:',
            '  help      — list commands',
            '  about     — who I am',
            '  skills    — languages, web, mobile, data & tools',
            '  projects  — creations (Smriti, Mera Udhaar, Coach)',
            '  contact   — links &amp; contact section',
            '  clear     — clear terminal output',
            '  exit      — close terminal'
          ].join('\n')
        };

      case 'about':
        return {
          html: `${escapeHtml(data.profile.name)}\n${escapeHtml(data.profile.roleLine)}\n${escapeHtml(data.profile.instituteFull)}\n\n${escapeHtml(data.profile.tagline)}`
        };

      case 'skills': {
        const groups = data.skills.groups || [];
        const lines = groups.map(
          (g) =>
            `${escapeHtml(g.title)}:\n  ${escapeHtml(g.items.map((item) => item.name).join(', '))}`
        );
        return { html: lines.join('\n\n') };
      }

      case 'projects': {
        const items = data.creations?.items || [];
        const blocks = items.map((p) => {
          const lines = [`${escapeHtml(p.name)} — ${escapeHtml(p.label)}`];
          if (p.type) {
            lines.push(`  Type: ${escapeHtml(p.type)}`);
          }
          if (isFilled(p.codeUrl)) {
            lines.push(
              `  Code: <a href="${escapeHtml(p.codeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.codeUrl)}</a>`
            );
          }
          if (isFilled(p.liveUrl)) {
            lines.push(
              `  Live: <a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.liveUrl)}</a>`
            );
          }
          if (isFilled(p.apkUrl)) {
            lines.push(
              `  APK:  <a href="${escapeHtml(p.apkUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.apkUrl)}</a>`
            );
          }
          if (p.team) {
            lines.push(`  Built by: ${escapeHtml(p.team.name)} (Lead: ${escapeHtml(p.team.leader)})`);
            lines.push(`  Members:  ${escapeHtml(p.team.members.join(', '))}`);
          }
          if (Array.isArray(p.tech) && p.tech.length > 0) {
            lines.push(`  Tech: ${escapeHtml(p.tech.map((t) => t.name).join(', '))}`);
          }
          return lines.join('\n');
        });
        blocks.push('<a href="#creations" id="term-jump-creations">Jump to Creations section</a>');
        return { html: blocks.join('\n\n') };
      }

      case 'contact': {
        const lines = [];
        if (isFilled(data.links.github)) {
          lines.push(
            `GitHub:   <a href="${escapeHtml(data.links.github)}" target="_blank" rel="noopener noreferrer">${escapeHtml(data.links.github)}</a>`
          );
        }
        if (isFilled(data.links.linkedin)) {
          lines.push(
            `LinkedIn: <a href="${escapeHtml(data.links.linkedin)}" target="_blank" rel="noopener noreferrer">${escapeHtml(data.links.linkedin)}</a>`
          );
        }
        if (isFilled(data.links.email)) {
          lines.push(
            `Email:    <a href="mailto:${escapeHtml(data.links.email)}">${escapeHtml(data.links.email)}</a>`
          );
        }
        lines.push('Form:     <a href="#contact" id="term-jump-contact">Jump to contact form</a>');
        return { html: lines.join('\n') };
      }

      case 'clear':
        output.innerHTML = '';
        return null;

      case 'exit':
      case 'quit':
        close();
        return null;

      default:
        return {
          html: `command not found: ${escapeHtml(rawCmd)}. Try "help".`,
          variant: 'error'
        };
    }
  }

  function runCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    history.push(trimmed);
    historyIndex = history.length;

    const result = buildCommandResponse(trimmed);
    if (result) {
      appendLine(trimmed, result.html, result.variant || '');
    }

    const jumpLink = document.getElementById('term-jump-contact');
    if (jumpLink) {
      jumpLink.addEventListener('click', () => close());
    }
    const jumpCreations = document.getElementById('term-jump-creations');
    if (jumpCreations) {
      jumpCreations.addEventListener('click', () => close());
    }
  }

  function open() {
    if (!backdrop.hidden) return;
    lastFocused = document.activeElement;
    backdrop.hidden = false;
    document.body.classList.add('modal-open');
    if (!output.children.length) showWelcome();
    window.setTimeout(() => input.focus(), 20);
  }

  function close() {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function toggle() {
    if (backdrop.hidden) open();
    else close();
  }

  showWelcome();

  openBtn?.addEventListener('click', open);
  footerOpenBtn?.addEventListener('click', open);
  closeBtn.addEventListener('click', close);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = '';
    runCommand(val);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex -= 1;
        input.value = history[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        historyIndex += 1;
        input.value = history[historyIndex];
      } else {
        historyIndex = history.length;
        input.value = '';
      }
    }
  });

  root.querySelectorAll('.term-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) runCommand(cmd);
      input.focus();
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !backdrop.hidden) {
      close();
      return;
    }

    if (e.key === '`' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (document.body.classList.contains('intro-active')) return;
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || document.activeElement?.isContentEditable) {
        if (document.activeElement === input) {
          e.preventDefault();
          close();
        }
        return;
      }
      e.preventDefault();
      toggle();
    }
  });
}

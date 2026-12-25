import gsap from 'gsap';
import { escapeHtml, highlightCppLine, prefersReducedMotion } from '../utils/helpers.js';

const STORAGE_KEY = 'aditya_portfolio_intro_played';

/**
 * Full-screen C++ editor opening animation (< 5 seconds):
 * 1. Types portfolio.cpp with line numbers, syntax highlighting, and blinking cursor.
 * 2. Terminal drawer slides up and runs: g++ portfolio.cpp -o portfolio && ./portfolio
 * 3. Prints "Hello, I'm Aditya".
 * 4. Editor splits open along the center axis to reveal the hero underneath.
 * Plays once per session and skips immediately when prefers-reduced-motion is set.
 */
export function runIntro(introData, onComplete) {
  const root = document.getElementById('intro-root');
  if (!root) {
    onComplete?.();
    return;
  }

  let alreadyPlayed = false;
  try {
    alreadyPlayed = window.sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    alreadyPlayed = false;
  }

  if (alreadyPlayed || prefersReducedMotion()) {
    root.innerHTML = '';
    root.setAttribute('aria-hidden', 'true');
    onComplete?.();
    return;
  }

  document.body.classList.add('intro-active');
  root.setAttribute('aria-hidden', 'false');

  const lines = introData.codeLines;
  const lineMarkup = lines
    .map(
      (_, i) =>
        `<div class="intro-line"><span class="intro-ln">${i + 1}</span><span class="intro-code-text" data-line="${i}"></span></div>`
    )
    .join('');

  root.innerHTML = `
    <div class="intro-overlay" role="dialog" aria-modal="true" aria-label="Opening code animation">
      <div class="intro-panel intro-panel--top"></div>
      <div class="intro-panel intro-panel--bottom"></div>

      <div class="intro-shell">
        <div class="intro-topbar">
          <div class="intro-tab-group">
            <div class="intro-dots" aria-hidden="true">
              <span class="intro-dot intro-dot--peach"></span>
              <span class="intro-dot intro-dot--butter"></span>
              <span class="intro-dot"></span>
            </div>
            <div class="intro-tab">
              <span class="intro-tab-badge">C++</span>
              <span>${escapeHtml(introData.filename)}</span>
            </div>
          </div>
          <button type="button" class="intro-skip" id="intro-skip-btn" aria-label="Skip opening animation">
            <span>Skip</span>
            <kbd class="kbd">Esc</kbd>
          </button>
        </div>

        <div class="intro-editor-body">
          <div class="intro-code-wrap">
            <div class="intro-code-meta">
              <span>${escapeHtml(introData.filename)} — C++20</span>
              <span>UTF-8</span>
            </div>
            <pre class="intro-code" aria-label="Typing C++ hello world program">${lineMarkup}</pre>
          </div>
        </div>

        <div class="intro-terminal" id="intro-terminal">
          <div class="intro-term-inner">
            <div class="intro-term-label">
              <span>Terminal</span>
              <span>bash</span>
            </div>
            <div class="intro-term-line">
              <span class="intro-prompt">$</span>
              <span id="intro-cmd-text"></span><span class="intro-cursor" id="intro-term-cursor" style="display:none"></span>
            </div>
            <div class="intro-term-output" id="intro-term-output">${escapeHtml(introData.output)}</div>
          </div>
        </div>
      </div>
    </div>
  `;

  const overlay = root.querySelector('.intro-overlay');
  const topPanel = root.querySelector('.intro-panel--top');
  const bottomPanel = root.querySelector('.intro-panel--bottom');
  const shell = root.querySelector('.intro-shell');
  const terminal = root.querySelector('#intro-terminal');
  const cmdEl = root.querySelector('#intro-cmd-text');
  const termCursor = root.querySelector('#intro-term-cursor');
  const outputEl = root.querySelector('#intro-term-output');
  const skipBtn = root.querySelector('#intro-skip-btn');
  const lineEls = Array.from(root.querySelectorAll('.intro-code-text'));

  // Shared cursor moved across lines while typing C++ code
  const codeCursor = document.createElement('span');
  codeCursor.className = 'intro-cursor';
  lineEls[0]?.appendChild(codeCursor);

  const totalCodeChars = lines.reduce((acc, l) => acc + l.length + 1, 0);
  const fullCmd = introData.command;
  const codeProgress = { chars: 0 };
  const cmdProgress = { chars: 0 };

  let finished = false;
  let tl = null;

  function renderCodeAt(charCount) {
    let remaining = Math.floor(charCount);
    let cursorLine = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (remaining >= line.length) {
        lineEls[i].innerHTML = highlightCppLine(line);
        remaining -= line.length + 1;
        cursorLine = Math.min(i + (remaining >= 0 ? 1 : 0), lines.length - 1);
      } else if (remaining >= 0) {
        lineEls[i].innerHTML = highlightCppLine(line.slice(0, remaining));
        cursorLine = i;
        remaining = -1;
      } else {
        lineEls[i].innerHTML = '';
      }
    }

    if (codeCursor.parentElement !== lineEls[cursorLine]) {
      lineEls[cursorLine].appendChild(codeCursor);
    } else if (lineEls[cursorLine].lastChild !== codeCursor) {
      lineEls[cursorLine].appendChild(codeCursor);
    }
  }

  function finishIntro() {
    if (finished) return;
    finished = true;

    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted contexts
    }

    window.removeEventListener('keydown', onKeyDown);
    if (tl) tl.kill();

    document.body.classList.remove('intro-active');
    root.innerHTML = '';
    root.setAttribute('aria-hidden', 'true');
    onComplete?.();
  }

  function skipIntro() {
    if (finished) return;
    if (tl) tl.kill();
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.22,
      ease: 'power2.out',
      onComplete: finishIntro
    });
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') {
      skipIntro();
    }
  }

  skipBtn?.addEventListener('click', skipIntro);
  window.addEventListener('keydown', onKeyDown);

  // Target total duration: ~4.3 seconds (well under 5 seconds)
  tl = gsap.timeline({
    onComplete: finishIntro
  });

  // 1. Type C++ program (~1.65s)
  tl.to(codeProgress, {
    chars: totalCodeChars,
    duration: 1.65,
    ease: 'none',
    onUpdate: () => renderCodeAt(codeProgress.chars)
  });

  // 2. Slide terminal drawer up (~0.35s)
  tl.call(() => {
    codeCursor.style.display = 'none';
    termCursor.style.display = 'inline-block';
  });

  tl.to(
    terminal,
    {
      y: '0%',
      duration: 0.35,
      ease: 'power3.out'
    },
    '+=0.08'
  );

  // 3. Type compile & run command (~0.85s)
  tl.to(cmdProgress, {
    chars: fullCmd.length,
    duration: 0.85,
    ease: 'none',
    onUpdate: () => {
      cmdEl.textContent = fullCmd.slice(0, Math.floor(cmdProgress.chars));
    }
  });

  // 4. Display output (~0.25s + brief hold 0.35s)
  tl.call(() => {
    termCursor.style.display = 'none';
  });

  tl.to(
    outputEl,
    {
      opacity: 1,
      y: 0,
      duration: 0.25,
      ease: 'power2.out'
    },
    '+=0.1'
  );

  // 5. Fade editor content and split open panels to reveal Hero (~0.65s)
  tl.to(
    shell,
    {
      opacity: 0,
      scale: 0.985,
      duration: 0.22,
      ease: 'power2.in'
    },
    '+=0.42'
  );

  tl.to(
    topPanel,
    {
      yPercent: -100,
      duration: 0.56,
      ease: 'power3.inOut'
    },
    '<0.06'
  );

  tl.to(
    bottomPanel,
    {
      yPercent: 100,
      duration: 0.56,
      ease: 'power3.inOut'
    },
    '<'
  );
}

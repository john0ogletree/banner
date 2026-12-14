// The jao.life banner, in the EAS style: one notice line, a close button,
// and a warmer shade as the date in the words comes. It lives here so the
// page can stay small. A page needs only a script tag; the strip adds
// itself to the bottom.
(function () {
  'use strict';

  if (window.__jaoBanner) return;
  window.__jaoBanner = true;

  var KEY = 'jao-eas-hidden';
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'];

  var CSS = `
    .jao-banner {
      width: 100%;
      background-color: #000000;
      border-top: 2px solid #c8102e;
      box-shadow: 0 -6px 18px rgba(0, 0, 0, 0.55);
      pointer-events: auto;
    }

    /* The bar gets warmer as 1 January 2027 comes: dark while the date is
       far, brown in the last 30 days, deep red in the last week and after
       the day. The words stay white, so each shade keeps a contrast of
       4.5:1 or more. */
    .jao-banner[data-urgency="month"] {
      background-color: #6b4200;
      border-top-color: #f0a12a;
    }

    .jao-banner[data-urgency="week"] {
      background-color: #8f1508;
      border-top-color: #ff8a6b;
    }

    .jao-banner[data-urgency="past"] {
      background-color: #4d0710;
      border-top-color: #ff5a6a;
    }

    .jao-banner-row {
      display: flex;
      align-items: center;
      gap: 0.7rem;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0.55rem clamp(12px, 3vw, 24px);
    }

    .jao-banner-view {
      flex: 1 1 auto;
      min-width: 0;
      overflow: hidden;
    }

    .jao-banner-track {
      display: flex;
      width: max-content;
      animation: jao-roll 16s linear infinite;
    }

    .jao-banner:hover .jao-banner-track,
    .jao-banner:focus-within .jao-banner-track {
      animation-play-state: paused;
    }

    @keyframes jao-roll {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }

    .jao-banner-text {
      flex: 0 0 auto;
      color: #ffffff;
      font-size: clamp(0.72rem, 1.05vw, 0.9rem);
      font-weight: 700;
      letter-spacing: 0.02em;
      line-height: 1.35;
      white-space: nowrap;
      margin-right: 2.5rem;
      text-decoration: underline;
      text-underline-offset: 0.22em;
      text-decoration-color: #c8102e;
    }

    .jao-banner-text:focus-visible {
      outline: 2px solid #ffffff;
      outline-offset: 3px;
    }

    .jao-banner-close {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1.9rem;
      height: 1.9rem;
      padding: 0;
      border: 1px solid #3a3a3a;
      border-radius: 999px;
      background: transparent;
      color: #ffffff;
      font: inherit;
      font-size: 1rem;
      line-height: 1;
      cursor: pointer;
    }

    .jao-banner-close:hover { background-color: #1f1f1f; }
    .jao-banner-close:focus-visible { outline: 2px solid #ffffff; outline-offset: 2px; }

    .jao-banner[data-urgency="month"] .jao-banner-close,
    .jao-banner[data-urgency="week"] .jao-banner-close,
    .jao-banner[data-urgency="past"] .jao-banner-close {
      border-color: rgba(255, 255, 255, 0.4);
    }

    .jao-banner[data-urgency="month"] .jao-banner-close:hover,
    .jao-banner[data-urgency="week"] .jao-banner-close:hover,
    .jao-banner[data-urgency="past"] .jao-banner-close:hover {
      background-color: rgba(255, 255, 255, 0.14);
    }

    /* A short screen, like a phone on its side, gets a tighter bar */
    @media (max-height: 480px) {
      .jao-banner-row { padding: 0.4rem clamp(12px, 3vw, 24px); }
      .jao-banner-text { font-size: 0.7rem; }
    }

    /* A screen this short gets the smallest bar that stays readable */
    @media (max-height: 360px) {
      .jao-banner-row {
        gap: 0.45rem;
        padding: 0.3rem clamp(10px, 3vw, 24px);
      }
      .jao-banner-text { font-size: 0.65rem; }
      .jao-banner-close { width: 1.5rem; height: 1.5rem; font-size: 0.85rem; }
    }

    /* Smartwatch & Ultra-Small Viewports (< 240px) */
    @media (max-width: 240px) {
      .jao-banner-row {
        gap: 6px;
        padding: 0.3rem 8px;
      }
      .jao-banner-text {
        font-size: 0.6rem;
        line-height: 1.25;
        letter-spacing: 0.01em;
      }
      .jao-banner-close { width: 1.4rem; height: 1.4rem; font-size: 0.75rem; }
    }

    /* A visitor who asked for less motion gets the words as a still block */
    @media (prefers-reduced-motion: reduce) {
      .jao-banner-track {
        width: auto;
        animation: none;
      }
      .jao-banner-text {
        flex: 1 1 auto;
        min-width: 0;
        white-space: normal;
      }
      .jao-banner-text[aria-hidden="true"] { display: none; }
    }
  `;

  function boot() {
    try {
      if (localStorage.getItem(KEY) === '1') return;
    } catch (err) {}

    if (document.querySelector('.jao-banner')) return;

    var host = document.querySelector('[data-banner]') || document.querySelector('.dock');
    if (!host) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
        return;
      }
      host = document.createElement('div');
      host.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:30;';
      document.body.appendChild(host);
    }

    if (!document.getElementById('jao-banner-style')) {
      var style = document.createElement('style');
      style.id = 'jao-banner-style';
      style.textContent = CSS;
      document.head.appendChild(style);
    }

    var banner = document.createElement('div');
    banner.className = 'jao-banner';
    banner.setAttribute('role', 'note');
    var notice = 'Android will become a locked-down platform on 1 January 2027 — keepandroidopen.org';
    var past = 'Android became a locked-down platform on 1 January 2027 — keepandroidopen.org';
    function anchor(extra) {
      return '<a class="jao-banner-text" href="https://keepandroidopen.org" target="_blank" rel="noopener" ' +
        'data-past="' + past + '"' + extra + '>' + notice + '</a>';
    }

    banner.innerHTML =
      '<div class="jao-banner-row">' +
        '<div class="jao-banner-view">' +
          '<div class="jao-banner-track">' +
            anchor('') +
            anchor(' aria-hidden="true" tabindex="-1"') +
          '</div>' +
        '</div>' +
        '<button type="button" class="jao-banner-close" aria-label="Hide this note">&times;</button>' +
      '</div>';

    var links = banner.querySelectorAll('.jao-banner-text');
    var link = links[0];

    var match = /(\d{1,2})\s+([A-Z][a-z]+)\s+(\d{4})/.exec(link.textContent);
    var month = match ? MONTHS.indexOf(match[2]) : -1;
    var left = 999;
    if (month >= 0) {
      var day = new Date(+match[3], month, +match[1]);
      left = Math.ceil((day - new Date()) / 86400000);
    }
    banner.setAttribute('data-urgency',
      left <= 0 ? 'past' : left <= 7 ? 'week' : left <= 30 ? 'month' : 'far');
    if (left <= 0) {
      for (var i = 0; i < links.length; i++) {
        links[i].textContent = links[i].getAttribute('data-past');
      }
    }

    banner.querySelector('.jao-banner-close').addEventListener('click', function () {
      banner.remove();
      try { localStorage.setItem(KEY, '1'); } catch (err) {}
      window.dispatchEvent(new Event('resize'));
    });

    host.appendChild(banner);

    // The page measures its dock after parsing. The banner arrives after
    // that, so ask it to measure again.
    window.dispatchEvent(new Event('resize'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

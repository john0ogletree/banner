// The jao.life banner. It lives here so the page can stay small.
// A page keeps a <div data-banner></div> at its bottom edge and loads this
// file. The strip holds the Android deadline notice and, in December, a
// countdown to Christmas.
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

    .jao-banner-count {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0.42rem clamp(12px, 3vw, 24px) 0;
      color: #ffffff;
      font-size: clamp(0.68rem, 1vw, 0.82rem);
      font-weight: 600;
      letter-spacing: 0.02em;
      line-height: 1.35;
    }

    .jao-banner-row {
      display: flex;
      align-items: center;
      gap: 0.7rem;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0.5rem clamp(12px, 3vw, 24px) 0.55rem;
    }

    .jao-banner.has-count .jao-banner-row {
      padding-top: 0.2rem;
    }

    .jao-banner-text {
      flex: 1 1 auto;
      min-width: 0;
      color: #ffffff;
      font-size: clamp(0.72rem, 1.05vw, 0.9rem);
      font-weight: 700;
      letter-spacing: 0.02em;
      line-height: 1.35;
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
      .jao-banner-count { padding-top: 0.3rem; }
      .jao-banner-row {
        padding-top: 0.3rem;
        padding-bottom: 0.4rem;
      }
      .jao-banner.has-count .jao-banner-row { padding-top: 0.15rem; }
      .jao-banner-text { font-size: 0.7rem; }
    }

    /* A screen this short gets the smallest bar that stays readable */
    @media (max-height: 360px) {
      .jao-banner-count { padding-top: 0.2rem; font-size: 0.65rem; }
      .jao-banner-row {
        gap: 0.45rem;
        padding-top: 0.25rem;
        padding-bottom: 0.3rem;
      }
      .jao-banner.has-count .jao-banner-row { padding-top: 0.12rem; }
      .jao-banner-text { font-size: 0.65rem; }
      .jao-banner-close { width: 1.5rem; height: 1.5rem; font-size: 0.85rem; }
    }

    /* Smartwatch & Ultra-Small Viewports (< 240px) */
    @media (max-width: 240px) {
      .jao-banner-count {
        padding: 0.25rem 8px 0;
        font-size: 0.6rem;
        line-height: 1.25;
      }
      .jao-banner-row {
        gap: 6px;
        padding: 0.25rem 8px 0.3rem;
      }
      .jao-banner-text {
        font-size: 0.6rem;
        line-height: 1.25;
        letter-spacing: 0.01em;
      }
      .jao-banner-close { width: 1.4rem; height: 1.4rem; font-size: 0.75rem; }
    }
  `;

  function christmasText(now) {
    // December only, and only up to the day itself. Outside the season the
    // strip is just the deadline notice.
    if (now.getMonth() !== 11) return '';
    if (now.getDate() > 25) return '';
    if (now.getDate() === 25) return 'Merry Christmas';

    var target = new Date(now.getFullYear(), 11, 25);
    var minutes = Math.ceil((target - now) / 60000);
    if (minutes <= 0) return 'Merry Christmas';

    var days = Math.floor(minutes / 1440);
    var hours = Math.floor((minutes % 1440) / 60);
    var mins = minutes % 60;
    var parts = [];

    if (days) parts.push(days + (days === 1 ? ' day' : ' days'));
    if (hours) parts.push(hours + (hours === 1 ? ' hour' : ' hours'));
    if (mins) parts.push(mins + (mins === 1 ? ' minute' : ' minutes'));

    return 'Christmas is in ' + (parts.join(', ') || 'less than a minute');
  }

  function boot() {
    var slot = document.querySelector('[data-banner]');
    if (!slot) return;

    try {
      if (localStorage.getItem(KEY) === '1') return;
    } catch (err) {}

    if (!document.getElementById('jao-banner-style')) {
      var style = document.createElement('style');
      style.id = 'jao-banner-style';
      style.textContent = CSS;
      document.head.appendChild(style);
    }

    var banner = document.createElement('div');
    banner.className = 'jao-banner';
    banner.setAttribute('role', 'note');
    banner.innerHTML =
      '<div class="jao-banner-count" hidden></div>' +
      '<div class="jao-banner-row">' +
        '<a class="jao-banner-text" href="https://keepandroidopen.org" target="_blank" rel="noopener" ' +
          'data-past="Android became a locked-down platform on 1 January 2027 — keepandroidopen.org">' +
          'Android will become a locked-down platform on 1 January 2027 — keepandroidopen.org' +
        '</a>' +
        '<button type="button" class="jao-banner-close" aria-label="Hide this note">&times;</button>' +
      '</div>';

    var count = banner.querySelector('.jao-banner-count');
    var link = banner.querySelector('.jao-banner-text');

    function tick() {
      var text = christmasText(new Date());
      count.textContent = text;
      count.hidden = !text;
      banner.classList.toggle('has-count', !!text);
    }

    tick();
    setInterval(tick, 30000);

    var match = /(\d{1,2})\s+([A-Z][a-z]+)\s+(\d{4})/.exec(link.textContent);
    var month = match ? MONTHS.indexOf(match[2]) : -1;
    var left = 999;
    if (month >= 0) {
      var day = new Date(+match[3], month, +match[1]);
      left = Math.ceil((day - new Date()) / 86400000);
    }
    banner.setAttribute('data-urgency',
      left <= 0 ? 'past' : left <= 7 ? 'week' : left <= 30 ? 'month' : 'far');
    if (left <= 0) link.textContent = link.getAttribute('data-past');

    banner.querySelector('.jao-banner-close').addEventListener('click', function () {
      banner.remove();
      try { localStorage.setItem(KEY, '1'); } catch (err) {}
      window.dispatchEvent(new Event('resize'));
    });

    while (slot.firstChild) slot.removeChild(slot.firstChild);
    slot.appendChild(banner);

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

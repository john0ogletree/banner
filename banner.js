// The jao.life banner, in the EAS style: one notice line, a close button,
// and a warmer shade as the date in the words comes. Its styles live in the
// shared stylesheet at css.jao.life/global.css. A page loads that stylesheet
// and this script; the strip adds itself to the bottom.
(function () {
  'use strict';

  if (window.__jaoBanner) return;
  window.__jaoBanner = true;

  var KEY = 'jao-eas-hidden';
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'];
  var HOST_CLASS = 'jao-banner-host fixed inset-x-0 bottom-0 z-30';
  var BANNER_CLASS = 'jao-banner w-full bg-black border-t-red shadow-strip pointer-events-auto';
  var ROW_CLASS = 'jao-banner-row flex items-center gap-strip max-w-strip mx-auto py-strip px-strip maxh480-py-strip maxh360-gap-strip maxh360-py-strip maxh360-px-strip maxw240-gap-strip maxw240-py-strip maxw240-px-strip';
  var VIEW_CLASS = 'jao-banner-view flex-1 min-w-0 overflow-hidden';
  var TRACK_CLASS = 'jao-banner-track flex w-max animate-roll group-hover-pause motion-reduce-w-auto motion-reduce-animate-none';
  var TEXT_CLASS = 'jao-banner-text flex-none text-white text-strip font-bold tracking-strip leading-strip whitespace-nowrap mr-strip underline underline-offset-strip decoration-red focus-visible-outline-white-3 maxh480-text-strip maxh360-text-strip maxw240-text-strip maxw240-leading-strip maxw240-tracking-strip motion-reduce-text';
  var CLOSE_CLASS = 'jao-banner-close flex-none inline-flex items-center justify-center w-close h-close p-close border-close rounded-pill bg-clear text-white font-inherit text-close leading-close cursor-pointer hover-bg-close focus-visible-outline-white-2 maxh360-w-close maxh360-h-close maxh360-text-close maxw240-w-close maxw240-h-close maxw240-text-close';
  var URGENCY_CLASS = {
    far: '',
    month: 'bg-amber-deep border-t-amber',
    week: 'bg-red-deep border-t-red-light',
    past: 'bg-crimson-deep border-t-red-pink'
  };
  var CLOSE_URGENCY_CLASS = 'border-close-soft hover-bg-close-soft';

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
      host.className = HOST_CLASS;
      document.body.appendChild(host);
    }

    var banner = document.createElement('div');
    banner.className = BANNER_CLASS;
    banner.setAttribute('role', 'note');
    var notice = 'Android will become a locked-down platform on 1 January 2027';
    var past = 'Android became a locked-down platform on 1 January 2027';
    function anchor(extra, hidden) {
      var cls = TEXT_CLASS + (hidden ? ' motion-reduce-hide' : '');
      return '<a class="' + cls + '" href="https://keepandroidopen.org" target="_blank" rel="noopener noreferrer" ' +
        'data-past="' + past + '"' + extra + '>' + notice + '</a>';
    }

    banner.innerHTML =
      '<div class="' + ROW_CLASS + '">' +
        '<div class="' + VIEW_CLASS + '">' +
          '<div class="' + TRACK_CLASS + '">' +
            anchor('', false) +
            anchor(' aria-hidden="true" tabindex="-1"', true) +
          '</div>' +
        '</div>' +
        '<button type="button" class="' + CLOSE_CLASS + '" aria-label="Hide this note">&times;</button>' +
      '</div>';

    var links = banner.querySelectorAll('.jao-banner-text');
    var link = links[0];
    var close = banner.querySelector('.jao-banner-close');

    var match = /(\d{1,2})\s+([A-Z][a-z]+)\s+(\d{4})/.exec(link.textContent);
    var month = match ? MONTHS.indexOf(match[2]) : -1;
    var left = 999;
    if (month >= 0) {
      var day = new Date(+match[3], month, +match[1]);
      left = Math.ceil((day - new Date()) / 86400000);
    }
    var urgency = left <= 0 ? 'past' : left <= 7 ? 'week' : left <= 30 ? 'month' : 'far';
    banner.setAttribute('data-urgency', urgency);
    if (URGENCY_CLASS[urgency]) banner.className += ' ' + URGENCY_CLASS[urgency];
    if (urgency !== 'far') close.className += ' ' + CLOSE_URGENCY_CLASS;
    if (left <= 0) {
      for (var i = 0; i < links.length; i++) {
        links[i].textContent = links[i].getAttribute('data-past');
      }
    }

    close.addEventListener('click', function () {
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

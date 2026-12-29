// The jao.life banner, in the EAS style: one horizontal line, a close button,
// and a warmer shade as the date in the words comes. The line rolls across the
// strip. From 1 to 25 December a countdown to Christmas rolls at the start of
// the same line. From 26 to 31 December the same spot counts down to New Year,
// and on 1 January it says Happy New Year. Its styles live in the shared
// stylesheet at css.jao.life/kernel.css. A page loads that stylesheet and this
// script; the strip adds itself to the bottom.
(function () {
  'use strict';

  if (window.__jaoBanner) return;
  window.__jaoBanner = true;

  var KEY = 'jao-eas-hidden';
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'];
  var HOST_CLASS = 'jao-banner-host fixed inset-x-0 bottom-0 z-30';
  var BANNER_CLASS = 'jao-banner w-full bg-black border-t-red shadow-strip pointer-events-auto';
  var ROW_CLASS = 'jao-banner-row flex items-center gap-strip max-w-strip mx-auto py-strip px-strip max-h-480:py-strip max-h-360:gap-strip max-h-360:py-strip max-h-360:px-strip max-w-240:gap-strip max-w-240:py-strip max-w-240:px-strip';
  var VIEW_CLASS = 'jao-banner-view flex-1 min-w-0 overflow-hidden';
  var TRACK_CLASS = 'jao-banner-track flex w-max animate-roll group-hover-pause motion-reduce:w-auto motion-reduce:animate-none';
  var TEXT_CLASS = 'jao-banner-text flex-none text-white text-strip font-bold tracking-strip leading-strip whitespace-nowrap mr-strip underline underline-offset-strip decoration-red focus-visible-outline-white-3 max-h-480:text-strip max-h-360:text-strip max-w-240:text-strip max-w-240:leading-strip max-w-240:tracking-strip motion-reduce:text';
  var CLOSE_CLASS = 'jao-banner-close flex-none inline-flex items-center justify-center w-close h-close p-close border-close rounded-pill bg-clear text-white font-inherit text-close leading-close cursor-pointer hover-bg-close focus-visible-outline-white-2 max-h-360:w-close max-h-360:h-close max-h-360:text-close max-w-240:w-close max-w-240:h-close max-w-240:text-close';
  var URGENCY_CLASS = {
    far: '',
    month: 'bg-amber-deep border-t-amber',
    week: 'bg-red-deep border-t-red-light',
    past: 'bg-crimson-deep border-t-red-pink'
  };
  var CLOSE_URGENCY_CLASS = 'border-close-soft hover-bg-close-soft';
  var COUNT_CLASS = 'jao-banner-count';

  // How long until a date, in days, hours and minutes.
  function countdownText(target, now, label) {
    var minutes = Math.max(0, Math.floor((target - now) / 60000));
    var days = Math.floor(minutes / 1440);
    var hours = Math.floor((minutes % 1440) / 60);
    var mins = minutes % 60;
    var parts = [];

    if (days) parts.push(days + (days === 1 ? ' day' : ' days'));
    if (hours) parts.push(hours + (hours === 1 ? ' hour' : ' hours'));
    if (mins) parts.push(mins + (mins === 1 ? ' minute' : ' minutes'));

    return label + (parts.join(', ') || 'less than a minute');
  }

  // 1 to 25 December: countdown to Christmas, then Merry Christmas.
  // 26 to 31 December: countdown to New Year. 1 January: Happy New Year.
  // Outside that season the strip is just the deadline notice.
  function seasonText(now) {
    var month = now.getMonth();
    var date = now.getDate();
    if (month === 11 && date <= 25) {
      if (date === 25) return 'Merry Christmas';
      return countdownText(new Date(now.getFullYear(), 11, 25), now, 'Christmas is in ');
    }
    if (month === 11 && date >= 26) {
      return countdownText(new Date(now.getFullYear() + 1, 0, 1), now, 'New Year is in ');
    }
    if (month === 0 && date === 1) return 'Happy New Year';
    return '';
  }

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
      var cls = TEXT_CLASS + (hidden ? ' motion-reduce:hide' : '');
      return '<a class="' + cls + '" href="https://keepandroidopen.org" target="_blank" rel="noopener noreferrer" ' +
        'data-past="' + past + '"' + extra + '>' + notice + '</a>';
    }

    // The countdown and the notice share one rolling line. Each copy of the
    // line holds the countdown then the notice, so the loop has no seam.
    banner.innerHTML =
      '<div class="' + ROW_CLASS + '">' +
        '<div class="' + VIEW_CLASS + '">' +
          '<div class="' + TRACK_CLASS + '">' +
            '<span class="' + COUNT_CLASS + '" hidden></span>' +
            anchor('', false) +
            '<span class="' + COUNT_CLASS + '" aria-hidden="true" hidden></span>' +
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

    var counts = banner.querySelectorAll('.jao-banner-count');
    function tick() {
      var text = seasonText(new Date());
      for (var j = 0; j < counts.length; j++) {
        counts[j].textContent = text;
        counts[j].hidden = !text;
      }
    }
    tick();
    var timer = setInterval(tick, 30000);

    close.addEventListener('click', function () {
      clearInterval(timer);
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

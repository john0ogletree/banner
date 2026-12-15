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
      host.className = 'jao-banner-host';
      document.body.appendChild(host);
    }

    var banner = document.createElement('div');
    banner.className = 'jao-banner';
    banner.setAttribute('role', 'note');
    var notice = 'Android will become a locked-down platform on 1 January 2027';
    var past = 'Android became a locked-down platform on 1 January 2027';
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

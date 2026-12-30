// The jao.life banner, in the EAS style: one horizontal line, a close button,
// and a warmer text color as the date in the words comes. The line rolls across the
// strip. The holiday countdown rolls at the start of the same line: it always
// counts down to the next holiday, or shows a greeting on the holiday itself.
// Its styles live in the shared stylesheet at css.jao.life/kernel.css. A page
// loads that stylesheet and this script; the strip adds itself to the bottom.
(function () {
  'use strict';

  if (window.__jaoBanner) return;
  window.__jaoBanner = true;

  var KEY = 'jao-eas-hidden';
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'];
  var HOST_CLASS = 'fixed inset-x-0 bottom-0 z-30 print:display-none';
  var BANNER_CLASS = 'w-full bg-black border-t-red shadow-strip pointer-events-auto';
  var ROW_CLASS = 'flex items-center gap-strip max-w-strip mx-auto py-strip px-strip max-h-480:py-strip max-h-360:gap-strip max-h-360:py-strip max-h-360:px-strip max-w-240:gap-strip max-w-240:py-strip max-w-240:px-strip';
  var VIEW_CLASS = 'flex-1 min-w-0 overflow-hidden';
  var TRACK_CLASS = 'flex w-max animate-roll hover-pause motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap';
  var TEXT_CLASS = 'flex-none text-white text-strip font-bold tracking-strip leading-strip whitespace-nowrap mr-strip underline underline-offset-strip decoration-red focus-visible-outline-white-3 max-h-480:text-strip max-h-360:text-strip max-w-240:text-strip max-w-240:leading-strip max-w-240:tracking-strip motion-reduce:text';
  var CLOSE_CLASS = 'flex-none inline-flex items-center justify-center w-close h-close p-close border-close rounded-pill bg-clear text-white font-inherit text-close leading-close cursor-pointer hover-bg-close focus-visible-outline-white-2 max-h-360:w-close max-h-360:h-close max-h-360:text-close max-w-240:w-close max-w-240:h-close max-w-240:text-close';
  var URGENCY_CLASS = {
    far: '',
    month: 'border-t-amber',
    week: 'border-t-red-light',
    past: 'border-t-red-pink'
  };
  var CLOSE_URGENCY_CLASS = 'border-close-soft hover-bg-close-soft';
  var COUNT_CLASS = 'flex-none text-white text-strip font-bold tracking-strip leading-strip whitespace-nowrap mr-strip max-h-480:text-strip max-h-360:text-strip max-w-240:text-strip max-w-240:leading-strip max-w-240:tracking-strip motion-reduce:text-shrink';
  var URGENCY_TEXT = {
    far: 'text-white',
    month: 'text-hex-f0a12a',
    week: 'text-hex-ff8a6b',
    past: 'text-hex-ff5a6a'
  };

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

  // The day of the month for the nth weekday in a month. Month is 0 to 11.
  // Weekday is 0 for Sunday to 6 for Saturday.
  function nthWeekday(year, month, weekday, n) {
    var first = new Date(year, month, 1).getDay();
    return 1 + ((weekday - first + 7) % 7) + (n - 1) * 7;
  }

  // The day of the last weekday in a month.
  function lastWeekday(year, month, weekday) {
    var last = new Date(year, month + 1, 0);
    return last.getDate() - ((last.getDay() - weekday + 7) % 7);
  }

  // Easter Sunday in the western calendar, as a month (0 to 11) and day.
  function easterDate(year) {
    var a = year % 19, b = Math.floor(year / 100), c = year % 100;
    var d = Math.floor(b / 4), e = b % 4;
    var f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    var h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var dayOfYear = h + l - 7 * m + 114;
    return { month: Math.floor(dayOfYear / 31) - 1, day: (dayOfYear % 31) + 1 };
  }

  // The holidays in date order for one year. Each has the name used in the
  // countdown and the words shown on the day itself.
  function holidays(year) {
    var easter = easterDate(year);
    var list = [
      { month: 0, day: 1, name: 'New Year', greet: 'Happy New Year' },
      { month: 0, day: nthWeekday(year, 0, 1, 3), name: 'Martin Luther King Jr. Day', greet: 'Happy Martin Luther King Jr. Day' },
      { month: 1, day: 14, name: "Valentine's Day", greet: "Happy Valentine's Day" },
      { month: 1, day: nthWeekday(year, 1, 1, 3), name: "Presidents' Day", greet: "Happy Presidents' Day" },
      { month: 2, day: 17, name: "St. Patrick's Day", greet: "Happy St. Patrick's Day" },
      { month: easter.month, day: easter.day, name: 'Easter', greet: 'Happy Easter' },
      { month: 4, day: nthWeekday(year, 4, 0, 2), name: "Mother's Day", greet: "Happy Mother's Day" },
      { month: 4, day: lastWeekday(year, 4, 1), name: 'Memorial Day', greet: 'Happy Memorial Day' },
      { month: 5, day: 19, name: 'Juneteenth', greet: 'Happy Juneteenth' },
      { month: 5, day: nthWeekday(year, 5, 0, 3), name: "Father's Day", greet: "Happy Father's Day" },
      { month: 6, day: 4, name: 'Independence Day', greet: 'Happy Independence Day' },
      { month: 8, day: nthWeekday(year, 8, 1, 1), name: 'Labor Day', greet: 'Happy Labor Day' },
      { month: 9, day: 31, name: 'Halloween', greet: 'Happy Halloween' },
      { month: 10, day: 11, name: 'Veterans Day', greet: 'Happy Veterans Day' },
      { month: 10, day: nthWeekday(year, 10, 4, 4), name: 'Thanksgiving', greet: 'Happy Thanksgiving' },
      { month: 11, day: 25, name: 'Christmas', greet: 'Merry Christmas' },
      { month: 11, day: 31, name: "New Year's Eve", greet: "Happy New Year's Eve" }
    ];
    list.sort(function (a, b) { return a.month - b.month || a.day - b.day; });
    return list;
  }

  // "A", "A and B", or "A, B, and C".
  function joinNames(names) {
    if (names.length <= 1) return names.join('');
    if (names.length === 2) return names[0] + ' and ' + names[1];
    return names.slice(0, -1).join(', ') + ', and ' + names[names.length - 1];
  }

  // The greeting for the day. One holiday keeps its words. When several share
  // the day and start with the same word, that word shows once.
  function greetingText(items) {
    var first = items[0].greet.split(' ')[0] + ' ';
    var same = items.every(function (h) { return h.greet.indexOf(first) === 0; });
    if (!same) return items.map(function (h) { return h.greet; }).join(' and ');
    return first + joinNames(items.map(function (h) { return h.greet.slice(first.length); }));
  }

  // Always the next holiday: the greeting on the day, else a countdown. When
  // two holidays fall on the same day, both are named.
  function seasonText(now) {
    var year = now.getFullYear();
    var all = [];
    var y, i;
    for (y = year; y <= year + 1; y++) {
      var list = holidays(y);
      for (i = 0; i < list.length; i++) {
        all.push({ when: new Date(y, list[i].month, list[i].day), name: list[i].name, greet: list[i].greet });
      }
    }
    var groups = [];
    for (i = 0; i < all.length; i++) {
      var last = groups[groups.length - 1];
      if (last && last.when.getTime() === all[i].when.getTime()) last.items.push(all[i]);
      else groups.push({ when: all[i].when, items: [all[i]] });
    }
    for (i = 0; i < groups.length; i++) {
      var group = groups[i];
      if (group.when.getFullYear() === now.getFullYear() && group.when.getMonth() === now.getMonth() && group.when.getDate() === now.getDate()) {
        return greetingText(group.items);
      }
      if (group.when > now) {
        var names = group.items.map(function (h) { return h.name; });
        return countdownText(group.when, now, joinNames(names) + (group.items.length > 1 ? ' are in ' : ' is in '));
      }
    }
    return '';
  }

  function boot() {
    try {
      if (localStorage.getItem(KEY) === '1') return;
    } catch (err) {}

    if (document.querySelector('[data-banner-root]')) return;

    var host = document.querySelector('[data-banner]');
    if (!host) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
        return;
      }
      host = document.createElement('div');
      host.className = HOST_CLASS;
      host.setAttribute('data-banner-host', '');
      document.body.appendChild(host);
    }

    var banner = document.createElement('div');
    banner.className = BANNER_CLASS;
    banner.setAttribute('role', 'note');
    banner.setAttribute('data-banner-root', '');
    var notice = 'Android will become a locked-down platform on 1 January 2027';
    var past = 'Android became a locked-down platform on 1 January 2027';
    function anchor(extra, hidden) {
      var cls = TEXT_CLASS + (hidden ? ' motion-reduce:hide' : '');
      return '<a class="' + cls + '" href="https://keepandroidopen.org" target="_blank" rel="noopener noreferrer" ' +
        'data-banner-link data-past="' + past + '"' + extra + '>' + notice + '</a>';
    }

    // The countdown and the notice share one rolling line. Each copy of the
    // line holds the countdown then the notice, so the loop has no seam.
    banner.innerHTML =
      '<div class="' + ROW_CLASS + '">' +
        '<div class="' + VIEW_CLASS + '">' +
          '<div class="' + TRACK_CLASS + '">' +
            '<span class="' + COUNT_CLASS + '" data-banner-count hidden></span>' +
            anchor('', false) +
            '<span class="' + COUNT_CLASS + ' motion-reduce:hide" data-banner-count aria-hidden="true" hidden></span>' +
            anchor(' aria-hidden="true" tabindex="-1"', true) +
          '</div>' +
        '</div>' +
        '<button type="button" class="' + CLOSE_CLASS + '" data-banner-close aria-label="Hide this note">&times;</button>' +
      '</div>';

    var links = banner.querySelectorAll('[data-banner-link]');
    var link = links[0];
    var close = banner.querySelector('[data-banner-close]');
    var counts = banner.querySelectorAll('[data-banner-count]');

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
    for (var u = 0; u < links.length; u++) links[u].className += ' ' + URGENCY_TEXT[urgency];
    for (var v = 0; v < counts.length; v++) counts[v].className += ' ' + URGENCY_TEXT[urgency];
    if (left <= 0) {
      for (var i = 0; i < links.length; i++) {
        links[i].textContent = links[i].getAttribute('data-past');
      }
    }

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

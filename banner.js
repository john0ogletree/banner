// The john0ogletree.github.io banner, in the EAS style: one horizontal line, a close button,
// and a warmer text color as the date in the words comes. The line rolls across the
// strip. It rolls every upcoming holiday after each other, each with its countdown
// or its greeting on the day, then shows the notice once before it starts again.
// Its styles live in the shared stylesheet at john0ogletree.github.io/css/kernel.css. A page
// loads that stylesheet and this script; the strip adds itself to the bottom.
(function () {
  'use strict';

  if (window.__jaoBanner) return;
  window.__jaoBanner = true;

  var KEY = 'jao-eas-hidden';
  var HOST_CLASS = 'jao-banner-host';
  var BANNER_CLASS = 'jao-banner';
  var ROW_CLASS = 'jao-banner-row';
  var VIEW_CLASS = 'jao-banner-view';
  var TRACK_CLASS = 'jao-banner-track';
  var TEXT_CLASS = 'jao-banner-text';
  var CLOSE_CLASS = 'jao-banner-close';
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

  // The upcoming holidays from today forward: one year of dates, in order.
  // A day with two holidays is one group.
  function upcomingGroups(now) {
    var year = now.getFullYear();
    var all = [];
    var y, i;
    for (y = year; y <= year + 2; y++) {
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
    var today = new Date(year, now.getMonth(), now.getDate());
    var out = [];
    for (i = 0; i < groups.length && out.length < 17; i++) {
      if (groups[i].when >= today) out.push(groups[i]);
    }
    return out;
  }

  // The words for one holiday group: the greeting on the day, else a
  // countdown. When two holidays share a day, both are named.
  function groupText(group, now) {
    if (group.when.getFullYear() === now.getFullYear() && group.when.getMonth() === now.getMonth() && group.when.getDate() === now.getDate()) {
      return greetingText(group.items);
    }
    var names = group.items.map(function (h) { return h.name; });
    return countdownText(group.when, now, joinNames(names) + (group.items.length > 1 ? ' are in ' : ' is in '));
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
    var deadline = new Date(2027, 0, 1);
    var noticeEnd = new Date(2027, 1, 1);
    var notice = 'Android will become a locked-down platform in ';
    var past = 'Android became a locked-down platform';
    var withNotice = true;
    function anchor(extra) {
      return '<a class="' + TEXT_CLASS + '" href="https://keepandroidopen.org" target="_blank" rel="noopener noreferrer"' +
        extra + '>' + notice + '</a>';
    }

    // One round lists every upcoming holiday, then the notice once. Only the
    // first round is read out and focusable; the other rounds are copies.
    function countHTML(hidden) {
      var hideCount = hidden ? ' aria-hidden="true"' : '';
      return '<span class="' + COUNT_CLASS + '"' + hideCount + ' hidden></span>';
    }
    function roundHTML(hidden) {
      var html = '';
      for (var i = 0; i < entries.length; i++) html += countHTML(hidden);
      return html + (withNotice ? anchor(hidden ? ' aria-hidden="true" tabindex="-1"' : '') : '');
    }

    // The strip rolls every upcoming holiday after each other, then the notice,
    // and then starts again. Extra hidden copies fill the strip at any screen
    // width, so the loop has no seam.
    banner.innerHTML =
      '<div class="' + ROW_CLASS + '">' +
        '<div class="' + VIEW_CLASS + '">' +
          '<div class="' + TRACK_CLASS + '"></div>' +
        '</div>' +
        '<button type="button" class="' + CLOSE_CLASS + '" aria-label="Hide this note">&times;</button>' +
      '</div>';

    var view = banner.querySelector('.' + VIEW_CLASS);
    var track = banner.querySelector('.' + TRACK_CLASS);
    var close = banner.querySelector('.' + CLOSE_CLASS);
    var links = [];
    var counts = [];
    var entries = [];
    var dayKey = '';

    // Count down to the Android deadline in the notice. Once the deadline
    // passes, say that Android became a locked-down platform. After 31 January
    // 2027 the notice stops and only the holidays remain.
    function applyNotice(now) {
      if (!now) now = new Date();
      if (now >= noticeEnd) {
        banner.removeAttribute('data-urgency');
        return;
      }
      var left = Math.ceil((deadline - now) / 86400000);
      var urgency = now >= deadline ? 'past' : left <= 7 ? 'week' : left <= 30 ? 'month' : 'far';
      banner.setAttribute('data-urgency', urgency);
      var text = now >= deadline ? past : countdownText(deadline, now, notice);
      for (var i = 0; i < links.length; i++) links[i].textContent = text;
    }

    function tick() {
      var now = new Date();
      var key = now.getFullYear() + '-' + now.getMonth() + '-' + now.getDate();
      if (entries.length && key !== dayKey) {
        setCopies();
        return;
      }
      applyNotice(now);
      for (var j = 0; j < counts.length; j++) {
        var group = entries[j % entries.length];
        var text = group ? groupText(group, now) : '';
        counts[j].textContent = text;
        counts[j].hidden = !text;
      }
    }

    // Build the round again for the current width and day. One round of
    // holidays and the notice is measured first, then enough copies follow to
    // fill the strip.
    function setCopies() {
      var now = new Date();
      var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      entries = upcomingGroups(now);
      if (reduced) entries = entries.slice(0, 1);
      withNotice = now < noticeEnd;
      dayKey = now.getFullYear() + '-' + now.getMonth() + '-' + now.getDate();
      track.innerHTML = roundHTML(false);
      links = banner.querySelectorAll('.' + TEXT_CLASS);
      counts = banner.querySelectorAll('.' + COUNT_CLASS);
      applyNotice(now);
      tick();
      if (reduced) {
        track.style.animationDuration = '';
        return;
      }
      var show = view.clientWidth || window.innerWidth || 320;
      var round = track.scrollWidth || 1;
      var half = Math.max(1, Math.ceil(show / round));
      if (half > 6) half = 6;
      var extra = '';
      for (var r = 0; r < half * 2 - 1; r++) extra += roundHTML(true);
      if (extra) track.insertAdjacentHTML('beforeend', extra);
      links = banner.querySelectorAll('.' + TEXT_CLASS);
      counts = banner.querySelectorAll('.' + COUNT_CLASS);
      applyNotice(now);
      tick();
      // Keep about the same roll speed as before: one short line in 16 s.
      var halfWidth = track.scrollWidth / 2;
      track.style.animationDuration = Math.max(16, Math.round(halfWidth / 41)) + 's';
    }

    var timer = null;
    var resizeTimer = null;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(setCopies, 150);
    }

    close.addEventListener('click', function () {
      clearInterval(timer);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      banner.remove();
      try { localStorage.setItem(KEY, '1'); } catch (err) {}
      window.dispatchEvent(new Event('resize'));
    });

    host.appendChild(banner);
    setCopies();
    timer = setInterval(tick, 30000);
    window.addEventListener('resize', onResize);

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

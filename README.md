# john0ogletree.github.io/banner

The notice strip at the bottom of [john0ogletree.github.io/Link-in-bio](https://john0ogletree.github.io/Link-in-bio).

## In plain words

This is a small strip that rolls along the bottom of the page.
It holds the Android deadline notice. It also shows a countdown to every upcoming holiday, one after another.
The holidays sit on one horizontal line, with the notice once after the last holiday. On the holiday itself the countdown becomes a greeting.
The line repeats after itself enough times to fill the strip at any screen width, so every copy rolls after each other and the loop has no seam. The strip adds more copies when the window gets wider.
This repo is only for that strip.

## Words used here

- **Web manifest:** a small setup file. It gives the page a name, colours, and icons, and lets a visitor add the page to a phone home screen.
- **Tab icon:** the small picture in a browser tab. **Apple touch icon:** the picture on an iPhone or iPad home screen. **Home-screen icons:** the pictures on a phone's main screen.
- **Style sheet:** a file that tells the page how to look.
- **Service worker:** a small helper that saves copies of a page in the browser for offline use.
- **Class name:** a label in the page's text that tells the browser which style to use. For example, `.dock` is a class name.
- **Fixed holder:** a box that stays at the bottom of the screen.

## Files

- `banner.js` — the strip. It adds itself to the bottom of the page.
- `manifest.webmanifest` — the web manifest. It lets a visitor add the page to a phone home screen and open it full screen.
- `_includes/head-custom.html` — links the tab icon, Apple touch icon, and web manifest in the GitHub Pages page.
- `404.html` — the shared not-found page.

## How to add it to a page

Add the shared style sheet link and one script tag. The script does not hold up the page.

```html
<link rel="stylesheet" href="https://john0ogletree.github.io/css/kernel.css">
<script src="https://john0ogletree.github.io/banner/banner.js" async></script>
```

The strip gets its look from the shared style sheet. The strip stays dark. The countdown and notice text change color as the Android deadline comes: white while the deadline is far, amber in the last 30 days, light red in the last week, and pink-red on the day and after it. When the notice stops, the holiday countdowns return to white.
It goes into the page's `.dock` when the page has one, so it sits under the tip card. Without a dock, it gets a fixed holder at the bottom.
The **×** hides the strip for the current view. On john0ogletree.github.io/Link-in-bio, the service worker clears that saved choice at the start of each visit, so the strip shows again.

The notice counts down to the Android deadline, such as `Android will become a locked-down platform in 5 days, 6 hours, 12 minutes`. After the deadline it reads `Android became a locked-down platform`. It updates every 30 seconds.
The notice shows through 31 January 2027. Starting 1 February 2027 it is removed, and the strip keeps rolling only the holiday countdowns.

The holiday countdown sits on the same line as the notice in `.jao-banner-count`, inside the rolling track. The strip rolls every upcoming holiday after each other, then shows the notice once, then starts again. The countdowns update every 30 seconds.
It counts down to each holiday in turn, such as `Christmas is in 4 days, 5 hours, 14 minutes`. On the holiday itself it shows a greeting, such as `Merry Christmas`, `Happy New Year`, or `Happy Thanksgiving`. When the day starts, the list starts at the new next holiday.

- The holidays are New Year's Day, Martin Luther King Jr. Day, Valentine's Day, Presidents' Day, St. Patrick's Day, Easter, Mother's Day, Memorial Day, Juneteenth, Father's Day, Independence Day, Labor Day, Halloween, Veterans Day, Thanksgiving, Christmas, and New Year's Eve.
- Fixed dates use the date given. Martin Luther King Jr. Day is the third Monday in January. Presidents' Day is the third Monday in February. Easter is the western Easter Sunday. Mother's Day is the second Sunday in May. Memorial Day is the last Monday in May. Father's Day is the third Sunday in June. Labor Day is the first Monday in September. Thanksgiving is the fourth Thursday in November.
- New Year's Day is `Happy New Year` on 1 January and New Year's Eve is `Happy New Year's Eve` on 31 December.
- When two holidays share a day, both are named: `Juneteenth and Father's Day are in 3 days, 5 hours, 14 minutes`, and on the day it says `Happy Juneteenth and Father's Day`.

With reduced motion the strip does not roll. It shows only the next holiday and the notice, and the words wrap to fit the width.

The tab icon and home-screen icons are in the `icon` repo at `john0ogletree.github.io/icon/banner/`. The tab icon follows the light or dark setting of the device. The home-screen icons stay black on white.

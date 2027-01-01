# Changelog

Notable changes to banner.jao.life. Dates and times are Eastern Time (Augusta, Georgia), newest first.

## 2026-12-31

### 23:53 ET

- Stop showing the Android notice after 31 January 2027. From 1 February 2027 the strip keeps rolling only the holiday countdowns in white. Update the README.

### 23:49 ET

- Make the Android notice count down to the deadline, such as `Android will become a locked-down platform in 5 days, 6 hours, 12 minutes`, instead of naming the date. After the deadline it reads `Android became a locked-down platform`. Update the README.

### 23:44 ET

- Show the Android notice once after the full holiday list in each loop, instead of after every holiday, so it repeats much less. Update the README.

### 23:18 ET

- Roll every upcoming holiday after each other in the strip, each followed by the Android notice, instead of only the next holiday. On the holiday itself the entry shows its greeting. With reduced motion the strip shows only the next holiday and the notice. Update the README.

### 23:13 ET

- Repeat the rolling line enough times to fill the strip at every screen width, so all copies roll after each other instead of only two copies. The strip adds more copies when the window gets wider, keeps the same roll speed, and hides the extra copies when motion is reduced. Update the README.

## 2026-12-30

### 15:00 ET

- Update the remaining jao.life code comments to use the GitHub Pages addresses.

### 14:38 ET

- Update the remaining jao.life labels and description text to use the GitHub Pages addresses.

### 13:51 ET

- Move the banner to `https://john0ogletree.github.io/banner/`, remove the custom domain and CNAME file, and update the manifest and links.

### 12:47 ET

- Load the banner tab icon and home-screen icons from `icon.jao.life` and update the README.
### 12:18 ET

- Replace utility classes in the banner script with semantic component classes and drive urgency colors from `data-urgency` in `kernel.css`.

### 09:03 ET

- Restore the class names and markup used with the regular style sheet and drop the utility-only conversion names. Update the README.

## 2026-12-29

### 23:19 ET

- Let the countdown and announcement wrap onto separate lines when reduced motion is on and the screen is narrow, so the text stays readable.

### 23:11 ET

- Hide the second countdown copy when reduced motion is on.

### 18:00 ET

- Stop using `.jao-banner*` class names. The banner now uses utility classes only and `data-banner-root`, `data-banner-link`, `data-banner-close`, `data-banner-count` and `data-banner` attribute hooks. The urgency text colours, countdown styling and hover pause come from utilities too.

### 01:08 ET

- Name both holidays when two share a day, like Juneteenth and Father's Day. The countdown reads `Juneteenth and Father's Day are in 3 days, 5 hours, 14 minutes`, and on the day it says `Happy Juneteenth and Father's Day`. Update the README.

### 01:05 ET

- Count down to every holiday all year, not only Christmas and New Year. The banner always shows the next holiday: New Year's Day, Martin Luther King Jr. Day, Valentine's Day, Presidents' Day, St. Patrick's Day, Easter, Mother's Day, Memorial Day, Juneteenth, Father's Day, Independence Day, Labor Day, Halloween, Veterans Day, Thanksgiving, Christmas, and New Year's Eve. On the holiday itself it shows a greeting. Update the README.

### 00:57 ET

- Keep the strip dark in every urgency state and give the countdown and notice text the warmer colors instead: amber in the last 30 days, light red in the last week, and pink-red on the day and after it. Update the README.

### 00:48 ET

- Add a countdown to New Year in the same spot on the banner line. From 26 to 31 December it reads `New Year is in 2 days, 5 hours, 14 minutes`, and on 1 January it says `Happy New Year`. Update the README.

### 00:45 ET

- Put the Christmas countdown on the same horizontal line as the deadline notice, in front of it inside the rolling track, in place of the second line above the strip. Hide the second countdown copy when motion is reduced. Update the README.

## 2026-12-22

### 01:12 ET

- Point the Updates link in `404.html` at `updates.jao.life`.

## 2026-12-21

### 14:45 ET

- Add a Christmas countdown line above the notice from 1 December to 25 December, such as `Christmas is in 4 days, 5 hours, 14 minutes`, and `Merry Christmas` on 25 December. It updates every 30 seconds and hides outside December.
- Add `.jao-banner-count` styles in `css.jao.life/kernel.css` and note the countdown in the README.

## 2026-12-19

### 23:48 ET

- Use the colon responsive class names from `css.jao.life/kernel.css` in `banner.js`, such as `max-h-480:py-strip`, `max-w-240:gap-strip`, `motion-reduce:text` and `motion-reduce:hide`. The strip looks the same.

## 2026-12-18

### 11:49 ET

- Switch the SVG tab icon to a dark tile with white art in dark mode.

### 03:16 ET

- Use the new John Ogletree branded favicon, ICO fallback and app icons.
- Mark the 192 px app icon as maskable too.

## 2026-12-17

### 20:55 ET

- Add a small ICO favicon fallback for old browsers, bookmarks and crawlers.

### 20:40 ET

- Add a favicon and app icons, so the page shows its icon and can open full screen from a phone home screen.
- Add a web manifest and link the icons from the GitHub Pages page.

### 13:10 ET

- Remove the workflow that moved this repo's pointer in the root repo.

## 2026-12-15

### 14:06 ET

- Add a workflow that moves this repo's submodule pointer in the root repo as soon as `main` changes.

### 13:38 ET

- Update the embed example and the banner script comment to use `kernel.css`.

### 04:19 ET

- Use noreferrer on the notice link.

### 00:26 ET

- Use utility classes in the banner script.

## 2026-12-14

### 23:34–23:41 ET

- Move banner styles to the shared stylesheet at css.jao.life.
- Remove version parameters from the embed example.

### 15:08–15:24 ET

- Roll the notice across the strip.
- Add the reduced-motion view and remove the URL from the notice text.
- Show the strip again on each visit.

### 14:04–14:57 ET

- Start the repository with a banner and Christmas countdown, then return to the EAS notice style and keep only the strip.
- Add the strip with one script tag.

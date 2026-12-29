# Changelog

Format: [Keep a Changelog](https://keepachangelog.com), newest first.

## 2026-12-29 – feat: financialpanda.org opens in English

### Changed

- financialpanda.org opens in English, because the English films lead there. Its Polish page is at `/pl/`.

## 2026-12-29 – fix: the English page says that summaries of news are in Polish

### Fixed

- The English page says that the summaries of news are in Polish for now, and its film of a report no longer shows them.

## 2026-12-29 – feat: version 4.1, films of the app, interactive sections and better SEO

### Added

- The page shows the app: films of the stock ideas, a company report, the insiders and the AI reader, in Polish and in English, and films of
  the Grumpy Panda's report and verdict with links to a sample.
- Things to click: news filtered by their score, a switch that removes irrelevant insider trades, a glossary, tabs. Waving flags of
  Poland and the USA, numbers that count up, sections that appear while scrolling. People who turned animations off do not get them.
- New sections: news by email instead of push notifications, insiders, Poland and the USA in one app, the YouTube channel (Polish or
  English), price and free months, more questions and answers.
- Search engines: new titles and descriptions, a picture for shared links in both languages, data about the app, the film and the questions
  (schema.org), a page for wrong addresses (404).

### Changed

- Version 4.1.
- Links to the app open it in the language of the page. The Polish page opened the app in English for new users.
- The free period is 3 months, as in the pricing. The page said one month.
- The page is lighter: a logo of 36 KB instead of 720 KB, no jQuery, sliders and icon fonts. Films are downloaded only when they are on the
  screen.

### Fixed

- The white wave under the header covered the logo instead of the whole width.
- The English page says that it is in English (`lang`), and both pages name the English one for other languages, as the sitemap does.
- financialpanda.org gives the sitemap of financialpanda.pl, because its pages are copies.

### Removed

- Hidden sample texts of the template (Lorem ipsum, a foreign address and email) that search engines could read.

## 2026-12-26 – feat: questions and answers for ChatGPT and other search engines

### Added

- Questions and answers about Financial Panda on the Polish and English page, also as data (schema.org) for ChatGPT and other
  search engines.

### Changed

- The title says what Financial Panda is for.

## 2026-12-26 – fix: right addresses of the English page and of the .org copy for search engines

### Fixed

- The English page tells search engines that its own address (`/en/`) is the right one; until now it pointed to the Polish page.
  Both pages link to each other as language versions, and the English one is in the sitemap.
- financialpanda.org tells search engines that the pages of financialpanda.pl are the original ones.

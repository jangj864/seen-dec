# SEEN — Issue 03 / December 2026

A bilingual film magazine inside a walkable Christmas cinema.

- Website: https://jangj864.github.io/seen-dec/
- Repository: https://github.com/jangj864/seen-dec

## Preview locally

Run `python3 -m http.server 4173 --directory dist`, then open http://localhost:4173.
Keep the server running while using this local URL. The published website works without a local server.

## This edition

- Santa visitor, elf NPC hosts, Christmas trees, presents, wreaths and steady warm garlands throughout the lobby, arcade and four auditoriums.
- Bilingual articles about Home Alone, Elf and It’s a Wonderful Life, with studio publicity images.
- Five December 2026 US release previews: Violent Night 2, Behemoth!, Avengers: Doomsday, Dune: Part Three and Jumanji: Open World. Studio data was checked on 15 November 2026; schedules may change. This is an editorial snapshot, not a live movie API.
- Thirty bilingual arcade questions: directors, actors’ eyes and film trivia. The magazine bonus round uses the same seasonal question bank.
- Walking, seating, jumping, article reading, watchlists, film recommendations and opt-in synthesized sound.
- Comments and arcade scores are stored on the current device. If browser storage is blocked, the current visit still works. This edition does not connect to the original SEEN database or mix its comments and rankings.

## Validation and deployment

Run `node --test tests/*.test.cjs` for script compilation, local resources, translations, navigation and scoring checks. Browser checks live in `tests/*.browser.cjs` and use Playwright with Chrome.

GitHub Pages publishes `dist/` through `.github/workflows/pages.yml` on pushes to `main`. The workflow checks the site before uploading its static artifact. GitHub Pages must use GitHub Actions as its publishing source.

This repository publishes Issue 03 separately from the original `jangj864/seen` repository. No original-site deployment is required.

## Credits

Publication and original visual direction: Jinhyeok Jang. Christmas adaptation and editorial copy developed with AI assistance. Film images remain the property of their copyright holders. Exact image URLs and credits are in `dist/assets/film-poster-sources.json` and `quiz-credits.html`. The original portrait attributions remain in `dist/assets/quiz-photo-credits-issue02.json`.

`backend/` preserves the original service schema references for legacy tests; these are not executed by this edition or its deployment.

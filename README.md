# Full Marks 2.0.1 | Live questions

## Install on your current GitHub Pages site

1. End active games and keep your current GitHub commit as a rollback point.
2. Extract this ZIP. Upload the **contents** (not the containing folder) to the same repository and publishing directory you use for Full Marks.
3. Replace `index.html`, `sw.js` and the assets with the packaged versions, including new `assets/live-sources.js`. You may delete the old `assets/question-bank.js`, which is no longer loaded or needed.
4. Commit the changes together and wait for GitHub Pages to finish deploying.
5. Close any existing quiz tabs and reload https://bigd0205.github.io/Quiz/ when the deployment has finished. The homepage version reads **2.0.1**. Start a new quiz, rather than resuming a pre-update checkpoint containing old questions.
6. Test a short quiz and then test a multiplayer room with a separate device. No account or new API key is needed for the default sources.

## What changed

- Everything clears conflicting game format settings (including Survival and Specialist); it plays all eligible selected rounds. Solo excludes the three rounds requiring a group. If a source fails, the host chooses Retry or Skip; no auto-skipping or text replacement of media questions.
- Removed offline trivia bank and offline-only option. New factual questions are fetched or generated from live source data as rounds are prepared. The next suitable round is prepared in the background; music is requested when its round begins rather than far in advance.
- Duplicate filtering uses source IDs, normalised question text, media identity and the local device's recent-question history (up to 15,000 stored identifiers). This reduces repeated questions in a game or between games. It is not semantic AI deduplication across different sources or across devices.
- General knowledge: The Trivia API, Open Trivia Database and Wikipedia. Scotland and UK/Ireland rounds use live category discovery. Wikipedia clue rounds combine live category browsing with the original seed-topic mechanism.
- Current affairs and celebrity rounds continue to use Wikipedia's current-events pages and existing RSS-based news integrations.
- Film questions are generated using current Wikipedia article data. The app searches Wikimedia Commons for freely licensed stills with attribution and, where appropriate for a release-year question, uses the existing Wikipedia film thumbnail. A film's thumbnail may be a poster rather than a still. Photos are not shown on film-identification questions if they might disclose the title. Movie clips were not added.
- Music retains the original media-source mechanism. Audio must be supplied for a question to enter that round. Availability, playback policies and provider support can differ across devices; no music is bundled. A blocked clip can be retried, replaced through Quizmaster controls or skipped.
- Photo rounds require an actual picture URL. If the image source fails during preparation, retry the round. If the image fails on a device during play, replace or skip the question.
- Higher/Lower, Top Ten, flags and maps generate questions from live country metadata. Connection and Eliminator generate from category or trivia responses. Historical order and closest-wins use Wikipedia On This Day.
- Memory boards are generated randomly. Draw, Emoji, survey and optional custom rounds use the original puzzle/prompt mechanisms rather than a factual offline question bank. They do not require a news or trivia source; their recent prompts are checked for repeats. Explicit custom-question packs remain available if you choose them.
- Daily challenge now requests new questions on each attempt rather than reusing a deterministic offline bank. Scores remain local.

## Important limitations

Full Marks runs on static GitHub Pages without a backend or API key. It builds questions from public data using templates, not an LLM. Live services may be rate limited, change APIs, produce misleading data, or be inaccessible. A source error stops the selected round and asks the host what to do. A round may return fewer than the requested number of valid new questions; the introduction states the number and offers a retry. Free sources do not guarantee an unlimited supply or perfectly accurate questions. Report question issues with the existing report button.

IMDb's licensed metadata API is not included, and the application does not scrape IMDb. Film data uses Wikipedia and Wikimedia Commons. Movie clips were not included because freely licensed, accurate clips are not consistently available. The current film stills/artwork depend on what the image providers return; not every movie question has a picture.

All existing local profiles and saved quiz setups remain on the device. Existing custom questions and player stats are retained. Private leagues and checkpoints are local, not global accounts. Internet is required for live quizzes. The service worker still caches the local interface for installation or reopening, but it does not cache an offline question bank.

## Testing

Run `node tests/engine.cjs`. The engine tests use synthetic network responses and test every round transition, source failure/Retry/Skip, media-presence rules, fresh-question exclusion and existing scoring. They do not contact actual providers or play audio. See `tests/last-run.txt` for results. After deploying, live media and each live API must be checked in the actual browsers/devices you plan to use. An attempted local headless-browser run was blocked by the missing Chromium executable; the new version has not been deployed or visually tested on your GitHub site.

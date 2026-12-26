# Full Marks 2.0.0

A drop-in update for the existing Full Marks GitHub Pages quiz. No build step, login or new API key is necessary for the default version.

## Install on GitHub Pages

1. End active version 1 quiz rooms first. Save or tag the current repository as a rollback point.
2. Extract this ZIP. Copy the **contents** of this folder, not the parent folder, to the repository's existing Pages publishing directory (usually the root of its configured branch).
3. Commit the replacement index.html plus the assets directory, manifest.webmanifest and sw.js. README and tests are optional for the published site; the supplied GitHub Actions workflow runs the tests if added.
4. Wait for GitHub Pages to finish deploying. Visit https://bigd0205.github.io/Quiz/ and confirm the title says Full Marks 2.0.
5. Hard refresh the page on devices that had version 1 open. Start a test room and join from a separate device. Version 2 uses six-letter room codes and a different multiplayer protocol, so version 1 devices cannot join. Do not switch versions in the middle of a game.
6. On a supported browser, use Add to Home Screen or Install. The packaged application shell can work offline after a successful online visit. Multiplayer and live sources still need a connection.

The alternative Full-Marks-2.0.html is a self-contained drop-in version: rename it index.html and replace the existing file. It does not include the separate install/offline assets. The ZIP is recommended.

## What changed

- Six multiplayer game formats: quickfire, classic, party, teams, survival, specialist subject. Solo and daily play are separate homepage choices.
- 17 original rounds retained, plus Connection, Top Ten, Memory, Extreme Close-Up, Higher or Lower, People's Choice, Eliminator, custom questions, curated general knowledge, Scotland and British & Irish packs. Practice and wager are optional stages.
- 89 original stable trivia questions, plus offline list, ordering, map, bluff, memory, comparison and other round-specific question sets. Daily dates use UTC and a seeded question selection.
- Tactical cards: Double Down, 50/50, Second Chance, Extra Time, Bank It, Comeback. Up to three cards per game and one per question. Extra Time adds ten seconds for everyone, once per question. Bank It applies to wager rounds. Comeback only applies to players behind the leader. Jokers remain separate.
- Actual room-based survey voting (not a claimed external survey), Top Ten typed responses with a small unique-answer bonus, memory object grids, close-up zoom using the existing picture round image source.
- Local custom question editor, setup templates, import/export packs, round ordering, per-round length, difficulty/category settings, offline-bank preference, practice, and room lock.
- Quizmaster panel, preview of already prepared upcoming questions, replace with a backup question, skip without awarding points, score adjustment, question reports, full-screen display, CSV and checkpoint export.
- Player profile, category accuracy, achievements, recent history, daily personal bests, local private leagues, optional avatar, device vibration and five visual themes.
- Six-letter room codes, reconnect tokens, message validation, active-game room lock, limited public-room membership, reduced bluff score scaling, round-local fallback and duplicate tracking.

## Important limitations

- Profiles, private leagues, daily personal bests, custom questions and saved templates use local browser storage. Use export/import to move them. These are not online accounts, global rankings or cross-device cloud sync. A trusted server/database would be needed for those.
- Host migration is manual: save a private checkpoint, close the old host, restore on a replacement device using the restore button. Persisted scores and prepared questions are retained; a question in progress can restart. This is not automatic failover after a total device loss. A checkpoint contains answers and reconnect tokens; do not distribute it to players.
- The host remains the authoritative scorer. Six-letter codes and private reconnect tokens improve casual-room access control but are not enterprise-grade authentication or tamper-proof competitive scoring. Existing public relay infrastructure remains. Players who know a room code can join when it is open.
- The live Wikipedia, trivia, news, image, music-preview and signalling services are the original app's external dependencies. Their availability and terms can change. The new offline bank avoids live fetches for supported rounds, but picture/audio rounds may switch to category-related text questions when sources are unavailable. Music previews are not downloaded or bundled. If a media item fails during play, use Quizmaster > Replace this question or report it.
- The daily challenge is deterministic, not a verified global competition. New daily questions recycle the local bank. Exact difficulty control is strongest for curated questions and trivia; specialised source-generated rounds use their original selection logic. The Top Ten list is a curated factual list, not necessarily a popularity ranking.
- Memory uses a generated nine-object visual board rather than a photograph. Extreme Close-Up uses zooming pictures when the existing image source succeeds.
- Teams use combined points; the host can switch players between teams before play. Keep team sizes balanced. Survey rounds require at least two participants.

## Verify before a group quiz

- Run `node tests/engine.cjs` with Node 22+.
- Check the homepage and a 390-pixel mobile display.
- Launch solo and complete a quickfire game; check results in My stats.
- Start a shared-screen room, scan its QR code on a separate phone, and reconnect after refreshing the phone.
- Test a live-media round with your chosen browser and network. A blocked source should show a fallback or a media warning.
- Use a second host device to test private checkpoint restore; prevent simultaneous hosts with the same room code.
- Install from Chrome/Edge/Android when supported. On iOS, use Safari's Add to Home Screen. Offline solo play needs the cached application shell.

The automated test suite uses deterministic local mocks for the DOM, timer and network boundary. The engine tests are not a complete visual or internet multiplayer test.

# Full Marks 3.2.0

A multiplayer quiz for one room or many. It runs on GitHub Pages with no accounts, no keys and no server of its own.

## Install

1. Finish any game in progress.
2. Unzip, then upload everything inside to the same GitHub repository, replacing the old files.
3. Commit, wait two or three minutes, then close and reopen every quiz tab. The home page should say 3.2.0.
4. Open Settings and press **Check every round**. It asks each round for questions from the live sources and lists any that fail.

## New in 3.2.0

- **Reading time.** Long questions get extra seconds, worked out from their length. The speed bonus does not start to fall until that time has passed. Family level gets more. Long answer notes stay up longer too.
- **Daily challenge.** The same ten questions for everyone on the same date, with a score to share and a streak. Your first score of the day is the one that counts.
- **Family pack.** Your own photos and facts as a round. Find it in Quiz library, or in setup under Save, load and room tools.
- **Quick start.** 15, 30 or 60 minutes at the top of setup.
- **Buzzer night.** First to buzz answers out loud. Players take turns to mark, or pick one quizmaster in Extra rules.
- **Catch-up scoring.** The last round counts double and anyone 2,000 behind earns a quarter extra. Off unless you tick it or use Quick start.
- **Sing the next bit.** The clip cuts out, one player carries on, everyone else votes.
- **Tournament.** Knockout pairs, five questions a match, with a bracket.
- **Late joiners.** The code works during a game. New players start on the average score.

Family pack photos stay in the browser of the device where you added them. Use Save pack to a file to move or back them up. During a game a photo goes to the players in the room and nowhere else.

## Fixed in 3.1.0

- Flags and shapes, Drop a pin, Top Ten, Higher or Lower, The Impostor, Real or Ridiculous, Lost Tourist and The Auction work again. Country facts now travel with the app.
- Rounds no longer run dry. New questions come first. When a round has used everything, the question asked longest ago returns.
- Scotland, British & Irish, Who or what am I?, Mystery Person and Before They Were Famous use well-known subjects. The clues are still written live from Wikipedia.
- The Connection has its own puzzles. Bluff leaves out answers that give nothing away. Closest wins and Put it in order mix famous events with live ones.
- How Much?! asks about film budgets and box office. Six Degrees of Hollywood has well-known actors built in.
- The Eliminator no longer uses very long questions.
- Music rounds avoid repeating the same artists.
- Typed country answers accept short names such as USA and small spelling slips.
- The sound button is at the top and the sound plays by itself where the browser allows it.
- One award per achievement, correct grammar in challenges, and a much shorter setup page.

## Where questions come from

The Trivia API, Open Trivia Database, Wikipedia, news headlines, Deezer and iTunes previews, World Bank populations, and lists inside the app. Live services can change or close. A round that cannot reach its source lets the host retry or skip.

Country data: world-countries (ODbL), GeoNames (CC BY 4.0), World Bank (CC BY 4.0). Wikipedia text is CC BY-SA 4.0. The Trivia API is for non-commercial use.

## Tests

`node tests/engine.cjs` plays every round with made-up data, including with all outside services switched off. It cannot tell you whether a live service is up. Use **Check every round** on the real site for that.

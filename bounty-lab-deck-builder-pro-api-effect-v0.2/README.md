# Bounty Lab v0.1

A premium mobile-first React/Tailwind prototype for an unofficial card-game training companion.

## What is included

- Mobile-first app shell
- Dark premium visual identity
- Bottom tab navigation
- Home Dashboard
- Ask the Judge
- Opening Hand Gym
- Saved Decks
- Deck Doctor Report
- Battle Journal
- Profile / settings / disclaimer
- Mock rules database
- Mock saved decks
- Mock battle journal
- localStorage persistence
- PWA-ready manifest placeholder

## Setup

```bash
npm install
npm run dev
```

Open the local Vite URL in your browser.

## Build

```bash
npm run build
npm run preview
```

## Mock logic

### Ask the Judge

`src/data/mockData.js` stores a starter rules database. The Judge screen filters rules by:

- text query
- alternate wording
- category chip

Each answer uses this structure:

- Short Answer
- Beginner Explanation
- Detailed Explanation
- Example
- Common Mistake
- Related Questions

### Opening Hand Gym

`src/utils/analysis.js` contains:

- `expandDeckCards(deck)`
- `shuffleCards(cards)`
- `drawOpeningHand(deck)`
- `rateOpeningHand(hand, deck, wentFirst)`

The hand starts at 50 points and adds/subtracts points using early plays, searchers, 2k counters, curve quality, brick risk, Events/Stages, and synergy tags.

Score mapping:

- 85–100: Snap Keep
- 70–84: Keep
- 55–69: Risky Keep
- 40–54: Mulligan
- 0–39: Hard Mulligan

### Deck Doctor

`analyzeDeck(deck)` scores:

- curve health
- counter package
- early game
- defense
- consistency
- brick risk
- overall score

It generates tone-forward problems and suggested fixes using rules-based checks.

### Battle Journal

Journal entries are stored in localStorage. Pattern insights are generated from:

- loss count
- first/second trends
- most common mistake
- turn where control was lost
- repeated underperforming cards

## Suggested next build

1. Add Deck Builder Lite with create/edit/delete cards.
2. Expand the rules database and add official-source links.
3. Add rule answer verification dates and confidence workflow.
4. Store decks and journal entries in Supabase.
5. Add proper auth.
6. Convert the prototype into an installable PWA.
7. Add Matchup Lab only after the core loop is useful.

## PWA conversion path

This prototype already includes `manifest.webmanifest` and SVG icons. To make it production PWA-ready:

1. Add `vite-plugin-pwa`.
2. Register a service worker.
3. Cache the app shell and static assets.
4. Add offline-safe localStorage fallbacks.
5. Add install prompt UX.
6. Test with Lighthouse PWA checks.
7. Use real generated PNG maskable icons for Android/iOS compatibility.

## Legal/IP direction

Bounty Lab is an original unofficial training prototype. It avoids official logos, publisher branding, copyrighted anime artwork, official card art, and official-looking visual identity.

Rules content in this prototype is educational mock content and should be verified against current official documents before competitive use.

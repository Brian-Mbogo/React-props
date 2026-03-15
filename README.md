# React Props (Players Cards)

A small React app that displays a list of player cards using props (`Player`) and a data array (`players`), styled with React-Bootstrap.

## Features

- `Player` component renders: `name`, `team`, `nationality`, `jerseyNumber`, `age`, `imageUrl`
- `PlayersList` maps over `players` and displays responsive cards
- Image fallback: if an external image fails to load (offline/hotlink blocked), it falls back to a local placeholder (`src/assets/player-placeholder.svg`)

## Project Structure

- `src/Player.js` — single player card UI (props + default props)
- `src/PlayersList.js` — renders the list of players
- `src/players.js` — player data array (including `imageUrl`)
- `src/assets/player-placeholder.svg` — local fallback image
- `public/players/` — optional local player photos (recommended for offline use)

## Getting Started

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Edit Players

Update `src/players.js`:

```js
{
  name: 'Player Name',
  team: 'Team',
  nationality: 'Country',
  jerseyNumber: 10,
  age: 25,
  imageUrl: 'https://example.com/photo.jpg'
}
```

`

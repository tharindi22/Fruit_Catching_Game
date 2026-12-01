# Fruit Catch

A fruit-catching browser game built for CIS046-3 Software for Enterprise (University of Bedfordshire).
Move the basket to catch fruit, avoid bombs, and solve a Banana puzzle when the time runs out.

## How to play
- Move the basket with the mouse or the left and right arrow keys.
- Catch fruit for points (banana 3, apple 2, other fruit 1). Reach the target score to complete the level and unlock the next one.
- Catching a bomb ends the game.
- When the timer reaches 0, a Banana puzzle appears. A correct answer gives +15 seconds. A wrong answer ends the game.
- Guests can play levels 1 and 2. Registered players can play all 5 levels, and their progress and scores are saved.

## Features
- 5 levels with their own time, speed, bomb chance and target score (set in `client/src/levels.js`)
- Login with email and password, or with Google
- Forgot Password with a one-time reset link sent by email
- Level lock decided by the server, progress and scores saved in MySQL
- Leaderboard with the top 5 best scores
- Sound effects, pictures from an API, pause screen, and sound on or off

## Tech stack
- Frontend: React (Vite), Tailwind CSS, React Router
- Backend: Node.js, Express
- Database: MySQL
- External services: Banana API, Freesound API, Iconify API, Google Identity Services, SMTP email

## Project structure
```
fruit_catch/
├── client/    React app (pages in src/pages, level settings in src/levels.js)
├── server/    Express API (routes in routes/, database.sql)
├── Designs/   Figma screens
└── README.md
```

## How to run it

You need Node.js 20 or newer and MySQL.

1. Get the code
   ```
   git clone https://github.com/tharindi22/Fruit_Catching_Game.git
   cd Fruit_Catching_Game
   ```
2. Create the database: open `server/database.sql` in MySQL Workbench and run it.
3. Start the server
   ```
   cd server
   copy .env.example .env
   npm install
   npm run dev
   ```
   Open `server/.env` and fill in the values (see the table below).
4. Start the client in a second terminal
   ```
   cd client
   copy .env.example .env
   npm install
   npm run dev
   ```
5. Open http://localhost:5173

## Settings (.env files, never pushed to GitHub)

| File | Name | Needed for |
|---|---|---|
| server/.env | `PORT`, `CLIENT_URL` | The server address and the allowed React address |
| server/.env | `JWT_SECRET` | Signing the login token (any long random text) |
| server/.env | `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | The MySQL connection |
| server/.env | `GOOGLE_CLIENT_ID` | Google login (same value as in the client) |
| server/.env | `FREESOUND_API_KEY` | Sound effects (without it the game is silent) |
| server/.env | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | Reset emails (without them the link is printed in the server terminal) |
| client/.env | `VITE_GOOGLE_CLIENT_ID` | The Google login button |

Google login needs an OAuth Client ID from Google Cloud Console, with `http://localhost:5173` added as an authorised JavaScript origin.

## The four themes in my code

| Theme | Where to find it |
|---|---|
| Version control | Git and GitHub: `main`, `develop` and feature branches merged by pull requests, with the tags `v0.1-auth`, `v0.2-game`, `v0.3-api` and `v1.0-final` |
| Event-driven programming | `client/src/pages/Game.jsx` (mouse, keyboard, timer, game loop, collisions, pause), `BananaPopup.jsx` (answer events) |
| Interoperability | `server/routes/banana.js`, `sounds.js`, `client/src/images.js`, Google login in `auth.js`, email in `mail.js` |
| Virtual identity | `server/routes/auth.js` (bcrypt, JWT in an httpOnly cookie, Google login), `password.js` (reset tokens), `middleware.js` and `game.js` (level lock) |

## Server API

| Route | Purpose |
|---|---|
| `POST /api/register`, `/api/login`, `/api/google-login`, `/api/logout` | Accounts |
| `GET /api/me` | Who is logged in |
| `POST /api/forgot-password`, `/api/reset-password` | Password reset |
| `GET /api/banana/puzzle`, `POST /api/banana/answer` | Banana puzzle |
| `GET /api/sounds` | Sound links from Freesound |
| `POST /api/game/start` | May this player open this level? (guest lock) |
| `POST /api/game/finish` | Save the score and unlock the next level |
| `GET /api/progress`, `GET /api/leaderboard` | Progress and top scores |

## Testing

| # | What I tested | Expected result | Result |
|---|---|---|---|
| 1 | Create an account with a new email | Account created, logged in | |
| 2 | Create an account with an existing email | "This email is already registered." | |
| 3 | Login with a wrong password | "Wrong email or password." | |
| 4 | Continue with Google | Logged in, and a new user has no password hash | |
| 5 | Forgot Password, then use the link | New password works, and the link cannot be used twice | |
| 6 | Guest opens level 3 (browser and direct request) | Guest Limit page, and the server answers 403 | |
| 7 | Catch a fruit, then a bomb | Pop sound and score, then explosion and Game over | |
| 8 | Timer reaches 0, Banana answer correct | +15 seconds and the game continues | |
| 9 | Timer reaches 0, Banana answer wrong | Game over | |
| 10 | Banana puzzle with the server stopped | Try again and End game buttons | |
| 11 | Reach the target score as a registered player | Level Complete, and the next level unlocks in the database | |
| 12 | Log out and log in again | Level and best score are remembered | |
| 13 | Open /game/4 while only level 2 is unlocked | Sent back to Level Select | |
| 14 | Open the Leaderboard | Top 5 best scores, highest first | |

## External services, credits and references
- Banana API by Marc Conrad, University of Bedfordshire: https://marcconrad.com/uob/banana/doc.php
- Freesound API (sounds are filtered to Creative Commons 0): https://freesound.org/docs/api/
- Iconify API (pictures): https://iconify.design. Emoji graphics: Twemoji by Twitter, Inc and other contributors (CC-BY 4.0)
- Google Identity Services (OAuth 2.0 sign-in)
- Libraries: React, Vite, Tailwind CSS, React Router, @react-oauth/google, lucide-react, Express, cors, cookie-parser, bcryptjs, jsonwebtoken, mysql2, dotenv, google-auth-library, Nodemailer

## Use of AI
Parts of this code were written with the help of an AI assistant (Claude, by Anthropic), including the game loop, the API routes and the page layouts. Files with AI help say so in a comment at the top. I reviewed and tested the code, and I can explain every file.

## Known limitations
- The browser sends the final score, so a player could send a fake one. The server only checks that the score is sensible and that the level is unlocked.
- Banana puzzle answers are kept in the server's memory, so a server restart clears them.
- There is no rate limiting on login or password reset.
- The game runs on a local computer. Putting it online would need HTTPS and `secure` cookies.

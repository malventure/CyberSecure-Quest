# Cyber Secure Quest

A static, responsive cybersecurity learning game built with semantic HTML, custom CSS, Bootstrap 5, Bootstrap Icons, and vanilla ES modules. It uses a Promise-based mock API and browser local storage so the frontend can later be connected to Laravel.

## Run locally

Because the JavaScript uses native ES modules, use a static HTTP server rather than opening `index.html` directly (many browsers block module imports from `file://`).

From the project folder, run one of:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>. No npm, bundler, or build step is needed. Bootstrap and Bootstrap Icons are loaded from CDNs, so those assets require an internet connection; the application logic and mock data are local.

## Demo login

- Email: `agent@cyberquest.test`
- Password: `Quest123!`

A new account created from the sign-up tab is also stored locally and can be used to log in again in the same browser.

## Folder structure

```text
cyber-secure-quest/
├── index.html
├── onboarding.html
├── dashboard.html
├── room.html
├── css/
│   └── styles.css
├── js/
│   ├── api.js
│   ├── state.js
│   ├── auth.js
│   ├── quiz-engine.js
│   ├── rooms.js
│   ├── app.js
│   ├── onboarding.js
│   ├── dashboard.js
│   └── room-page.js
└── assets/
```

## Progress and scoring rules

- The onboarding quiz contains 10 questions and sets the initial score to the percentage correct (0–100).
- Room pass mark: **70%**. Room 1 is unlocked initially; passing a room unlocks the next room.
- First successful completion can award up to the room's weight: Room 1 = 8, Room 2 = 10, Room 3 = 12, Room 4 = 15. Award = rounded weight × quiz percentage.
- Score is capped at 100. Repeating a completed room awards only points for improvement over the previous best percentage, so repeating the same result cannot farm points.
- A failed attempt does not award points. All attempts are retained in local state.

## Laravel integration map

`js/api.js` is the only service boundary used by page controllers. Replace the mock method bodies with `fetch()` calls and keep the method signatures stable:

| Mock method | Suggested Laravel endpoint |
|---|---|
| `signup()` | `POST /api/register` |
| `login()` | `POST /api/login` |
| `logout()` | `POST /api/logout` |
| `getUser()` | `GET /api/user` |
| `getRoom(id)` | `GET /api/rooms/{id}` |
| `submitQuiz({type: "onboarding"})` | `POST /api/scores` |
| `submitQuiz({type: "room", roomId})` | `POST /api/rooms/{id}/attempts` |

`js/state.js` is a small repository abstraction for the local demo. In production, move authoritative score calculations, room unlock rules, and attempt validation to Laravel. The server should return the updated user/progress resource; the frontend should render that response rather than trust client-submitted scores. Use Laravel session cookies or bearer tokens according to the backend's authentication design, and configure CSRF/CORS appropriately.

## Reset demo data

In the browser console, run:

```js
localStorage.removeItem("csq_state");
localStorage.removeItem("csq_demo_user");
location.reload();
```

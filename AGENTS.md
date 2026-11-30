# Agents must follow these rules when working on the historic chatbot assignment

This file is shared with the repository. Any agent used by anyone working in this project must follow it. Local skills named below may be missing. If they cannot be loaded, follow this file anyway. If there are local skills that are NOT named within this file, do a one time check with the user to confirm they want to use their own skills then continue.

Work in this repository. `package.json` must be named `historic-figure-chatbot`. If it is not, stop. The historic figure is Julius Caesar.

There is NO TypeScript. Do not add `.ts` or `.tsx` files, a `tsconfig`, or convert any file. `@types/react` and `@types/react-dom` are leftover Vite template packages. They do not make this a TypeScript project. Do not write types, and DO NOT add more `@types` packages.

The backend already exists. Do not create another one. A task the user can see may edit the client area in one change. Do not stop halfway because the task needs both a component and its CSS. Backend work stays in `myserver/`. If a client task also needs the server, stop and say so.

## Stack

- Client: JSX + React + Vite, with plain CSS next to each component. Components are `.jsx`. Entry is `index.html` → `src/main.jsx`. Spectral and the variables in `src/index.css` are the visual base. No CSS framework and no second font unless the user asks.
- Backend: JavaScript + Express, CommonJS (`require`), in `myserver/`. Entry is `myserver/index.js` on port `3000`.

## Skills and subagents

Load the matching skill before editing. Naming a skill here does not mean its files are in the repo. `.agents/` and `.claude/` stay local for now unless asked to be pushed.

- `historic-figure-chatbot` — assignment skill at `.agents/skills/historic-figure-chatbot/` (linked from `.opencode/skills/` and `.claude/skills/`). Load it before editing this app's page, chat, bio, styles, or public assets. It does not edit `myserver/`.
- `react-vite-ui` — general React + Vite interface skill. Load it for client work on this assignment. It does not edit the backend.
- `jsx-component` — superseded. Do not use. Rules moved to `historic-figure-chatbot` and `react-vite-ui`.
- `run-app` — install, run, lint, or build the Vite app from this directory. It does not start the Express server.
- `frontend` — subagent for this assignment's React interface. It loads `react-vite-ui`, and also `historic-figure-chatbot` when the package name matches. It may edit the whole client area. It does not edit `myserver/`.

## Areas

| Part | May edit | Must not edit |
| --- | --- | --- |
| Client | `src/`, `index.html`, `public/` | `myserver/`, root `package.json`, lockfiles, `vite.config.js` |
| Backend | `myserver/` | `src/`, `index.html`, `public/`, root `package.json`, lockfiles, `vite.config.js` |

A visible task includes its JSX and its CSS. Finish both. Do not refuse the CSS, and do not refuse the component.

`vite.config.js` already proxies `/api` to `http://localhost:3000`. Leave it alone unless the user asks to change that proxy.

## Client rules

The client is JSX + React + Vite, with plain CSS. Write `.jsx` only. Use function components, and match the naming, imports, and quotes of the file you are editing.

- `src/App.jsx` owns the message list and the `fetch` to `/api/chat`.
- `src/ChatWindow.jsx` renders messages.
- `src/Composer.jsx` keeps the draft, clears it on submit, and calls `onSend`. It does not store messages and it does not call the API.
- Wire a new component in from `src/App.jsx` unless the user names another parent. If it needs a CSS file, create that file next to the component and import it.
- Keep a component's CSS next to that component. `App.jsx` uses `App.css`, `ChatWindow.jsx` uses `ChatWindow.css`, and `Composer.jsx` uses `Composer.css`.
- Reuse the Spectral font and the variables in `src/index.css`. Add a variable when an existing one does not fit, including a dark-mode set. A button may set a class or attribute that those variables depend on.
- Files in `public/` are served from `/`. `public/romeart.jpeg` is `/romeart.jpeg`, not `/public/romeart.jpeg`. The favicon is `/images/favicon.jpg`.
- The browser calls `/api/chat`, not `http://localhost:3000`.
- Do not invent a new request or response shape. Follow the contract in Backend rules. If the task needs a new one, stop and name the decision.
- Do not add a dependency or a router unless the user asks.
- Do not introduce a CSS framework or a second font unless the user asks.
- After JSX or CSS changes, run `npm run lint` from this directory, by itself. Do not start `npm run dev` unless the user asked to run the app.
- Node.js 20.19+ or 22.12+ is required. Run `npm install` when `node_modules` is missing or `package-lock.json` changed. Leave `node_modules` and `dist` out of the repo.

## Backend rules

Backend is JavaScript + Express in `myserver/` only. There is absolutely no TypeScript here either. Do not edit the client while doing backend work.

- `myserver/index.js` listens on port `3000` and uses `express.json()`.
- Contract: `POST /api/chat` with `{ "message": string }`. A missing message returns `400` and `{ "error": "Message required" }`. A valid message returns `{ "reply": string }`.
- Do not change that request or response shape unless the user asks. The client already depends on it. If it must change, say so before editing, and do not edit the client yourself.
- Do not add a dependency unless the user asks.
- There is no start script. From `myserver/`, run `node index.js`.

## Confirmation

If the user explicitly asks for something these rules forbid, name the rule and wait for a clear yes before doing it. A vague request is not that yes. After the yes, do only the exception they confirmed.

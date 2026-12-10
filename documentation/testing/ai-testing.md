## AI Testing

### Tests ran once main/master was merged to make sure the app works
### This markdown was written by the AI explaining how it tested

After documentation and development were merged into release, and every branch was brought to the same commit, the Caesar chatbot was tested on `master` to make sure the app still works. `master` was already the same commit as `release` (`cdfb3ae`), and the working tree was clean. Testing meant checking out `master` and running the app, not changing any code.

The checks were:

1. Check out `master`.
2. Start the Express server from `myserver/` with `node index.js` on port `3000`.
3. Start the Vite app with `npm run dev`. It proxies `/api` to that server. Dependencies were already installed.
4. Check the chatbot path, then stop both servers.

`DEBUG` is still `true` in `src/App.jsx`, so the browser console would log send and receive lines. That was expected and not a failure.

The Caesar chatbot worked on `master` at `cdfb3ae`. Both servers were stopped afterwards, and ports `3000` and `5173` were free.

- An empty `POST /api/chat` returned `400` and `{"error":"Message required"}`.
- A `hello` message to the backend returned `{"reply":"Salve, I'm Julius Caesar","id":"greeting"}`.
- The same request through the Vite proxy at `http://localhost:5173/api/chat` returned that same reply. That is the path `src/App.jsx` uses.
- The dev page loaded with the title `Julius Caesar Chatbot`.

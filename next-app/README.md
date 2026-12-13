# Matchpoint

The React app runs with Vite, and its existing messages API runs with Next.js.
Start each server in a separate terminal:

```bash
npm run dev:api
```

```bash
npm run dev
```

Open the React app at [http://localhost:3001](http://localhost:3001). Vite
forwards `/api` requests to the Next.js server on port 3000.

Run `npm run typecheck` and `npm run build` to validate and build the React app.
For a production API server, run `npm run api:build` and then `npm run api:start`.

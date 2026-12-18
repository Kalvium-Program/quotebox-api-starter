# QuoteBox API

Starter for **Mini Project: QuoteBox API | Build & Ship**. Build a small Express API that stores quotes in memory, test it with an API client, and open a pull request in your own repository.

## Get started

1. On GitHub, choose **Fork** and create the fork under your account. Keep the default repository name, `quotebox-api-starter`.
2. On your fork, choose **Code → HTTPS** and copy its URL. Clone it, open its folder, and create a branch called `build-quotebox`:

   ```bash
   git clone <URL-from-your-fork>
   cd quotebox-api-starter
   git switch -c build-quotebox
   ```

3. Use Node.js 20.6 or later. In the project folder, run `npm ci`. Create a file named `.env` at the same level as `package.json` with this line:

   ```dotenv
   PORT=3000
   ```

4. Run `npm run dev`. Then open `http://localhost:3000/health`. You should see `Cannot GET /health` at first: Express is running, but **you have not added the route yet**. Stop the server with **Ctrl+C** before restarting it after an edit.

> The starter uses port 3000 until you implement `loadConfig`. Do not commit `.env`; `.env.example` is the shared example.

## Project files

| Path | Job |
| --- | --- |
| `src/index.ts` | Read config and start listening. |
| `src/app.ts` | Build the Express app and add routes. |
| `src/config.ts` | Check the port setting and convert it to a number. |
| `src/types.ts` | Describe a saved quote in TypeScript. |
| `requests/` | Save your API client collection here. |
| `.env.example` | Show which setting a new copy needs. |

## Routes

| Request | What to build |
| --- | --- |
| `GET /health` | `200` and `{"status":"ok"}`. |
| `GET /quotes` | `200` and an array of saved quotes. Starts empty. |
| `POST /quotes` | Accept JSON with a non-blank `text` string. Trim it, save it, and reply `201` with the saved `{ id, text }`. |
| `POST /quotes` with invalid input | `400` and `{"error":"text must be a non-empty string"}`. Save nothing. |
| Unknown route | `404` and `{"error":"Route not found"}`. |

Quotes disappear when the server restarts. There is no database.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Read `.env` and run the TypeScript entry file. |
| `npm run typecheck` | Check types without generating files. |
| `npm run build` | Compile TypeScript into `dist/`. |

## Before opening your pull request

- [ ] Replace starter TODOs and check the port comes from `.env`.
- [ ] Save a collection in `requests/` covering successful and failed requests.
- [ ] Run `npm run typecheck`.
- [ ] Update this README to describe the finished API, how to run it, and how to open and use your collection.
- [ ] Fill in the AI review note below using your own results.

Push `build-quotebox` to your fork. Open a pull request with **your fork** as the base repository, **`main`** as the base branch, and **`build-quotebox`** as the compare branch. Leave it open and submit its URL. Do not send the pull request to the original Kalvium repository.

## AI review note

- **What I asked AI to draft:** TODO
- **How I checked it:** TODO
- **What I changed, or kept and why:** TODO

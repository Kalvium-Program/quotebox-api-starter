# QuoteBox API

A simple Express and TypeScript API for creating and reading quotes. Quotes are stored in memory and can be tested using Bruno.

## Getting Started

### Requirements
- Node.js 20.6 or later
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/kadeejaanana-ann/quotebox-api-starter.git
   cd quotebox-api-starter
   ```

2. Install dependencies:
   ```bash
   npm ci
   ```

3. Create a `.env` file in the project root:
   ```dotenv
   PORT=3000
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The API will run at `http://localhost:3000`.

## Project Structure

| File | Description |
|---|---|
| `src/index.ts` | Loads configuration and starts the server. |
| `src/app.ts` | Defines Express routes and API logic. |
| `src/config.ts` | Validates the PORT environment variable. |
| `src/types.ts` | Defines the Quote TypeScript type. |
| `requests/` | Contains the Bruno API test collection. |
| `.env.example` | Example environment configuration. |

## API Endpoints

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | `/health` | Checks API health. | 200 |
| GET | `/quotes` | Returns all quotes. | 200 |
| POST | `/quotes` | Creates a new quote. | 201 |

### Create a Quote

Request:
```json
{
  "text": "Keep going"
}
```

Response:
```json
{
  "id": 1,
  "text": "Keep going"
}
```

The API trims whitespace before saving the quote.

### Input Validation

Missing, blank, or non-string text is rejected.

Response:
```json
{
  "error": "text must be a non-empty string"
}
```

Status: `400 Bad Request`

### Unknown Routes

Unknown endpoints return:

```json
{
  "error": "Route not found"
}
```

Status: `404 Not Found`

## Environment Configuration

The API reads the port from `.env`.

The port must be an integer between 1 and 65535. Missing or invalid values cause a configuration error.

Do not commit your `.env` file.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server. |
| `npm run typecheck` | Checks TypeScript types. |
| `npm run build` | Compiles TypeScript into the `dist/` directory. |

## Testing with Bruno

The Bruno collection is saved in the `requests/` folder.

To test the API:

1. Open Bruno.
2. Open the `QuoteBox API` collection from the `requests/` folder.
3. Make sure the API server is running.
4. Select a request and click **Send**.

The collection covers:
- Health check
- Reading quotes
- Creating a quote
- Missing text validation
- Blank text validation
- Unknown route handling
- Non-string text validation

## AI Review Note

- **What I asked AI to draft:** The Express API routes, configuration validation, and TypeScript implementation.
- **How I checked it:** Tested the endpoints using Bruno, checked successful and invalid requests, and ran `npm run typecheck` and `npm run build`.
- **What I changed, or kept and why:** Kept the implementation after checking that it correctly trims quote text, generates IDs, rejects invalid input, and returns the required HTTP status codes and JSON responses.

## Important Note

Quotes are stored in memory, so they disappear when the server restarts. This project does not use a database.

## Submission

The completed work is on the `build-quotebox` branch of the personal GitHub fork.

Open a pull request from `build-quotebox` into your fork's `main` branch. Keep the pull request open and submit its URL.

# Log Masking Backend

Node.js/Express backend that ingests `.txt`, `.log`, or `.json` files containing sensitive error logs, detects PII using both regex heuristics and Microsoft Presidio, masks the detected entities, and stores both raw and masked payloads in MongoDB.

## Features
- File upload endpoint (`/api/logs`) via multipart/form-data (`logFile` field).
- Regex-based detection for email, phone, SSN, credit card, and IP patterns.
- Optional Presidio Analyzer integration to catch anything the regex pass missed.
- Deterministic masking (`[REDACTED_<ENTITY>]`) plus summary metadata.
- MongoDB persistence for auditing / retrieval (`GET /api/logs/:id`).

## Quick Start

```bash
cp .env.example .env # create and edit with your values
npm install
npm run dev
```

Environment variables:

- `PORT` – HTTP port (default `4000`)
- `MONGODB_URI` – Mongo connection string (e.g. `mongodb://localhost:27017/logmasker`)
- `PRESIDIO_ANALYZER_ENDPOINT` – Presidio Analyzer REST endpoint (optional but recommended)
- `PRESIDIO_API_KEY` – Optional API key header (`Ocp-Apim-Subscription-Key`)
- `LOG_LEVEL` – `info`, `debug`, etc.

## API

### `POST /api/logs`
- `Content-Type: multipart/form-data`
- Body: `logFile` (required) – `.txt`, `.log`, or `.json`
- Response: Masked content, regex & Presidio findings, summary, Mongo `_id`.

### `GET /api/logs/:id`
- Returns stored entry (original + masked content, findings, metadata).

## Presidio Setup
This service expects a running Microsoft Presidio Analyzer instance. You can launch it via Docker:

```bash
docker run -p 5001:3000 mcr.microsoft.com/presidio-analyzer:latest
```

Then set `PRESIDIO_ANALYZER_ENDPOINT=http://localhost:5001/analyze`.

If Presidio is unreachable, the service still works with regex detection only.

## Testing the Flow

```bash
curl -X POST http://localhost:4000/api/logs \
  -F "logFile=@/path/to/sample.log"
```

## Project Structure

- `src/app.js` – Express app wiring
- `src/server.js` – bootstrap & DB
- `src/routes/logRoutes.js` – API routes
- `src/controllers/logController.js` – upload + masking orchestrator
- `src/services/regexAnalyzer.js` – heuristic detector
- `src/services/presidioService.js` – Microsoft Presidio client
- `src/services/maskingService.js` – finding merge + masking
- `src/models/LogEntry.js` – Mongo schema
- `src/utils/fileParser.js` – file validation & parsing



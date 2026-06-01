# Unified Document Viewer

Scenario D for the Keyloop technical assessment.

## Stack
- Next.js App Router
- REST API route handlers
- In-memory mocked sales and service data
- Vitest for tests

## What it does
- Accepts a VIN from the UI
- Calls the REST API at `/api/documents`
- Fetches Sales and Service documents in parallel
- Normalizes, tags, and sorts the combined result

## Run locally
```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build and test
```bash
npm run build
npm test
```

## API
`GET /api/documents?vin=...`

Example:
```bash
curl "http://localhost:3000/api/documents?vin=1HGBH41JXMN109186"
```

Example response fields:
- `vin`
- `count`
- `documents[]`
- `documents[].sourceSystem`
- `documents[].createdAt`

## AI Collaboration Narrative
I used AI to accelerate the initial scaffold, page structure, and documentation draft. I then reviewed and validated the generated code by checking the request flow, confirming the API contract, verifying the document merge and sort logic, and making sure the UI stayed simple and readable. I also added tests for the core aggregation behavior and refined the copy so the final submission reads clearly and feels consistent across the README, system design document, and application UI.

# Keyloop Coding Challenge Video Walkthrough Script

## 1. Introduction (30–45 seconds)
Hi, I’m Cao. In this walkthrough I’ll show my solution for Scenario D, the Unified Document Viewer. I chose this scenario because it demonstrates practical system integration, clear API design, and reliable data aggregation.

## 2. Problem Statement (30–45 seconds)
The goal is to let a user search by VIN and get a single consolidated view of documents coming from two dealership systems: Sales and Service. The key requirements are unified search, parallel backend requests, and a single aggregated result set that clearly shows where each document came from.

## 3. System Design Overview (1–2 minutes)
My solution uses a single Next.js application with two responsibilities:
- the UI page for VIN search and results display
- a REST API route at `/api/documents`

The backend logic fetches Sales and Service documents in parallel, normalizes them into a shared shape, tags each document with its source system, and sorts the final list by date.

I kept the implementation intentionally simple so it would be easy to understand, test, and extend. The system design document also covers observability ideas like structured logging, latency metrics, and error tracking.

## 4. Implementation Highlights (1–2 minutes)
The main implementation pieces are:
- `app/page.js`: the UI
- `app/api/documents/route.js`: the REST endpoint
- `lib/documents.js`: the aggregation and merge logic
- `lib/mockData.js`: mocked Sales and Service datasets

When a user submits a VIN, the UI calls the API route. The API validates the VIN and returns a 400 error if it is missing. Otherwise, it returns the combined document list with source attribution and a count.

## 5. Testing (30–60 seconds)
I added tests for the business logic and the API contract. The tests verify that:
- documents from both systems are merged correctly
- the list is sorted by newest first
- unknown VINs return an empty list
- the API returns a 400 when VIN is missing
- the API returns the expected consolidated response for a valid VIN

## 6. AI Collaboration Story (1 minute)
I used AI to accelerate the initial scaffold and draft the first pass of the UI and documentation. I then reviewed the generated output carefully, checked the route behavior, verified the merge logic, and added tests to make sure the final implementation was correct and understandable. I also refined the UI copy and structure so the final submission would feel consistent and professional.

## 7. Demo Flow (1 minute)
For the live demo, I would:
1. Open the app
2. Enter a sample VIN
3. Show the unified result list
4. Point out the source labels for Sales and Service documents
5. Show the API response using the browser network tab or curl
6. Briefly show the tests and README

## 8. Closing (15–30 seconds)
That’s my solution for the Unified Document Viewer. It focuses on a clean architecture, a reliable API contract, and straightforward testing. Thanks for watching.

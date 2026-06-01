# System Design: Unified Document Viewer

## Architecture
- **UI**: Next.js page for VIN search and results display.
- **API**: Next.js REST route at `/api/documents`.
- **Mock integrations**: In-memory sales and service document sources.
- **Business logic**: Parallel fetch and aggregation layer.

## Data Flow
1. User enters a VIN in the UI.
2. Browser calls the REST endpoint.
3. API validates the VIN.
4. Backend fetches sales and service documents in parallel.
5. Results are normalized, tagged with source system, sorted, and returned.
6. UI renders a consolidated list.

## Technology Choices
- **Next.js**: Single repo for UI and API, easy to demo.
- **REST**: Clear contract for integrations.
- **Vitest**: Lightweight tests for business logic.

## Observability
- Structured logging can be added around the route handler.
- Basic metrics: request count, latency, empty-result rate.
- Error tracking should capture failed integrations and invalid VIN requests.

## GenAI Usage
AI was used to speed up the initial scaffold and documentation draft. The output was validated by checking the endpoint contract, the merge behavior, and test expectations before finalizing.

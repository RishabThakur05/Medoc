# MedocHealth Sample Logistics API (Short README)

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
   The API runs at http://localhost:3000

## Key Design Decisions
- **Node.js + Express:** Simple, fast, and easy to understand.
- **In-memory storage:** No database needed for demo/testing; easy to swap for a real DB.
- **Token-based auth:** Agents authenticate using a simple bearer token.
- **Minimal endpoints:** Only core features for clarity and ease of use.
- **Beginner-friendly:** Code and API are easy to read, run, and extend.

## Scope Covered
- **Add new sample:** `POST /api/samples`
- **Mark sample as collected:** `PATCH /api/samples/:id/collect` (auth required)
- **Fetch samples for agent:** `GET /api/agents/samples` (auth required)
- **Admin: Get all samples:** `GET /api/samples`
- **Auth:** Use `Authorization: Bearer abc123` (Rishab Thakur) or `def456` (Utkarsh Singh)

## Example Workflow
1. Add a sample (POST)
2. Get all samples (GET) to find a sample ID
3. Mark as collected (PATCH with auth)
4. Fetch agent samples (GET with auth)

---
**This project is a clean, minimal backend for sample logistics, ready for demo or extension.**
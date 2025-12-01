# PathFinder CRM

Micro CRM for PathFinder.

## Tech Stack
- Frontend: React-admin (Vite + React)
- Backend: Supabase

## Setup

### Prerequisites
- Node.js
- Docker (for local Supabase)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Setup Supabase (Local):
   ```bash
   npx supabase init
   npx supabase start
   ```
   This will start Supabase locally and output the API URL and Anon Key.

3. Configure Environment Variables:
   Create a `.env.local` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Apply Database Schema:
   Run the SQL commands in `schema.sql` in your Supabase SQL Editor (local or remote).

### Running the App

```bash
npm run dev
```

## Features
- **Parents Pipeline**: Manage parent interactions through stages.
- **Tasks**: Daily tasks with overdue indicators.
- **Notes**: Simple note taking.
- **Dark Mode**: Enabled by default.

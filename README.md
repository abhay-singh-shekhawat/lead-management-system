# Lead Management System

Full-stack CRM application for managing sales leads.

## Setup

### Backend Setup
```bash
cd backend
npm install
```

Update backend/.env:
```
DATABASE_URL=postgresql://user:password@localhost:5432/lead_crm
PORT=5000
NODE_ENV=development
```

Start backend:
```bash
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
```

Start frontend:
```bash
npm run dev
```

## Project Structure

backend/
  - server.js (Express app)
  - db.js (PostgreSQL connection and schema)
  - routes.js (API endpoints)
  - package.json
  - .env

frontend/
  - src/App.jsx (Main component)
  - src/api.js (Axios API client)
  - src/components/ (React components)
  - package.json
  - .env

## API Endpoints

POST /api/leads - Add lead
GET /api/leads - Get all leads
PUT /api/leads/:id - Update lead status
DELETE /api/leads/:id - Delete lead
GET /api/leads/search/:query - Search leads
GET /api/leads/stats - Get statistics

## Features

- Add leads with name, phone, source
- View and manage leads list
- Update lead status (Interested, Not Interested, Converted)
- Delete leads
- Search and filter leads
- Dashboard with statistics
- Form validation and error handling
- Responsive design

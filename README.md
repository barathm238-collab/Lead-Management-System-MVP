
# Lead Management CRM (MVP)

A simple **Lead Management CRM** built as part of an assignment.

This application allows teams to capture leads, manage the sales pipeline, assign agents, schedule visits, and analyze lead performance through a dashboard.

The project follows a **MERN stack architecture** with a React frontend and Node.js backend.

---

# Features

## Lead Management
- Create new leads
- View all leads in a structured table
- Track lead status through pipeline stages

## Pipeline Management
Leads move through stages:

- New Lead
- Contacted
- Visit Scheduled
- Booked

## Visit Scheduling
- Schedule visits for leads
- Assign agents
- Track scheduled visits

## Agent Management
- Add agents
- View list of agents

## Dashboard Analytics
Dashboard shows:

- Total Leads
- Total Visits
- Visits Today
- Pipeline Distribution Chart
- Agent Workload Chart

## UI / UX
- Modern dashboard layout
- Responsive design
- Modal popup for adding leads
- Hover 3D card effects
- Glass style navigation bar

---

# Tech Stack

## Frontend
- React
- Vite
- Tailwind CSS
- Recharts

## Backend
- Node.js
- Express.js

## Database
- MongoDB

---

# Project Structure

```
crm-mvp
│
├── backend
│   ├── models
│   ├── routes
│   ├── controllers
│   ├── seed
│   │   └── seed.js
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── layout
│   │   ├── pages
│   │   └── services
│
└── README.md
```

---

# Installation & Setup

Clone the repository

```bash
git clone https://github.com/barathm238-collab/Lead-Management-System-MVP.git
cd crm-mvp
```

---

# Backend Setup

Navigate to backend folder

```bash
cd backend
npm install
```

Run database seed (creates demo data)

```bash
npm run seed
```

Start backend server

```bash
npm run dev
```

Backend will run on

```
http://localhost:3008
```

---

# Frontend Setup

Open a new terminal

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on

```
http://localhost:5173
```

---

# Sample Data

The project includes a **seed script** that inserts sample data into MongoDB.

Run:

```bash
npm run seed
```

This will create demo leads so the dashboard shows meaningful information immediately.

---

# API Endpoints

## Leads

```
GET /api/leads
POST /api/leads
PATCH /api/leads/:id/status
```

## Visits

```
GET /api/visits
POST /api/visits
```

## Agents

```
GET /api/agents
POST /api/agents
```

## Dashboard

```
GET /api/dashboard
```

Returns analytics including:

- total leads
- leads by status
- visits today
- agent workload

---

# Demo Workflow

1. Open Dashboard to view analytics
2. Navigate to Leads and create a new lead
3. Update lead status through pipeline
4. Schedule a visit from Visits page
5. Add agents from Agents page
6. Monitor activity through dashboard charts

---

# Future Improvements

- Drag and drop pipeline board
- Authentication and role based access
- Lead search and filters
- Notifications for visits
- Deployment using Docker

---

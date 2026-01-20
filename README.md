# Customer Portal - Knowledge Management System

A professional-grade Confluence-like knowledge management portal built with React and FastAPI, featuring the same UI/theme as the Sapiens Operations Portal.

## Features

### Core Confluence Features
- **Spaces** - Organized workspaces (SOC, DevOps, Compliance, etc.)
- **Pages** - Hierarchical page structure with nested pages
- **Rich Text Editor** - TipTap-based WYSIWYG editor with:
  - Headings, bold, italic, underline
  - Lists (bullet, numbered, task lists)
  - Code blocks and inline code
  - Tables
  - Images and links
  - Block quotes
- **Labels/Tags** - Organize and categorize content
- **Version History** - Track page changes
- **Comments** - Collaborate on pages

### Document Library
- **Audit Reports** - Store and manage audit documentation
- **Backup Files** - Backup verification reports
- **SLA Documents** - Service Level Agreements
- **Compliance Documents** - Compliance checklists and reports
- **Reports** - Performance and analytics reports
- **Policies** - Security and operational policies

### KPI Dashboard
Real-time metrics from integrated data sources:
- **ServiceNow (SNOW)** - Incident tracking, SLA compliance
- **DataDog** - Infrastructure monitoring, uptime metrics
- **TSOC** - Security incident tracking
- **Active Batch** - Job automation status
- **CrowdStrike** - Security SLA compliance
- **Azure DevOps** - Deployment pipeline metrics
- **Azure SFTP** - File transfer status

## Tech Stack

### Frontend
- React 18 + Vite
- Material UI v5
- TipTap Rich Text Editor
- React Router v6
- TanStack Query (React Query)
- Recharts for data visualization
- Zustand for state management

### Backend
- Python FastAPI
- Pydantic for data validation
- Uvicorn ASGI server

### Deployment
- Docker + Docker Compose
- Nginx for frontend serving

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+
- npm or yarn

### Development Setup

1. **Clone and navigate to the project**
   ```bash
   cd "customer portal"
   ```

2. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../server
   pip install -r requirements.txt
   ```

4. **Start the backend server**
   ```bash
   python main.py
   # or
   uvicorn main:app --reload --port 5001
   ```

5. **Start the frontend development server**
   ```bash
   cd ../client
   npm run dev
   ```

6. **Open the application**
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:5001
   - API Docs: http://localhost:5001/docs

### Docker Deployment

```bash
cd "customer portal"
docker-compose up --build
```

## Project Structure

```
customer portal/
├── client/                    # React frontend
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── Common/       # Cards, StatCards, etc.
│   │   │   ├── Editor/       # Rich text editor
│   │   │   └── Layout/       # Header, Sidebar, MainLayout
│   │   ├── contexts/         # React contexts
│   │   │   ├── AuthContext.jsx
│   │   │   ├── SpaceContext.jsx
│   │   │   ├── PageContext.jsx
│   │   │   └── DocumentContext.jsx
│   │   ├── pages/            # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── SpaceView.jsx
│   │   │   ├── PageView.jsx
│   │   │   ├── PageEdit.jsx
│   │   │   ├── Documents.jsx
│   │   │   ├── KPIDashboard.jsx
│   │   │   └── Login.jsx
│   │   ├── theme/            # Sapiens theme (same as Portal)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/                    # Python backend
│   ├── main.py               # FastAPI application
│   └── requirements.txt
├── docker-compose.yml
└── README.md
```

## Theme

The Customer Portal uses the exact same Sapiens theme as the Operations Portal:
- **Primary Color**: #00287b (Sapiens Dark Blue)
- **Accent Color**: #0693e3 (Sapiens Light Blue)
- **Font**: Inter
- **Sidebar**: Dark blue (#00287b)
- **Background**: Light gray gradient

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Spaces
- `GET /api/spaces` - List all spaces
- `GET /api/spaces/{id}` - Get space by ID
- `POST /api/spaces` - Create space
- `PUT /api/spaces/{id}` - Update space
- `DELETE /api/spaces/{id}` - Delete space

### Pages
- `GET /api/pages` - List pages (optional: ?space_id=)
- `GET /api/pages/{id}` - Get page by ID
- `POST /api/pages` - Create page
- `PUT /api/pages/{id}` - Update page
- `DELETE /api/pages/{id}` - Delete page
- `GET /api/pages/search?q=` - Search pages

### Documents
- `GET /api/documents` - List documents (optional: ?type=)
- `GET /api/documents/{id}` - Get document
- `POST /api/documents` - Upload document
- `DELETE /api/documents/{id}` - Delete document

### KPI Data
- `GET /api/kpi/servicenow` - ServiceNow metrics
- `GET /api/kpi/datadog` - DataDog metrics
- `GET /api/kpi/crowdstrike` - CrowdStrike metrics
- `GET /api/kpi/azure-devops` - Azure DevOps metrics
- `GET /api/kpi/azure-sftp` - SFTP transfer metrics
- `GET /api/kpi/active-batch` - Active Batch job metrics

## License

Internal Sapiens project - All rights reserved.

"""
Customer Portal - Backend API
FastAPI-based backend for the Confluence-like knowledge management system
"""

from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uuid

app = FastAPI(
    title="Customer Portal API",
    description="Backend API for the Customer Portal - Knowledge Management System",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3001", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================================
# Models
# ============================================================================

class Space(BaseModel):
    id: Optional[str] = None
    name: str
    key: str
    description: Optional[str] = None
    icon: Optional[str] = "Folder"
    color: Optional[str] = "#00287b"
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

class Page(BaseModel):
    id: Optional[str] = None
    space_id: str
    title: str
    content: Optional[str] = ""
    parent_id: Optional[str] = None
    author: Optional[str] = "admin"
    labels: Optional[List[str]] = []
    version: Optional[int] = 1
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

class Document(BaseModel):
    id: Optional[str] = None
    name: str
    type: str  # audit, backup, sla, compliance, report, policy, other
    size: int
    mime_type: Optional[str] = None
    uploaded_by: Optional[str] = "admin"
    uploaded_at: Optional[datetime] = None
    description: Optional[str] = None
    tags: Optional[List[str]] = []
    space_id: Optional[str] = None

class User(BaseModel):
    id: Optional[str] = None
    username: str
    email: Optional[str] = None
    role: str = "viewer"  # admin, editor, viewer
    avatar: Optional[str] = None

class LoginRequest(BaseModel):
    username: str
    password: str

class LoginResponse(BaseModel):
    success: bool
    user: Optional[User] = None
    token: Optional[str] = None
    error: Optional[str] = None

# ============================================================================
# In-Memory Storage (Replace with database in production)
# ============================================================================

spaces_db: dict = {}
pages_db: dict = {}
documents_db: dict = {}
users_db: dict = {
    "admin": User(id="1", username="admin", email="admin@sapiens.com", role="admin")
}

# ============================================================================
# API Routes
# ============================================================================

@app.get("/")
async def root():
    return {"message": "Customer Portal API", "version": "1.0.0"}

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow().isoformat()}

# ----------------------------------------------------------------------------
# Authentication
# ----------------------------------------------------------------------------

@app.post("/api/auth/login", response_model=LoginResponse)
async def login(request: LoginRequest):
    """Login endpoint - Mock authentication"""
    # In production, validate against actual auth system
    user = User(
        id=str(uuid.uuid4()),
        username=request.username,
        email=f"{request.username}@sapiens.com",
        role="admin"
    )
    return LoginResponse(
        success=True,
        user=user,
        token=f"mock-jwt-token-{uuid.uuid4()}"
    )

@app.post("/api/auth/logout")
async def logout():
    return {"success": True}

# ----------------------------------------------------------------------------
# Spaces
# ----------------------------------------------------------------------------

@app.get("/api/spaces", response_model=List[Space])
async def get_spaces():
    return list(spaces_db.values())

@app.get("/api/spaces/{space_id}", response_model=Space)
async def get_space(space_id: str):
    if space_id not in spaces_db:
        raise HTTPException(status_code=404, detail="Space not found")
    return spaces_db[space_id]

@app.post("/api/spaces", response_model=Space)
async def create_space(space: Space):
    space.id = space.key.lower()
    space.created_at = datetime.utcnow()
    space.updated_at = datetime.utcnow()
    spaces_db[space.id] = space
    return space

@app.put("/api/spaces/{space_id}", response_model=Space)
async def update_space(space_id: str, space: Space):
    if space_id not in spaces_db:
        raise HTTPException(status_code=404, detail="Space not found")
    space.id = space_id
    space.updated_at = datetime.utcnow()
    spaces_db[space_id] = space
    return space

@app.delete("/api/spaces/{space_id}")
async def delete_space(space_id: str):
    if space_id not in spaces_db:
        raise HTTPException(status_code=404, detail="Space not found")
    del spaces_db[space_id]
    # Also delete all pages in this space
    pages_to_delete = [pid for pid, page in pages_db.items() if page.space_id == space_id]
    for pid in pages_to_delete:
        del pages_db[pid]
    return {"success": True}

# ----------------------------------------------------------------------------
# Pages
# ----------------------------------------------------------------------------

@app.get("/api/pages", response_model=List[Page])
async def get_pages(space_id: Optional[str] = None):
    pages = list(pages_db.values())
    if space_id:
        pages = [p for p in pages if p.space_id == space_id]
    return pages

@app.get("/api/pages/{page_id}", response_model=Page)
async def get_page(page_id: str):
    if page_id not in pages_db:
        raise HTTPException(status_code=404, detail="Page not found")
    return pages_db[page_id]

@app.post("/api/pages", response_model=Page)
async def create_page(page: Page):
    page.id = f"page-{uuid.uuid4().hex[:8]}"
    page.version = 1
    page.created_at = datetime.utcnow()
    page.updated_at = datetime.utcnow()
    pages_db[page.id] = page
    return page

@app.put("/api/pages/{page_id}", response_model=Page)
async def update_page(page_id: str, page: Page):
    if page_id not in pages_db:
        raise HTTPException(status_code=404, detail="Page not found")
    existing = pages_db[page_id]
    page.id = page_id
    page.version = existing.version + 1
    page.created_at = existing.created_at
    page.updated_at = datetime.utcnow()
    pages_db[page_id] = page
    return page

@app.delete("/api/pages/{page_id}")
async def delete_page(page_id: str):
    if page_id not in pages_db:
        raise HTTPException(status_code=404, detail="Page not found")
    del pages_db[page_id]
    return {"success": True}

@app.get("/api/pages/search")
async def search_pages(q: str):
    query = q.lower()
    results = [
        page for page in pages_db.values()
        if query in page.title.lower() or query in (page.content or "").lower()
    ]
    return results

# ----------------------------------------------------------------------------
# Documents
# ----------------------------------------------------------------------------

@app.get("/api/documents", response_model=List[Document])
async def get_documents(type: Optional[str] = None):
    docs = list(documents_db.values())
    if type:
        docs = [d for d in docs if d.type == type]
    return docs

@app.get("/api/documents/{doc_id}", response_model=Document)
async def get_document(doc_id: str):
    if doc_id not in documents_db:
        raise HTTPException(status_code=404, detail="Document not found")
    return documents_db[doc_id]

@app.post("/api/documents", response_model=Document)
async def create_document(doc: Document):
    doc.id = f"doc-{uuid.uuid4().hex[:8]}"
    doc.uploaded_at = datetime.utcnow()
    documents_db[doc.id] = doc
    return doc

@app.delete("/api/documents/{doc_id}")
async def delete_document(doc_id: str):
    if doc_id not in documents_db:
        raise HTTPException(status_code=404, detail="Document not found")
    del documents_db[doc_id]
    return {"success": True}

# ----------------------------------------------------------------------------
# KPI Data (Mock endpoints for integrations)
# ----------------------------------------------------------------------------

@app.get("/api/kpi/servicenow")
async def get_servicenow_kpi():
    """Mock ServiceNow KPI data"""
    return {
        "incidents": {
            "total": 45,
            "resolved": 42,
            "pending": 3,
            "avg_resolution_time": 2.5
        },
        "sla_compliance": 99.5,
        "trend": [
            {"month": "Jan", "incidents": 45, "resolved": 42},
            {"month": "Feb", "incidents": 52, "resolved": 48},
            {"month": "Mar", "incidents": 38, "resolved": 37},
        ]
    }

@app.get("/api/kpi/datadog")
async def get_datadog_kpi():
    """Mock DataDog KPI data"""
    return {
        "uptime": 99.99,
        "avg_cpu": 45.2,
        "avg_memory": 62.8,
        "avg_latency": 125,
        "alerts": {
            "critical": 0,
            "warning": 2,
            "info": 5
        }
    }

@app.get("/api/kpi/crowdstrike")
async def get_crowdstrike_kpi():
    """Mock CrowdStrike KPI data"""
    return {
        "threats_detected": 79,
        "threats_blocked": 77,
        "endpoints_protected": 234,
        "by_severity": {
            "critical": 2,
            "high": 8,
            "medium": 24,
            "low": 45
        }
    }

@app.get("/api/kpi/azure-devops")
async def get_azure_devops_kpi():
    """Mock Azure DevOps KPI data"""
    return {
        "deployments": {
            "successful": 47,
            "failed": 3,
            "success_rate": 94
        },
        "mttr": 15,  # minutes
        "releases_this_month": 12
    }

@app.get("/api/kpi/azure-sftp")
async def get_azure_sftp_kpi():
    """Mock Azure SFTP KPI data"""
    return {
        "files_transferred": 1234,
        "success_rate": 99.8,
        "total_volume_gb": 2.4,
        "failed_transfers": 3
    }

@app.get("/api/kpi/active-batch")
async def get_active_batch_kpi():
    """Mock Active Batch KPI data"""
    return {
        "jobs": {
            "successful": 1245,
            "failed": 23,
            "running": 15,
            "pending": 8
        },
        "success_rate": 98.2
    }

# ============================================================================
# Main
# ============================================================================

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5001)

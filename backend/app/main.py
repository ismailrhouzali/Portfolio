import logging
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from app.database import init_db
from app.seed import seed_database_if_needed
from app.routers import public

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("portfolio-backend")

app = FastAPI(
    title="Ismail Rhouzali Portfolio API",
    description="High-performance backend API serving portfolio case studies, evidence assets, and public telemetry.",
    version="1.0.0"
)

# CORS restricted to localhost / 127.0.0.1
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
    "http://localhost:8000",
    "http://127.0.0.1:8000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security Headers Middleware
@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    return response


@app.on_event("startup")
def on_startup():
    """Initializes SQLite database and seeds default data on first run."""
    init_db()
    seed_database_if_needed()
    logger.info("Portfolio SQLite database initialized and ready.")


# Register public router
app.include_router(public.router)

# Optional local management extensions (if available in local development)
try:
    from app.routers import admin_content, auth, media, backup
    app.include_router(auth.router)
    app.include_router(admin_content.router)
    app.include_router(media.router)
    app.include_router(backup.router)
except ImportError:
    pass


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "portfolio-backend",
        "database": "sqlite-connected"
    }

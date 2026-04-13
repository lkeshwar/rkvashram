import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from backend.routes.heroes import router as heroes_router
from backend.routes.activities import router as activities_router
from backend.routes.donation import router as donation_router
from backend.routes.events import router as events_router

app = FastAPI(title="RKV Ashrama API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Static files
STATIC_IMAGES_DIR = os.path.join(os.path.dirname(__file__), "static", "images")
os.makedirs(STATIC_IMAGES_DIR, exist_ok=True)
app.mount("/static", StaticFiles(directory=os.path.join(os.path.dirname(__file__), "static")), name="static")

# Routers
app.include_router(heroes_router, prefix="/api")
app.include_router(activities_router, prefix="/api")
app.include_router(donation_router, prefix="/api")
app.include_router(events_router, prefix="/api")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)

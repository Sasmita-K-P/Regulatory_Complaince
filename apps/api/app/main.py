from fastapi import FastAPI

from app.core.config import settings
from app.core.container import container
from app.routers import api_v1, health

app = FastAPI(title=settings.name)
app.state.container = container
app.include_router(health.router)
app.include_router(api_v1.router)

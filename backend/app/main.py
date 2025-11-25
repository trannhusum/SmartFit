# main.py
from fastapi import FastAPI
from .routes.outfit_routes import router as outfit_router
from .db import Base, engine
from . import models

app = FastAPI(title="SmartFit API", version="0.1")


Base.metadata.create_all(bind=engine)

app.include_router(outfit_router)

@app.get("/")
def health():
    return {"status": "ok", "name": "SmartFit API"}

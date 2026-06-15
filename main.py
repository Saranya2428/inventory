from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import httpx

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

SPRING = "http://localhost:8080/api"

@app.get("/api/items")
async def get_items():
    async with httpx.AsyncClient() as c:
        r = await c.get(f"{SPRING}/items")
        return r.json()

@app.get("/api/inventory")
async def get_inventory():
    async with httpx.AsyncClient() as c:
        r = await c.get(f"{SPRING}/inventory")
        return r.json()

@app.get("/api/inventory/lowstock")
async def get_lowstock():
    async with httpx.AsyncClient() as c:
        r = await c.get(f"{SPRING}/inventory/lowstock")
        return r.json()

@app.get("/api/locations")
async def get_locations():
    async with httpx.AsyncClient() as c:
        r = await c.get(f"{SPRING}/locations")
        return r.json()

@app.get("/")
def root():
    return {"message": "Inventory API Gateway running"}

from fastapi import FastAPI
import httpx

app = FastAPI()

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/orders")
async def get_orders():
    async with httpx.AsyncClient() as client:
        resp = await client.get("http://orders-service:3000/orders")
        return resp.json()

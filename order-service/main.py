from fastapi import FastAPI
import requests
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Order Service", root_path="/orders")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/orders")
async def create_order(product_id: int, quantity: int):
    return {
        "order_id": "ORD-99",
        "product_id": product_id,
        "quantity": quantity,
        "status": "Processing"
    }
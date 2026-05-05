from fastapi import FastAPI, HTTPException
from typing import List, Dict
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Inventory Service", root_path="/products")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins (perfect for local dev)
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods (GET, POST, etc.)
    allow_headers=["*"],  # Allows all headers
)

products = [
    {"id": 1, "name": "Mechanical Keyboard", "price": 120.0, "stock": 10},
    {"id": 2, "name": "Gaming Mouse", "price": 60.0, "stock": 25},
    {"id": 3, "name": "Ultrawide Monitor", "price": 450.0, "stock": 5},
    {"id": 4, "name": "Noise Cancelling Headphones", "price": 299.0, "stock": 15},
    {"id": 5, "name": "Webcam 4K", "price": 99.0, "stock": 20},
    {"id": 6, "name": "RGB Desk Mat", "price": 30.0, "stock": 50}
]

@app.get("/products")
async def get_all_products():
    return products

@app.get("/products/{product_id}")
async def get_product(product_id: int):
    product = next((p for p in products if p["id"] == product_id), None)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product
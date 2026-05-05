from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Cart Service", root_path="/cart")

app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

# In a real app, this connects to the Redis container using the 'redis' python package.
# For this demo, we use a simple dictionary to mock Redis behavior.
fake_redis_db = {}

class CartItem(BaseModel):
    product_id: int
    quantity: int

@app.post("/cart/{user_id}")
async def add_to_cart(user_id: str, item: CartItem):
    if user_id not in fake_redis_db:
        fake_redis_db[user_id] = []
    
    # Check if the product is already in the cart
    cart = fake_redis_db[user_id]
    existing_item = next((i for i in cart if i["product_id"] == item.product_id), None)
    
    if existing_item:
        # Update the quantity instead of creating a new entry
        existing_item["quantity"] = item.quantity
    else:
        # Only append if it's a brand new product
        cart.append(item.dict())
        
    return {"message": "Cart updated", "cart": cart}

@app.get("/cart/{user_id}")
async def get_cart(user_id: str):
    return fake_redis_db.get(user_id, [])

@app.delete("/cart/{user_id}/{product_id}")
async def remove_from_cart(user_id: str, product_id: int):
    if user_id in fake_redis_db:
        fake_redis_db[user_id] = [item for item in fake_redis_db[user_id] if item["product_id"] != product_id]
    return {"message": "Item removed", "cart": fake_redis_db.get(user_id, [])}
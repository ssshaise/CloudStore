from fastapi import FastAPI

app = FastAPI(title="Product Service")

# Mock data for your college demo
products = [
    {"id": 1, "name": "Cloud Computing Book", "price": 29.99},
    {"id": 2, "name": "Docker Mug", "price": 15.00}
]

@app.get("/products")
def get_products():
    return products

@app.get("/health")
def health_check():
    return {"status": "healthy"}
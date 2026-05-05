from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Payment Service", root_path="/payments")

app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

class PaymentRequest(BaseModel):
    order_id: str
    amount: float
    payment_method: str

@app.post("/process-payment")
async def process_payment(request: PaymentRequest):
    # Simulate a 95% success rate for payments
    status = "Success" if request.amount > 0 else "Failed"
    return {
        "transaction_id": f"TXN-{request.order_id}",
        "status": status,
        "message": f"Payment of ${request.amount} processed via {request.payment_method}"
    }
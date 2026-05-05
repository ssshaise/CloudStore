from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Notification Service", root_path="/notifications")

app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

class Notification(BaseModel):
    user_email: str
    message: str

@app.post("/send-email")
async def send_email(notification: Notification):
    # Simulate sending an email/SMS
    print(f"AWS SNS MOCK: Sending email to {notification.user_email} -> {notification.message}")
    return {"status": "Sent", "recipient": notification.user_email}
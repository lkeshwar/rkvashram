from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()


class DonationRequest(BaseModel):
    amount: int  # Amount in INR (not paisa, we convert it)
    currency: str = "INR"


class PaymentVerification(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str


def get_razorpay_client():
    try:
        import razorpay
        client = razorpay.Client(auth=("rzp_test_YourKeyIdHere", "YourKeySecretHere"))
        return client
    except Exception as e:
        print(f"Razorpay Client Error: {e}")
        return None


@router.post("/donate/create-order")
async def create_order(request: DonationRequest):
    client = get_razorpay_client()
    if not client:
        raise HTTPException(status_code=500, detail="Razorpay is not configured")
    try:
        data = {
            "amount": request.amount * 100,
            "currency": request.currency,
            "payment_capture": 1
        }
        order = client.order.create(data=data)
        return order
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/donate/verify-payment")
async def verify_payment(verification: PaymentVerification):
    client = get_razorpay_client()
    if not client:
        raise HTTPException(status_code=500, detail="Razorpay is not configured")
    try:
        params_dict = {
            "razorpay_order_id": verification.razorpay_order_id,
            "razorpay_payment_id": verification.razorpay_payment_id,
            "razorpay_signature": verification.razorpay_signature
        }
        client.utility.verify_payment_signature(params_dict)
        return {"status": "success", "message": "Payment verified successfully"}
    except Exception:
        raise HTTPException(status_code=400, detail="Signature verification failed")

import os
import razorpay
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="RKV Ashrama API")

# Razorpay Configuration (Use environment variables for production)
RAZORPAY_KEY_ID = "rzp_test_YourKeyIdHere"  # Replace with actual Key ID
RAZORPAY_KEY_SECRET = "YourKeySecretHere"   # Replace with actual Key Secret

try:
    client = razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))
except Exception as e:
    print(f"Razorpay Client Error: {e}")
    client = None

# Enable CORS for frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust this in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class DonationRequest(BaseModel):
    amount: int  # Amount in INR (not paisa, we convert it)
    currency: str = "INR"

class PaymentVerification(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str

# In-memory data for now (mirroring Hero.ts and HeroDetails.ts)
HERO_DETAILS = {
    "swami-vivekananda": {
        "paragraphs": [
            "Known for his historic speech in Chicago (1893), he advocated for 'Man-making' education and service to humanity as a form of worship (Shiva Jnane Jiva Seva).",
            "Born as Narendranath Datta in 1863 into an aristocratic family in Kolkata, Swami Vivekananda was a brilliant intellect who sought a rational understanding of spirituality. Disillusioned by philosophical debates, his life transformed when he met Sri Ramakrishna and asked him directly, 'Sir, have you seen God?' Sri Ramakrishna's affirmative reply and subsequent spiritual training dispelled his doubts and awakened his spiritual vision.",
            "After his Master's passing, he traveled extensively as a wandering monk across India, witnessing firsthand the appalling poverty, suffering, and degradation of the masses. This deep empathy inspired his revolutionary message of 'Practical Vedanta,' which bridges the gap between lofty spiritual ideals and concrete social service.",
            "His dramatic and wildly successful appearance at the World's Parliament of Religions in Chicago fundamentally shifted Western understanding of Hinduism and Indian philosophy. Returning to India as a national hero, he worked tirelessly to awaken India's national consciousness. Until his early passing in 1902 at the age of 39, he established the Ramakrishna Mission, an institution that continues to serve humanity worldwide."
        ],
        "lifeDates": "1863 - 1902",
        "birthPlace": "Kolkata, West Bengal"
    },
    "sri-ramakrishna": {
        "paragraphs": [
            "He taught that 'As many faiths, so many paths,' emphasizing God-realization as the ultimate goal of human life. His life was a testament to the fact that all religions lead to the same Truth if followed with sincerity.",
            "Born in 1836 in the village of Kamarpukur, Bengal, his life was marked by intense spiritual fervor and an unprecedented harmony of religions. From a very young age, he exhibited a natural inclination towards the divine, experiencing trances and visions. As an adult, he became a priest at the Dakshineswar Kali Temple, where his yearning for a vision of the Divine Mother became all-consuming.",
            "He practiced the disciplines of various paths of Hinduism, including Tantra, Vaishnavism, and Advaita Vedanta, under the guidance of eminent gurus. Not stopping there, he also practiced Islam and Christianity, and concluded through direct experience that all paths eventually reach the same ultimate reality.",
            "His simple yet profound teachings, delivered in the form of parables and everyday analogies, attracted people from all walks of life—from distinguished intellectuals of the Bengali Renaissance to simple villagers. He passed on his spiritual legacy to his disciples, a group of brilliant young men led by Swami Vivekananda, who later founded the Ramakrishna Math and Ramakrishna Mission."
        ],
        "lifeDates": "1836 - 1886",
        "birthPlace": "Kamarpukur, West Bengal"
    },
    "sarada-devi": {
        "paragraphs": [
            "She served as the guiding light of the Ramakrishna Order after Sri Ramakrishna's passing. She demonstrated how to live a spiritual life while performing worldly duties, treating all as her own children.",
            "Born in 1853 in the rural village of Jayrambati, she was married to Sri Ramakrishna at a young age, according to the custom of the time. However, their marriage was an entirely spiritual union. Sri Ramakrishna worshipped her as the embodiment of the Divine Mother, formally inaugurating her spiritual ministry through the Shodashi Puja.",
            "Following his passing in 1886, Sri Sarada Devi assumed the spiritual leadership of the Ramakrishna Order. The disciples of Sri Ramakrishna revered her as the Holy Mother, and she became the stabilizing force behind the nascent monastic movement. Despite living a quiet, unassuming life shrouded in traditional modesty, her spiritual grace and immense motherly love attracted thousands of seekers worldwide.",
            "She made no distinction between caste, creed, or nationality, lovingly accepting everyone—from eminent swamis to repentant sinners and foreigners. Her famous final teaching perfectly encapsulates her life: 'If you want peace of mind, do not find fault with others. Rather see your own faults. Learn to make the whole world your own. No one is a stranger, my child; the whole world is your own.'"
        ],
        "lifeDates": "1853 - 1920",
        "birthPlace": "Jayrambati, West Bengal"
    },
    "swami-purushottamananda": {
        "paragraphs": [
            "Swami Purushottamanandaji was known for his extreme simplicity and deep meditative life. He spent many years in the Himalayas and other sacred places, embodying the true spirit of a tapasvi (ascetic). His presence in the Ashrama was a source of great inspiration for both the monks and the devotees.",
            "He was a senior monk of the Ramakrishna order, who played a prominent role in spreading the message of Holy Trio throughout Karnataka. His dedication to spiritual practice and service in the local Ashrama has left a lasting legacy."
        ]
    },
    "swami-raghuveeranandji": {
        "paragraphs": [
            "Swami Raghuveeranandji's life was a testament to the ideal of 'Seva' (service). He was instrumental in organizing various charitable activities and managing the Ashrama's affairs with meticulous care and spiritual poise. His dedication to the ideals of the Ramakrishna Math was unwavering.",
            "He dedicated his life to the service of the mission, contributing significantly to the spiritual and welfare activities of the Ashrama. His ability to combine administrative efficiency with spiritual focus and compassion towards all was highly regarded."
        ]
    },
    "swami-tejasanandaji": {
        "paragraphs": [
            "As a leader, Swami Tejasanandaji emphasized the importance of balanced spiritual life—combining meditation with active service. Under his guidance, the Ashrama saw significant growth in its educational and spiritual outreach programs, touching the lives of many in the local community.",
            "Former President who guided the Ashrama with wisdom and compassion, upholding the spiritual heritage of Sri Ramakrishna. His tenure was marked by a commitment to the mission's core values while adapting them to contemporary social needs."
        ]
    },
}

HEROES = [
    {
        "id": "swami-vivekananda",
        "title": "Shri Swami Vivekananda",
        "subtitle": "The Warrior Prophet",
        "description": "The chief disciple of Sri Ramakrishna who introduced Indian Vedantic philosophy to the Western world.",
        "image": "/static/images/swamivivekanada.png"
    },
    {
        "id": "sri-ramakrishna",
        "title": "Shri Bhagawan Ramakrishna Paramahamsa",
        "subtitle": "The Prophet of Harmony",
        "description": "A 19th-century saint who experienced the unity of all religions through direct spiritual realization.",
        "image": "/static/images/ramakrishna.png"
    },
    {
        "id": "sarada-devi",
        "title": "Shri Sharada Devi",
        "subtitle": "The Holy Mother",
        "description": "The spiritual consort of Sri Ramakrishna and a symbol of unconditional motherly love and purity.",
        "image": "/static/images/sharadhadevi.png"
    }
]

INSPIRATIONS = [
    {
        "id": "swami-purushottamananda",
        "titleLine": "Srimat Swami",
        "nameLine": "Purushottamananda ji Maharaj",
        "details": "Inspiration to all. A dedicated monk who served with intense devotion and simple living, inspiring countless spiritual seekers through his guidance.",
        "image": "/static/images/Purushottama_Maharaja.png"
    },
    {
        "id": "swami-raghuveeranandji",
        "titleLine": "Srimat Swami",
        "nameLine": "Raghuveerananda ji Maharaj",
        "details": "Founder President of RKV Ashrama, Hubballi. He dedicated his life to the service of the mission, contributing significantly to the spiritual and welfare activities of the Ashrama.",
        "image": "/static/images/Swami_Raghuveeranandji.png"
    },
    {
        "id": "swami-tejasanandaji",
        "titleLine": "Srimat Swami",
        "nameLine": "Tejasananda ji Maharaj",
        "details": "President of RKV Ashrama, Hubballi. He guided the Ashrama with wisdom and compassion, upholding the spiritual heritage of Sri Ramakrishna.",
        "image": "/static/images/Swami_Tejasanandji_President.png"
    }
]

# Create static directory for images
STATIC_IMAGES_DIR = os.path.join(os.path.dirname(__file__), "static", "images")
os.makedirs(STATIC_IMAGES_DIR, exist_ok=True)

# Mount static files
app.mount("/static", StaticFiles(directory=os.path.join(os.path.dirname(__file__), "static")), name="static")

@app.get("/api/heroes")
def get_heroes():
    return HEROES

@app.get("/api/inspirations")
def get_inspirations():
    return INSPIRATIONS

@app.get("/api/details/{hero_id}")
def get_hero_detail(hero_id: str):
    if hero_id not in HERO_DETAILS:
        raise HTTPException(status_code=404, detail="Hero not found")
    
    # Merge basic info with details
    basic_info = next((h for h in HEROES + INSPIRATIONS if h["id"] == hero_id), {})
    return {**basic_info, **HERO_DETAILS[hero_id]}

# --- DONATION ENDPOINTS ---

@app.post("/api/donate/create-order")
async def create_order(request: DonationRequest):
    if not client:
        raise HTTPException(status_code=500, detail="Razorpay is not configured")
    
    try:
        # Create an order in Razorpay (amount must be in paisa)
        data = {
            "amount": request.amount * 100, 
            "currency": request.currency,
            "payment_capture": 1 # Auto capture payment
        }
        order = client.order.create(data=data)
        return order
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/donate/verify-payment")
async def verify_payment(verification: PaymentVerification):
    if not client:
        raise HTTPException(status_code=500, detail="Razorpay is not configured")
        
    try:
        # Verify the signature
        params_dict = {
            'razorpay_order_id': verification.razorpay_order_id,
            'razorpay_payment_id': verification.razorpay_payment_id,
            'razorpay_signature': verification.razorpay_signature
        }
        client.utility.verify_payment_signature(params_dict)
        return {"status": "success", "message": "Payment verified successfully"}
    except Exception:
        raise HTTPException(status_code=400, detail="Signature verification failed")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)

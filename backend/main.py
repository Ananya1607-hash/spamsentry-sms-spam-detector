from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pathlib import Path
import joblib

app = FastAPI(title="SpamSentry API", description="SMS Spam and Scam Detection System", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_DIR = BASE_DIR / "models"
MODEL_PATH = MODEL_DIR / "spam_model.pkl"
VECTORIZER_PATH = MODEL_DIR / "tfidf_vectorizer.pkl"

model = None
vectorizer = None

try:
    if MODEL_PATH.exists() and VECTORIZER_PATH.exists():
        model = joblib.load(MODEL_PATH)
        vectorizer = joblib.load(VECTORIZER_PATH)
        print("SpamSentry ML model loaded successfully.")
    else:
        print("ML model files are not available yet.")
except Exception:
    print("Error loading ML model files.")


class SMSRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {"project": "SpamSentry", "message": "SMS Spam Detection API is running"}


@app.get("/health")
def health():
    return {"status": "running", "model_loaded": model is not None and vectorizer is not None}


@app.post("/predict")
def predict_sms(request: SMSRequest):
    if model is None or vectorizer is None:
        raise HTTPException(status_code=503, detail="Trained ML model is not available")

    if not request.message.strip():
        raise HTTPException(status_code=400, detail="SMS message cannot be empty")

    try:
        message_vector = vectorizer.transform([request.message])
        prediction = model.predict(message_vector)[0]
        result = str(prediction).upper()

        if result not in ["SPAM", "HAM"]:
            raise HTTPException(status_code=500, detail="Unexpected prediction label")

        confidence = None
        if hasattr(model, "predict_proba"):
            probabilities = model.predict_proba(message_vector)[0]
            classes = list(model.classes_)
            confidence = float(probabilities[classes.index(prediction)])

        explanation = "This SMS appears suspicious." if result == "SPAM" else "This SMS appears legitimate."
        return {
            "prediction": result,
            "confidence": round(confidence, 4) if confidence is not None else None,
            "message": explanation,
        }
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=500, detail="Unable to process SMS message")

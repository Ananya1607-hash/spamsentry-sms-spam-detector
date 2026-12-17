
from pathlib import Path

import joblib
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# Create FastAPI application
app = FastAPI(
    title="SpamSentry API",
    description="SMS Spam and Scam Detection System",
    version="1.0.0"
)


# Allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Project directories
BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_DIR = BASE_DIR / "models"

MODEL_PATH = MODEL_DIR / "spam_model.pkl"
VECTORIZER_PATH = MODEL_DIR / "tfidf_vectorizer.pkl"


# Load trained ML model and vectorizer
model = None
vectorizer = None

try:
    if MODEL_PATH.exists() and VECTORIZER_PATH.exists():

        model = joblib.load(MODEL_PATH)
        vectorizer = joblib.load(VECTORIZER_PATH)

        print("SpamSentry ML model loaded successfully.")

    else:
        print("ML model files are not available yet.")

except Exception as error:
    model = None
    vectorizer = None
    print(f"Error loading ML model files: {error}")


# SMS request format
class SMSRequest(BaseModel):
    message: str = Field(
        ...,
        min_length=1,
        description="SMS message to check for spam"
    )


# Home endpoint
@app.get("/")
def home():
    return {
        "project": "SpamSentry",
        "message": "SMS Spam Detection API is running",
        "version": "1.0.0"
    }


# Health check endpoint
@app.get("/health")
def health():

    is_loaded = (
        model is not None and
        vectorizer is not None
    )

    return {
        "status": "healthy" if is_loaded else "model_not_loaded",
        "model_loaded": is_loaded
    }


# SMS prediction endpoint
@app.post("/predict")
def predict_sms(request: SMSRequest):

    # Check whether model is available
    if model is None or vectorizer is None:
        raise HTTPException(
            status_code=503,
            detail="Trained ML model is not available"
        )

    # Check empty message
    if not request.message.strip():
        raise HTTPException(
            status_code=400,
            detail="SMS message cannot be empty"
        )

    try:

        # Convert SMS into TF-IDF features
        message_vector = vectorizer.transform(
            [request.message]
        )

        # Predict spam or ham
        prediction = model.predict(message_vector)[0]

        result = str(prediction).upper()

        # Validate prediction
        if result not in ["SPAM", "HAM"]:
            raise HTTPException(
                status_code=500,
                detail="Unexpected prediction label"
            )

        # Calculate prediction confidence
        confidence = None

        if hasattr(model, "predict_proba"):

            probabilities = model.predict_proba(
                message_vector
            )[0]

            classes = list(model.classes_)

            confidence = float(
                probabilities[classes.index(prediction)]
            )

        # Generate explanation
        if result == "SPAM":
            explanation = "This SMS appears suspicious."
        else:
            explanation = "This SMS appears legitimate."

        # Return prediction result
        return {
            "prediction": result,
            "confidence": (
                round(confidence, 4)
                if confidence is not None else None
            ),
            "message": explanation
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to process SMS message"
        )

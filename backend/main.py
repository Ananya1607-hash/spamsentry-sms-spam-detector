
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from pathlib import Path
import joblib

app = FastAPI(
    title="SpamSentry API",
    description="SMS Spam Detection Backend",
    version="1.0"
)

# Get project directory
BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_DIR = BASE_DIR / "models"

# Load trained model files
model_path = MODEL_DIR / "spam_model.pkl"
vectorizer_path = MODEL_DIR / "tfidf_vectorizer.pkl"

model = None
vectorizer = None

if model_path.exists() and vectorizer_path.exists():
    model = joblib.load(model_path)
    vectorizer = joblib.load(vectorizer_path)


# Request format
class SMSRequest(BaseModel):
    message: str


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to SpamSentry API",
        "status": "Running"
    }


# Health endpoint
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": model is not None
        and vectorizer is not None
    }


# SMS prediction endpoint
@app.post("/predict")
def predict_sms(request: SMSRequest):

    if model is None or vectorizer is None:
        raise HTTPException(
            status_code=503,
            detail="ML model files are not available"
        )

    if not request.message.strip():
        raise HTTPException(
            status_code=400,
            detail="Message cannot be empty"
        )

    try:
        # Convert SMS into numerical features
        message_vector = vectorizer.transform(
            [request.message]
        )

        # Predict SMS category
        prediction = model.predict(message_vector)[0]

        # Calculate confidence
        probabilities = model.predict_proba(
            message_vector
        )[0]

        classes = list(model.classes_)
        confidence = float(
            probabilities[classes.index(prediction)]
        )

        # Convert prediction to uppercase
        result = prediction.upper()

        if result == "SPAM":
            explanation = "This SMS appears suspicious."
        else:
            explanation = "This SMS appears legitimate."

        return {
            "prediction": result,
            "confidence": round(confidence, 4),
            "message": explanation
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )

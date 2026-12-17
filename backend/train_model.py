import io
import zipfile
from pathlib import Path
from urllib.request import urlopen

import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split

DATA_URL = "https://archive.ics.uci.edu/ml/machine-learning-databases/00228/smsspamcollection.zip"
PROJECT_DIR = Path(__file__).resolve().parent.parent
MODEL_DIR = PROJECT_DIR / "models"

with urlopen(DATA_URL, timeout=30) as response:
    archive_bytes = response.read()

with zipfile.ZipFile(io.BytesIO(archive_bytes)) as archive:
    dataset_text = archive.read("SMSSpamCollection").decode("latin-1")

rows = []
for line in dataset_text.splitlines():
    label, separator, message = line.partition("\t")
    if separator and label in {"ham", "spam"}:
        rows.append((label.upper(), message))

dataframe = pd.DataFrame(rows, columns=["label", "message"])
train_text, test_text, train_labels, test_labels = train_test_split(
    dataframe["message"], dataframe["label"], test_size=0.2,
    random_state=42, stratify=dataframe["label"]
)

vectorizer = TfidfVectorizer(lowercase=True, stop_words="english")
train_features = vectorizer.fit_transform(train_text)
test_features = vectorizer.transform(test_text)

model = LogisticRegression(max_iter=1000)
model.fit(train_features, train_labels)
accuracy = accuracy_score(test_labels, model.predict(test_features))

MODEL_DIR.mkdir(parents=True, exist_ok=True)
joblib.dump(model, MODEL_DIR / "spam_model.pkl")
joblib.dump(vectorizer, MODEL_DIR / "tfidf_vectorizer.pkl")

print(f"Training rows: {len(train_text)}")
print(f"Test rows: {len(test_text)}")
print(f"Test accuracy: {accuracy:.4f}")

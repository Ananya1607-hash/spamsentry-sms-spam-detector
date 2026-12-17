# SpamSentry Dataset and Model Workflow

## Pipeline

- UCI SMS Spam Collection
- Exact duplicate inspection and cleaning
- 80:20 stratified train/test split
- TF-IDF fitting only on training data
- Logistic Regression classification
- SPAM is the positive class
- Accuracy, precision, recall, F1-score and confusion matrix
- Independent test examples and modified-message robustness testing

## Model artifacts

- `models/spam_model.pkl`
- `models/tfidf_vectorizer.pkl`

## Evaluation rule

Use only actual predictions from the exact model and vectorizer loaded by FastAPI. Do not report invented metrics or present baseline results as the team's final production model without confirmation.

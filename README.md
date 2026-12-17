# SpamSentry – Detecting Deception Beyond Words

**An AI-powered SMS spam detection system that identifies suspicious messages and evaluates its ability to detect deliberately modified scam texts.**

## Team Techians

**HackNorth – Polar Edition | VIT Chennai**

### Team Members
1. Ananya V G – Technical Lead
2. Rakshithaa V R – ML Development
3. Nithila Sekar Dhanalakshmi – Dataset and Evaluation
4. Krishna Veni P – Frontend and Documentation

## 1. Problem Statement

**Track:** AI & Machine Learning  
**Problem ID:** 1.1 – The Grinch's Spam Letter

Traditional spam detection systems may struggle to identify scam messages when their wording, spacing, spelling or characters are deliberately modified.

SpamSentry aims to address this challenge through machine learning-based SMS classification and robustness evaluation.

## 2. Project Objectives

- Identify spam and legitimate SMS messages.
- Evaluate detection performance on modified scam messages.
- Compare baseline and improved detection models.
- Provide understandable classification results.
- Improve robustness against variations in message text.

## 3. Key Features

- SMS spam and legitimate message classification.
- Text preprocessing and feature extraction.
- Detection of modified message variations.
- Baseline versus hardened model comparison.
- Classification results and performance evaluation.

## 4. Proposed Technology Stack

| Component | Technology |
|---|---|
| Programming Language | Python |
| Machine Learning | Scikit-learn |
| Data Processing | Pandas, NumPy |
| Text Processing | TF-IDF |
| Classification | Logistic Regression |
| Frontend | React.js |
| Backend API | FastAPI |
| Dataset | UCI SMS Spam Collection |

## 5. Dataset

The project uses the publicly available UCI SMS Spam Collection dataset.

- Total messages: 5,574
- Legitimate messages (ham): 4,827
- Spam messages: 747

Additional self-created synthetic scam examples will be used for robustness testing.

Dataset source: https://archive.ics.uci.edu/dataset/228/sms+spam+collection

## 6. System Workflow

1. User enters an SMS message.
2. Text preprocessing is performed.
3. The machine learning model analyses the message.
4. The system predicts whether it is spam or legitimate.
5. Modified message examples are evaluated.
6. Baseline and improved model performance are compared.

## 7. Evaluation Metrics

The system will be evaluated using:

- Accuracy
- Precision
- Recall
- F1-score
- Inference time
- Detection performance on modified messages

Actual evaluation results will be added after implementation.

## 8. AI Tools Used

- ChatGPT – Project planning, technical explanations and documentation assistance.
- Claude – Brainstorming, code assistance, debugging and exploring implementation approaches.

## 9. Project Status

**Status: Initial development / In progress**

The initial phase focuses on dataset preparation, model development and application integration.

## 10. Future Scope

- Multilingual SMS spam detection.
- Mobile-friendly interface.
- Improved robustness testing.
- More advanced text classification models.
- Real-time user-facing message safety assistance.

---

**Developed by Team Techians**

*SpamSentry – Detecting Deception Beyond Words.*

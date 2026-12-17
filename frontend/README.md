# SpamSentry Frontend

SpamSentry is an SMS spam detection interface built with React and Vite. It sends user-entered SMS text to a FastAPI backend and displays the real ML prediction returned by the server.

## Technologies

- React.js
- Vite
- JavaScript
- FastAPI backend
- Fetch API
- TF-IDF and Logistic Regression in the backend ML pipeline

## Project folder

```text
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── SmsChecker.jsx
│   │   ├── Result.jsx
│   │   ├── About.jsx
│   │   ├── HowItWorks.jsx
│   │   └── Footer.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── dashboard.css
│   └── main.jsx
├── .env.example
└── package.json
```

## Install and run

Open a VS Code terminal and run:

```powershell
cd "C:\Users\KRISHNA VENI\OneDrive\Desktop\vit hack\frontend"
& "C:\Program Files\nodejs\npm.cmd" install
& "C:\Program Files\nodejs\npm.cmd" run dev
```

Open the address displayed by Vite, normally:

```text
http://127.0.0.1:5173/
```

## API configuration

Copy `.env.example` to `.env` and configure the backend address:

```text
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Restart the React server after changing `.env`.

## API contract

The frontend sends:

```json
{
  "message": "Your SMS message here"
}
```

The frontend expects:

```json
{
  "prediction": "SPAM"
}
```

or:

```json
{
  "prediction": "HAM"
}
```

This contract must be confirmed by the FastAPI technical lead. The frontend does not create fake predictions or perform keyword-based spam detection.

## Start the backend

Run the backend in a separate terminal. The exact command depends on the backend folder and environment:

```powershell
cd backend
python -m uvicorn main:app --reload
```

FastAPI documentation should be available at:

```text
http://127.0.0.1:8000/docs
```

## Testing

Run:

```powershell
& "C:\Program Files\nodejs\npm.cmd" run lint
& "C:\Program Files\nodejs\npm.cmd" run build
```

Test:

1. Empty input is disabled.
2. A valid SMS shows the loading state.
3. Backend unavailable shows the connection error.
4. An unexpected response shows an invalid-response error.
5. SPAM and HAM appear only after actual backend predictions.
6. Clear removes the text and result.
7. The layout works on desktop and mobile.

## Hackathon demonstration

1. Start FastAPI.
2. Start the React frontend.
3. Open `http://127.0.0.1:5173/`.
4. Enter a real SMS message.
5. Click **Check Message**.
6. Show the loading state.
7. Show the real backend prediction.
8. Demonstrate Clear and backend-error handling.

Do not present a mock prediction or mock screenshot as an actual ML result.

## Future enhancements

- Prediction confidence score
- Prediction history
- Improved accessibility
- Deployment configuration
- Multilingual SMS support

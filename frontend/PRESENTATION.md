# Frontend Contribution Summary

I developed the React frontend for SpamSentry, a responsive SMS spam detection interface.

My contribution includes:

- Building reusable React components.
- Creating the cybersecurity-inspired responsive design.
- Developing the SMS input and character counter.
- Separating API logic from the UI.
- Connecting the frontend to the FastAPI `/predict` endpoint.
- Handling loading, success, invalid response, and connection-error states.
- Preventing empty or duplicate submissions.
- Adding clear/reset functionality.
- Preparing beginner-friendly setup and testing documentation.

The frontend does not generate predictions locally. It displays SPAM or HAM only when FastAPI returns a valid prediction from the machine-learning model.

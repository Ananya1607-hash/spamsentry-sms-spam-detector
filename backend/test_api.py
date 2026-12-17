
from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)


def test_home():
    response = client.get("/")
    assert response.status_code == 200


def test_health():
    response = client.get("/health")
    assert response.status_code == 200


def test_empty_message():
    response = client.post(
        "/predict",
        json={"message": ""}
    )
    assert response.status_code == 422


def test_whitespace_message():
    response = client.post(
        "/predict",
        json={"message": "   "}
    )
    assert response.status_code == 400

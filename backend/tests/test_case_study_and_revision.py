import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_public_portfolio_has_case_study_and_interview_prep():
    response = client.get("/api/portfolio")
    assert response.status_code == 200
    data = response.json()
    assert "projects" in data
    assert len(data["projects"]) > 0
    
    # Check first project (SMAGCJM)
    smag = next((p for p in data["projects"] if p["slug"] == "smagcjm-multi-agent"), None)
    assert smag is not None
    assert "caseStudy" in smag
    assert "interviewPrep" in smag
    assert "questions" in smag["interviewPrep"]
    assert len(smag["interviewPrep"]["questions"]) > 0


def test_revision_progress_get_and_post():
    slug = "smagcjm-multi-agent"
    test_q_id = "smag-q1"
    
    # 1. Post progress
    post_res = client.post(f"/api/projects/{slug}/revision-progress", json={
        "questionId": test_q_id,
        "reviewed": True,
        "selfAssessment": "can_answer",
        "notes": "Test notes for revision",
        "revisionNotes": "Global project note"
    })
    assert post_res.status_code == 200
    assert post_res.json().get("success") is True

    # 2. Get progress
    get_res = client.get(f"/api/projects/{slug}/revision-progress")
    assert get_res.status_code == 200
    data = get_res.json()
    assert "progress" in data
    assert test_q_id in data["progress"]
    assert data["progress"][test_q_id]["reviewed"] is True
    assert data["progress"][test_q_id]["selfAssessment"] == "can_answer"
    assert data["revisionNotes"] == "Global project note"

"""Tests for the genres endpoint, health check, and root redirect."""


def test_list_genres(client):
    genres = client.get("/api/genres").json()
    assert len(genres) == 16
    names = {g["name"] for g in genres}
    assert {"Drama", "Sci-Fi", "Crime"} <= names


def test_health_check(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json() == {"status": "ok"}


def test_root_redirects_to_docs(client):
    res = client.get("/")
    assert res.status_code == 200
    assert str(res.url).endswith("/docs")

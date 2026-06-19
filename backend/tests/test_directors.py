"""Tests for the director list/search/detail endpoints."""


def test_list_directors(client):
    body = client.get("/api/directors").json()
    assert body["total"] > 0


def test_search_director_by_name(client):
    body = client.get("/api/directors", params={"search": "Nolan"}).json()
    assert body["total"] == 1
    assert body["items"][0]["name"] == "Christopher Nolan"


def test_director_detail_lists_their_movies(client):
    director_id = client.get("/api/directors", params={"search": "Nolan"}).json()["items"][0]["id"]
    res = client.get(f"/api/directors/{director_id}")
    assert res.status_code == 200
    detail = res.json()
    assert detail["name"] == "Christopher Nolan"
    titles = {m["title"] for m in detail["movies"]}
    assert {"Inception", "Interstellar", "Oppenheimer", "The Dark Knight"} == titles


def test_director_not_found(client):
    res = client.get("/api/directors/999999")
    assert res.status_code == 404
    assert res.json()["detail"] == "Director not found"

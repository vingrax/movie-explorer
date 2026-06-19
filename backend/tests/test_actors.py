"""Tests for the actor list/filter/detail endpoints."""


def test_list_actors(client):
    body = client.get("/api/actors").json()
    assert body["total"] > 0
    assert "items" in body


def test_search_actor_by_name(client):
    body = client.get("/api/actors", params={"search": "DiCaprio"}).json()
    assert body["total"] == 1
    assert "DiCaprio" in body["items"][0]["name"]


def test_filter_actors_by_movie(client):
    movie = client.get("/api/movies", params={"search": "The Godfather Part II"}).json()["items"][0]
    body = client.get("/api/actors", params={"movie": movie["id"], "page_size": 100}).json()
    names = {a["name"] for a in body["items"]}
    assert {"Al Pacino", "Robert De Niro"} <= names


def test_filter_actors_by_genre(client):
    genres = client.get("/api/genres").json()
    crime_id = next(g["id"] for g in genres if g["name"] == "Crime")
    body = client.get("/api/actors", params={"genre": crime_id, "page_size": 100}).json()
    assert body["total"] > 0


def test_actor_detail_lists_their_movies(client):
    actor_id = client.get("/api/actors", params={"search": "DiCaprio"}).json()["items"][0]["id"]
    res = client.get(f"/api/actors/{actor_id}")
    assert res.status_code == 200
    detail = res.json()
    assert detail["name"] == "Leonardo DiCaprio"
    assert len(detail["movies"]) == 4


def test_actor_not_found(client):
    res = client.get("/api/actors/999999")
    assert res.status_code == 404
    assert res.json()["detail"] == "Actor not found"

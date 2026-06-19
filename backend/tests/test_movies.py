"""Tests for the movie list/filter/detail endpoints."""


def _genre_id(client, name: str) -> int:
    genres = client.get("/api/genres").json()
    return next(g["id"] for g in genres if g["name"] == name)


def _director_id(client, name: str) -> int:
    return client.get("/api/directors", params={"search": name}).json()["items"][0]["id"]


def _actor_id(client, name: str) -> int:
    return client.get("/api/actors", params={"search": name}).json()["items"][0]["id"]


def test_list_movies_returns_paginated_payload(client):
    res = client.get("/api/movies")
    assert res.status_code == 200
    body = res.json()
    assert set(body) == {"items", "total", "page", "page_size"}
    assert body["total"] == 35
    assert body["page"] == 1
    assert len(body["items"]) == 20  # default page size


def test_movie_summary_includes_genres_and_director(client):
    item = client.get("/api/movies").json()["items"][0]
    assert "genres" in item and isinstance(item["genres"], list)
    assert "director" in item


def test_filter_by_genre(client):
    genre_id = _genre_id(client, "Sci-Fi")
    body = client.get("/api/movies", params={"genre": genre_id, "page_size": 100}).json()
    assert body["total"] >= 10
    for movie in body["items"]:
        assert "Sci-Fi" in [g["name"] for g in movie["genres"]]


def test_filter_by_director(client):
    director_id = _director_id(client, "Nolan")
    body = client.get("/api/movies", params={"director": director_id, "page_size": 100}).json()
    assert body["total"] == 4
    for movie in body["items"]:
        assert movie["director"]["name"] == "Christopher Nolan"


def test_filter_by_actor(client):
    actor_id = _actor_id(client, "DiCaprio")
    body = client.get("/api/movies", params={"actor": actor_id, "page_size": 100}).json()
    assert body["total"] == 4


def test_filter_by_year(client):
    body = client.get("/api/movies", params={"year": 1994, "page_size": 100}).json()
    assert body["total"] == 2
    assert all(m["release_year"] == 1994 for m in body["items"])


def test_search_by_title(client):
    body = client.get("/api/movies", params={"search": "godfather", "page_size": 100}).json()
    assert body["total"] == 2
    assert all("godfather" in m["title"].lower() for m in body["items"])


def test_combined_filters_use_and(client):
    crime_id = _genre_id(client, "Crime")
    body = client.get(
        "/api/movies", params={"genre": crime_id, "year": 1972, "page_size": 100}
    ).json()
    assert body["total"] == 1
    assert body["items"][0]["title"] == "The Godfather"


def test_sort_by_rating_descending(client):
    body = client.get("/api/movies", params={"sort": "-rating", "page_size": 100}).json()
    ratings = [m["rating"] for m in body["items"]]
    assert ratings == sorted(ratings, reverse=True)


def test_pagination_out_of_range_returns_empty_items(client):
    body = client.get("/api/movies", params={"page": 100, "page_size": 5}).json()
    assert body["items"] == []
    assert body["total"] == 35


def test_empty_filter_result(client):
    body = client.get("/api/movies", params={"search": "no-such-movie-xyz"}).json()
    assert body["total"] == 0
    assert body["items"] == []


def test_movie_detail(client):
    movie_id = client.get("/api/movies").json()["items"][0]["id"]
    res = client.get(f"/api/movies/{movie_id}")
    assert res.status_code == 200
    detail = res.json()
    assert detail["id"] == movie_id
    assert detail["actors"] and isinstance(detail["actors"], list)
    assert detail["reviews"] and isinstance(detail["reviews"], list)
    assert detail["genres"]


def test_movie_detail_not_found(client):
    res = client.get("/api/movies/999999")
    assert res.status_code == 404
    assert res.json()["detail"] == "Movie not found"


def test_invalid_year_filter_returns_422(client):
    res = client.get("/api/movies", params={"year": "not-a-number"})
    assert res.status_code == 422

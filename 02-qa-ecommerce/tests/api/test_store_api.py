import os

import requests

BASE_URL = os.getenv("STORE_BASE_URL", "http://127.0.0.1:4173")


def test_products_have_ids_names_and_prices():
    response = requests.get(f"{BASE_URL}/api/products", timeout=3)

    assert response.status_code == 200
    products = response.json()
    assert products
    assert all({"id", "name", "price"} <= product.keys() for product in products)


def test_unknown_product_is_rejected():
    response = requests.post(
        f"{BASE_URL}/api/cart",
        json={"productId": 9999},
        timeout=3,
    )

    assert response.status_code == 400
    assert response.json()["error"] == "unknown product"


def test_cart_accepts_a_known_product():
    requests.delete(f"{BASE_URL}/api/cart", timeout=3)
    response = requests.post(
        f"{BASE_URL}/api/cart",
        json={"productId": 1},
        timeout=3,
    )

    assert response.status_code == 201
    assert response.json()["quantity"] == 1

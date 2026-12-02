'use client';

import { useEffect, useState } from 'react';

export default function Store() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState('');

  async function refresh() {
    const [productResponse, cartResponse] = await Promise.all([
      fetch('/api/products'),
      fetch('/api/cart'),
    ]);
    setProducts(await productResponse.json());
    setCart(await cartResponse.json());
  }

  useEffect(() => {
    refresh().catch(() => setMessage('Could not load the store.'));
  }, []);

  async function addToCart(productId) {
    const response = await fetch('/api/cart', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ productId }),
    });
    if (!response.ok) {
      setMessage('Could not add that product.');
      return;
    }
    setMessage('Product added to the demo cart.');
    await refresh();
  }

  return (
    <>
      <h2>Products</h2>
      <ul className="products">
        {products.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong>
            <span>₹{(product.price_cents / 100).toFixed(2)}</span>
            <button onClick={() => addToCart(product.id)}>Add to cart</button>
          </li>
        ))}
      </ul>
      <h2>Demo cart</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.product_id}>{item.name}, quantity {item.quantity}</li>
        ))}
      </ul>
      <p role="status">{message || cart.length + ' product type(s) in cart'}</p>
      <button onClick={() => setMessage('Demo only: no order or payment was created.')}>
        Review checkout
      </button>
    </>
  );
}

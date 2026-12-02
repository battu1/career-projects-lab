async function loadStore() {
  const response = await fetch('/api/products');
  const products = await response.json();
  const container = document.querySelector('#products');

  for (const product of products) {
    const card = document.createElement('article');
    const name = document.createElement('h3');
    const price = document.createElement('p');
    const button = document.createElement('button');
    name.textContent = product.name;
    price.textContent = '₹' + product.price;
    button.textContent = 'Add to cart';
    button.setAttribute('aria-label', 'Add ' + product.name + ' to cart');
    button.addEventListener('click', async () => {
      await fetch('/api/cart', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ productId: product.id }),
      });
      await renderCart();
    });
    card.append(name, price, button);
    container.append(card);
  }
  await renderCart();
}

async function renderCart() {
  const response = await fetch('/api/cart');
  const items = await response.json();
  const list = document.querySelector('#cart');
  const status = document.querySelector('#cart-status');
  list.replaceChildren();
  status.textContent = items.length ? items.length + ' product type(s) in cart' : 'Cart is empty';
  for (const item of items) {
    const row = document.createElement('li');
    row.textContent = item.name + ' × ' + item.quantity;
    list.append(row);
  }
}

loadStore();

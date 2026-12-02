import Store from './store';

export default function Home() {
  return (
    <main className="page">
      <h1>Learning Store</h1>
      <p>A local full-stack example. Checkout is a demo and does not take payment.</p>
      <Store />
    </main>
  );
}

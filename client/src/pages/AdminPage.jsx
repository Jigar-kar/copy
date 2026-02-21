import { useEffect, useState } from 'react';
import { http } from '../api/http';

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    Promise.all([http.get('/products'), http.get('/orders/admin/all')])
      .then(([p, o]) => { setProducts(p.data); setOrders(o.data); })
      .catch(() => {});
  }, []);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section>
        <h3 className="mb-2 text-xl">Products</h3>
        {products.map((p) => <div key={p._id} className="mb-2 rounded border border-zinc-800 p-2">{p.name}</div>)}
      </section>
      <section>
        <h3 className="mb-2 text-xl">Orders</h3>
        {orders.map((o) => <div key={o._id} className="mb-2 rounded border border-zinc-800 p-2">{o._id} - ${o.total}</div>)}
      </section>
    </div>
  );
}

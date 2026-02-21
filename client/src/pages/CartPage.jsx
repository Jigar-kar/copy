import { useEffect } from 'react';
import { useCartStore } from '../store/cartStore';
import { http } from '../api/http';

export default function CartPage() {
  const { items, total, fetchCart, removeItem } = useCartStore();

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const checkout = async (paymentMethod) => {
    const { data } = await http.post('/orders/checkout', { paymentMethod });
    if (data.checkoutUrl) window.location.href = data.checkoutUrl;
    else alert(`Order ${data.orderId} created with ${data.provider}`);
  };

  return (
    <div>
      <h2 className="mb-4 text-2xl">Your Cart</h2>
      <div className="space-y-2">
        {items.map((item) => (
          <div className="flex items-center justify-between rounded border border-zinc-800 p-3" key={item._id}>
            <div>{item.product?.name} - ${item.finalPrice} × {item.quantity}</div>
            <button onClick={() => removeItem(item._id)}>Remove</button>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xl">Total: ${total?.toFixed?.(2) || 0}</p>
      <div className="mt-3 flex gap-2">
        <button className="rounded bg-indigo-500 px-4 py-2" onClick={() => checkout('stripe')}>Pay with Stripe</button>
        <button className="rounded bg-blue-500 px-4 py-2" onClick={() => checkout('razorpay')}>Pay with Razorpay</button>
      </div>
    </div>
  );
}

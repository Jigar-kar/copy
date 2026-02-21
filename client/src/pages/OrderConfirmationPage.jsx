import { useParams } from 'react-router-dom';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();
  return <div className="rounded-xl border border-emerald-600 p-8">Order placed successfully. Reference: {orderId}</div>;
}

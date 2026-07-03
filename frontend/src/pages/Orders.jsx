import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const load = async () => {
      // If redirected back from Stripe with success=true, mark that order paid
      const success = searchParams.get("success");
      const orderId = searchParams.get("orderId");
      if (success && orderId) {
        await api.put(`/orders/${orderId}/pay`, { paymentId: "stripe-session" });
      }
      const { data } = await api.get("/orders/myorders");
      setOrders(data);
    };
    load();
  }, [searchParams]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
      {orders.length === 0 ? (
        <p className="text-gray-500">You haven't placed any orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="bg-white rounded-xl shadow-sm p-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-mono text-gray-500">#{order._id.slice(-8)}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    order.isPaid ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.isPaid ? "Paid" : "Pending Payment"}
                </span>
              </div>
              <ul className="text-sm text-gray-600 mb-2">
                {order.orderItems.map((item) => (
                  <li key={item.product}>
                    {item.qty} x {item.name} — ${(item.price * item.qty).toFixed(2)}
                  </li>
                ))}
              </ul>
              <p className="text-right font-bold">${order.totalPrice.toFixed(2)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;

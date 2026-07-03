import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { CartContext } from "../context/CartContext";

const Checkout = () => {
  const { cartItems, itemsPrice, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [address, setAddress] = useState({ address: "", city: "", postalCode: "", country: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const shippingPrice = itemsPrice > 50 ? 0 : 5.99;
  const totalPrice = itemsPrice + shippingPrice;

  const handleChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // 1. Create the order in our database
      const orderItems = cartItems.map((item) => ({
        product: item._id,
        name: item.name,
        image: item.image,
        price: item.price,
        qty: item.qty,
      }));

      const { data: order } = await api.post("/orders", {
        orderItems,
        shippingAddress: address,
        itemsPrice,
        shippingPrice,
        totalPrice,
      });

      // 2. Start a Stripe Checkout session for that order
      const { data } = await api.post(`/orders/${order._id}/create-checkout-session`);

      if (data.url) {
        clearCart();
        window.location.href = data.url; // redirect to Stripe-hosted checkout
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not start checkout. Make sure STRIPE_SECRET_KEY is set in backend/.env"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      {error && (
        <p className="text-red-500 text-sm mb-4 bg-red-50 p-3 rounded-md">{error}</p>
      )}
      <form onSubmit={handlePlaceOrder} className="bg-white p-6 rounded-xl shadow-sm space-y-3">
        <input
          name="address"
          placeholder="Street address"
          required
          value={address.address}
          onChange={handleChange}
          className="border rounded-md px-3 py-2 w-full text-sm"
        />
        <input
          name="city"
          placeholder="City"
          required
          value={address.city}
          onChange={handleChange}
          className="border rounded-md px-3 py-2 w-full text-sm"
        />
        <input
          name="postalCode"
          placeholder="Postal code"
          required
          value={address.postalCode}
          onChange={handleChange}
          className="border rounded-md px-3 py-2 w-full text-sm"
        />
        <input
          name="country"
          placeholder="Country"
          required
          value={address.country}
          onChange={handleChange}
          className="border rounded-md px-3 py-2 w-full text-sm"
        />

        <div className="border-t pt-3 text-sm space-y-1">
          <div className="flex justify-between">
            <span>Items</span>
            <span>${itemsPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>${shippingPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-base">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <button
          disabled={loading}
          className="bg-brand text-white w-full py-2.5 rounded-md hover:bg-brand-dark disabled:opacity-50"
        >
          {loading ? "Redirecting to payment..." : "Pay with Card (Stripe)"}
        </button>
      </form>
    </div>
  );
};

export default Checkout;

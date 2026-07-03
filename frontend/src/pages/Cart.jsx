import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cartItems, updateQty, removeFromCart, itemsPrice } = useContext(CartContext);
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 mb-4">Your cart is empty.</p>
        <Link to="/" className="text-brand font-medium">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-4"
          >
            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
            </div>
            <select
              value={item.qty}
              onChange={(e) => updateQty(item._id, Number(e.target.value))}
              className="border rounded-md px-2 py-1 text-sm"
            >
              {[...Array(10).keys()].map((x) => (
                <option key={x + 1} value={x + 1}>
                  {x + 1}
                </option>
              ))}
            </select>
            <span className="font-semibold w-16 text-right">
              ${(item.price * item.qty).toFixed(2)}
            </span>
            <button
              onClick={() => removeFromCart(item._id)}
              className="text-red-500 text-sm hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4 mt-6 flex items-center justify-between">
        <span className="text-lg font-bold">Total: ${itemsPrice.toFixed(2)}</span>
        <button
          onClick={() => navigate("/checkout")}
          className="bg-brand text-white px-5 py-2.5 rounded-md hover:bg-brand-dark"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;

import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { userInfo, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-brand">
          ShopEase
        </Link>
        <div className="flex items-center gap-5 text-sm font-medium">
          <Link to="/" className="hover:text-brand">
            Products
          </Link>
          <Link to="/cart" className="hover:text-brand relative">
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-brand text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          {userInfo ? (
            <>
              <Link to="/orders" className="hover:text-brand">
                My Orders
              </Link>
              <span className="text-gray-500">Hi, {userInfo.name}</span>
              <button onClick={handleLogout} className="hover:text-brand">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-brand">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-brand text-white px-3 py-1.5 rounded-md hover:bg-brand-dark"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

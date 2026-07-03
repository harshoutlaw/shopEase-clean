import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { CartContext } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setProduct(data));
  }, [id]);

  if (!product) return <p className="text-center mt-10 text-gray-500">Loading...</p>;

  const handleAddToCart = () => {
    addToCart(product, Number(qty));
    navigate("/cart");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8">
      <img src={product.image} alt={product.name} className="rounded-xl w-full h-80 object-cover" />
      <div>
        <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
        <p className="text-gray-500 mb-4">{product.category} • {product.brand}</p>
        <p className="text-gray-700 mb-4">{product.description}</p>
        <p className="text-2xl font-bold text-brand mb-4">${product.price.toFixed(2)}</p>
        <p className="text-sm text-gray-500 mb-4">
          {product.countInStock > 0 ? `${product.countInStock} in stock` : "Out of stock"}
        </p>
        {product.countInStock > 0 && (
          <div className="flex items-center gap-3 mb-4">
            <label className="text-sm">Qty:</label>
            <select
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="border rounded-md px-2 py-1 text-sm"
            >
              {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                <option key={x + 1} value={x + 1}>
                  {x + 1}
                </option>
              ))}
            </select>
          </div>
        )}
        <button
          onClick={handleAddToCart}
          disabled={product.countInStock === 0}
          className="bg-brand text-white px-5 py-2.5 rounded-md hover:bg-brand-dark disabled:opacity-50"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;

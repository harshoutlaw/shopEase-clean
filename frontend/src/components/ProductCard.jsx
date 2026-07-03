import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col">
      <Link to={`/product/${product._id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 object-cover rounded-lg mb-3"
        />
        <h3 className="font-semibold text-gray-800">{product.name}</h3>
        <p className="text-xs text-gray-500 mb-1">{product.category}</p>
      </Link>
      <div className="mt-auto flex items-center justify-between pt-2">
        <span className="font-bold text-brand">${product.price.toFixed(2)}</span>
        <Link
          to={`/product/${product._id}`}
          className="text-xs bg-brand text-white px-3 py-1.5 rounded-md hover:bg-brand-dark"
        >
          View
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;

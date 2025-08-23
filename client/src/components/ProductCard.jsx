import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate();

  const handleClick = () => {
    
    navigate(`/product/${product.name}-${product.id}`);
  };

  return (
    <div className="border rounded-lg p-1 bg-white shadow-md cursor-pointer">
      <img
        src={product.image_url}
        alt={product.name}
        className="w-full h-40 object-cover rounded-lg mb-2"
        onClick={handleClick}
      />
      <h3 className="text-xl font-semibold mb-1" onClick={handleClick}>
        {product.name}
      </h3>
      <p className="text-gray-600 mb-2">{product.description}</p>
      <p className="text-lg font-bold text-indigo-600 mb-2">
        {product.price} تومان
      </p>
      <button
        onClick={() => onAddToCart(product.id)}
        className="w-full py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition duration-200"
      >
        افزودن به سبد خرید
      </button>
    </div>
  );
}

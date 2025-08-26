// src/components/ProductCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { toPersianNumber, formatNumber } from "../utils/number";

export default function ProductCard({
  product,
  addedToCart = false,
  onAddToCart,
  onRemoveFromCart,
  disabled = false, // برای غیرفعال شدن دکمه هنگام درخواست
}) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${product.name}-${product.id}`);
  };

  const handleCartClick = () => {
    if (addedToCart) onRemoveFromCart?.(product.id);
    else onAddToCart?.(product.id);
  };

  const btnBase =
    "px-2 py-1 text-[10px] sm:text-xs font-semibold flex items-center rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
  const btnState = addedToCart
    ? "bg-rose-600 hover:bg-rose-700 text-white"
    : "bg-indigo-600 hover:bg-indigo-700 text-white";
  const btnText = addedToCart ? "حذف از سبد" : "افزودن";

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col">
      {/* تصویر */}
      <div
        className="aspect-square overflow-hidden rounded-t-xl cursor-pointer"
        onClick={handleClick}
      >
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* اطلاعات */}
      <div className="flex flex-col justify-between flex-1 p-2">
        <h2 className="text-xs sm:text-sm font-medium text-gray-800 line-clamp-2 mb-2">
          {product.name}
        </h2>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleCartClick}
            disabled={disabled}
            aria-pressed={addedToCart}
            className={`${btnBase} ${btnState}`}
          >
            {btnText}
            {!addedToCart ? (
              // آیکون سبد خرید — با صفات درست JSX
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4 mr-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993 1.263 12A1.125 1.125 0 0119.75 22.5H4.25A1.125 1.125 0 013.13 21.007l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
            ) : (
              // آیکون حذف
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4 mr-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.74-3.75H4.999m2.25 0V4.5A1.5 1.5 0 018.749 3h6.502A1.5 1.5 0 0116.75 4.5v.75"
                />
              </svg>
            )}
          </button>

          <p className="text-xs sm:text-sm font-bold text-gray-900">
            {toPersianNumber(formatNumber(product.price))}{" "}
            <span className="text-[10px] font-normal text-gray-600">تومان</span>
          </p>
        </div>
      </div>
    </div>
  );
}

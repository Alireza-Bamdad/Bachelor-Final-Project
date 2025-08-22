// src/components/AddToCartButton.jsx
import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function AddToCartButton({ productId, className = '' }) {
  const { addToCart } = useCart();
  const [busy, setBusy] = useState(false);

  const handleAdd = async () => {
    try {
      setBusy(true);
      await addToCart(productId, 1);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      onClick={handleAdd}
      disabled={busy}
      className={`w-full py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 ${className}`}
    >
      {busy ? 'در حال افزودن...' : 'افزودن به سبد'}
    </button>
  );
}

import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProductById, getAllProducts } from "../services/admin/product";
import ProductCard from "../components/ProductCard";
import { addToCart } from "../services/cart";

export default function ProductDetail() {
  const { slug  } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const id = slug.split("-").pop(); 
  useEffect(() => {
    const fetchData = async () => {
      const data = await getProductById(id);
      setProduct(data);

      const allProducts = await getAllProducts();

      const relatedProducts = allProducts.filter(
        (p) => p.category === data.category && p.id !== data.id
      );
      setRelated(relatedProducts);
    };

    fetchData();
  }, [id]);

  const handleAddToCart = async (productId) => {
    await addToCart(productId, 1);
  };

  if (!product) return <p>در حال بارگذاری...</p>;

  return (
    <div className="container mx-auto p-6">
        <h1>{`توضیحات ${product.name}`}</h1>
      <div className="flex flex-col lg:flex-row gap-6">
        
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full lg:w-1/2 h-auto object-cover rounded-lg"
        />
        <div className="lg:w-1/2">
          <h2 className="text-3xl font-bold mb-4">{product.name}</h2>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-xl font-bold text-indigo-600 mb-4">
            {product.price} تومان
          </p>
          <button
            onClick={() => handleAddToCart(product.id)}
            className="py-2 px-4 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700"
          >
            خرید
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <>
          <h3 className="text-2xl font-bold mt-10 mb-4">محصولات مرتبط</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={handleAddToCart} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

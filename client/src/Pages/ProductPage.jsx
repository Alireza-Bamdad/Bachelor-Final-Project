import { useState, useEffect } from "react";
import { getAllProducts } from "../services/admin/product"; 
import { getAllCategories } from "../services/admin/categories"; 
import { addToCart } from "../services/cart";
import ProductCard from "../components/ProductCard";

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const productsData = await getAllProducts();
      const categoriesData = await getAllCategories();
      setProducts(productsData);
      setCategories(categoriesData);
    };
    fetchData();
  }, []);

  useEffect(() => {
    let filtered = products;
    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedCategory) {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }
    setFilteredProducts(filtered);
  }, [searchQuery, selectedCategory, products]);

  const handleAddToCart = async (productId) => {
    await addToCart(productId, 1);
    console.log(`Added ${productId} to cart`);
  };

  return (
    <div className="container mx-auto p-6">
      <h4 className="text-2xl font-bold text-center mb-6">محصولات</h4>

      <div className="mb-6 flex justify-between items-center">
        <div className="flex">
          <input
            type="text"
            placeholder="جستجو..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border ml-4 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">همه دسته‌ها</option>
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center">
            محصولی یافت نشد.
          </p>
        )}
      </div>
    </div>
  );
}

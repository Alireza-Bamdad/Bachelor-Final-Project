import { useState, useEffect } from 'react';
import { getAllProducts } from '../services/admin/product'; 
import { getAllCategories } from '../services/admin/categories'; 
import { useAuth } from '../context/AuthContext';
import { addToCart } from '../services/cart';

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
    console.log(`Added ${productId} to cart`);
    const addTo = await addToCart(productId , 1);
    console.log(addTo)
  };



  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">محصولات</h1>

      {/* Search and Filter Section */}
      <div className="mb-6 flex justify-between items-center">
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="جستجو..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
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

      {/* Product List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.id} className="border rounded-lg p-4 bg-white shadow-md">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2">{product.description}</p>
              <p className="text-lg font-bold text-indigo-600 mb-4">
                {product.price} تومان
              </p>

              <button
                onClick={() => handleAddToCart(product.id)}
                className="w-full py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition duration-200"
              >
                افزودن به سبد خرید
              </button>


            </div>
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

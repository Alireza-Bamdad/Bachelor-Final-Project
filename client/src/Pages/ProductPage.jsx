import { useState, useEffect } from "react";
import { getAllProducts } from "../services/admin/product";
import { getAllCategories } from "../services/admin/categories";
import { addToCart, removeFromCart, getCart } from "../services/cart";
import ProductCard from "../components/ProductCard";
import toast, { Toaster } from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [cartIds, setCartIds] = useState(() => new Set());
  const [updatingId, setUpdatingId] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          getAllProducts(),
          getAllCategories(),
        ]);

        setProducts(Array.isArray(productsData) ? productsData : productsData?.data || []);
        setCategories(Array.isArray(categoriesData) ? categoriesData : categoriesData?.data || []);
      } catch (e) {
        console.error(e);
        toast.error("خطا در دریافت داده‌ها");
      }


      const cart = await getCart();
      const ids = new Set(Array.isArray(cart) ? cart.map((c) => c.productId) : []);
      setCartIds(ids);

    };

    fetchData();
  }, []);

  useEffect(() => {
    let filtered = [...products];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter((p) => p.name?.toLowerCase().includes(q));
    }
    if (selectedCategory) {
      const catId = Number(selectedCategory);
      filtered = filtered.filter((p) => Number(p.category_id) === catId);
    }
    setFilteredProducts(filtered);
  }, [searchQuery, selectedCategory, products]);

  const handleAddToCart = async (productId) => {
    if (!user) {
      toast.error("برای افزودن به سبد خرید، ابتدا وارد حساب کاربری شوید.");
      return;
    }
    try {
      setUpdatingId(productId);
      await addToCart(productId, 1);
      setCartIds((prev) => {
        const next = new Set(prev);
        next.add(productId);
        return next;
      });
      toast.success("به سبد اضافه شد");
    } catch (e) {
      console.error(e);
      toast.error("افزودن به سبد ناموفق بود");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleRemoveFromCart = async (productId) => {
    if (!user) {
      toast.error("برای مدیریت سبد خرید، ابتدا وارد حساب کاربری شوید.");
      return;
    }
    try {
      setUpdatingId(productId);
      await removeFromCart(productId);
      setCartIds((prev) => {
        const next = new Set(prev);
        next.delete(productId);
        return next;
      });
      toast.success("از سبد حذف شد");
    } catch (e) {
      console.error(e);
      toast.error("حذف از سبد ناموفق بود");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-6">
      <Toaster position="top-center" />

      <h4 className="text-xl sm:text-2xl font-bold text-center mb-6">محصولات</h4>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center w-full">
          <input
            type="text"
            placeholder="جستجو..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-64 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full sm:w-56 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">همه دسته‌ها</option>
            {Array.isArray(categories) &&
              categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
          </select>
        </div>
      </div>

      {/* product */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addedToCart={cartIds.has(product.id)}
              onAddToCart={handleAddToCart}
              onRemoveFromCart={handleRemoveFromCart}
              disabled={updatingId === product.id}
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

// src/pages/Home.jsx
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../services/admin/product";
import { useEffect, useState } from "react";
import Carousel from "../components/Carousel";
import ArticleCard from "../components/ArticleCard";
// import Navbar from "../components/Navbar"; // اگر می‌خوای استفاده کنی، از کامنت دربیار

const Home = () => {
  // ——— داده‌ی نمونه مقاله (اگر API داری جایگزین کن)
  const articles = [
    { id: 1, title: "عنوان مقاله ۱", excerpt: "خلاصه کوتاه …", cover: "" },
    { id: 2, title: "عنوان مقاله ۲", excerpt: "خلاصه کوتاه …", cover: "" },
    { id: 3, title: "عنوان مقاله ۳", excerpt: "خلاصه کوتاه …", cover: "" },
    { id: 4, title: "عنوان مقاله ۴", excerpt: "خلاصه کوتاه …", cover: "" },
  ];

  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");

  // ——— سبد خرید: مجموعه‌ای از IDها
  const [cartIds, setCartIds] = useState(() => new Set());

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const productsData = await getAllProducts();
        if (isMounted) setProducts(Array.isArray(productsData) ? productsData : []);
      } catch (e) {
        if (isMounted) setError("خطا در دریافت محصولات. لطفاً دوباره تلاش کنید.");
      } finally {
        if (isMounted) setLoading(false);
      }
    })();
    return () => { isMounted = false; };
  }, []);

  // ——— افزودن/حذف از سبد
  const addToCart = (id) => {
    setCartIds(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };
  const removeFromCart = (id) => {
    setCartIds(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  return (
    <>
      {/* <Navbar /> */}

      <main dir="rtl" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-8">
        {/* Banner */}
        <section aria-label="بنر">
          <div className="w-full rounded-2xl overflow-hidden bg-gray-100">
            <img
              src="/images/baner2.png"
              alt="بنر فروشگاه"
              loading="eager"
              className="w-full h-auto object-cover aspect-[16/7] sm:aspect-[16/6] lg:aspect-[16/5]"
            />
          </div>
        </section>

        {/* Products */}
        <section className="space-y-4">
          <header className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold">محصولات</h2>
            <Link
              to="/products"
              className="inline-flex items-center gap-1 text-sm sm:text-base text-blue-600 hover:text-blue-700 transition-colors"
            >
              نمایش همه
              <span className="inline-block rotate-180">➜</span>
            </Link>
          </header>

          {loading && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4  ">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-64 rounded-xl bg-gray-100 animate-pulse" />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="p-4 rounded-xl bg-red-50 text-red-700 text-sm">{error}</div>
          )}

          {!loading && !error && products.length === 0 && (
            <div className="p-4 rounded-xl bg-gray-50 text-gray-600 text-sm">
              محصولی یافت نشد.
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <Carousel step={256}>
              {products.map((product) => (
                <div key={product.id} className="shrink-0 w-44 sm:w-52 lg:w-60">
                  <ProductCard
                    product={product}
                    addedToCart={cartIds.has(product.id)}
                    onAddToCart={(id) => addToCart(id)}
                    onRemoveFromCart={(id) => removeFromCart(id)}
                  />
                </div>
              ))}
            </Carousel>
          )}
        </section>

        {/* Articles */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold">مقالات</h2>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 text-sm sm:text-base text-blue-600 hover:text-blue-700 transition-colors"
            >
              نمایش همه
              <span className="inline-block rotate-180">➜</span>
            </Link>
          </div>

          <Carousel step={248}>
            {articles.map((a) => (
              <div key={a.id} className="shrink-0">
                <ArticleCard article={a} />
              </div>
            ))}
          </Carousel>
        </section>
        <section className="space-y-6 my-10">
          <div className="grid grid-flow-col grid-rows-2 gap-4 sm:flex sm:items-center sm:justify-between">

          <div className="flex flex-col items-center">
            <img src="/images/shipping-fast-solid-svgrepo-com.svg" alt=""  className="w-10"/>
            <p className="text-gray-500 font-bold text-xs">ارسال سریع</p>
          </div>
          <div className="flex flex-col items-center">
            <img src="/images/verified-svgrepo-com.svg" alt=""  className="w-10"/>
            <p className="text-gray-500 font-bold text-xs"> تضمین کیفبت کالا</p>
          </div>
          <div className="flex flex-col items-center">
            <img src="/images/deliverylocation.svg" alt=""  className="w-10"/>
            <p className="text-gray-500 font-bold text-xs">ارسال به سراسر ایران</p>
          </div>
            <div className="flex flex-col items-center">
            <img src="/images/customer-service-agent-svgrepo-com.svg" alt=""  className="w-10"/>
            <p className="text-gray-500 font-bold text-xs"> پشتیبانی 24 ساعته</p>
          </div>
          </div>

        </section>
      </main>

      <Footer />
    </>
  );
};

export default Home;

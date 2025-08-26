import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../../services/admin/product";
import { getAllCategories } from "../../services/admin/categories";
import { toPersianNumber, formatNumber } from "../../utils/number";
import QuillFormik from "../../components/QuillFormik";

export default function ProductManager() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await getAllProducts();
      setProducts(res);
    } catch (err) {
      console.error("خطا در دریافت محصولات:", err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await getAllCategories();
      setCategories(res);
    } catch (err) {
      console.error("خطا در دریافت دسته‌بندی‌ها:", err);
    }
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("نام محصول الزامی است"),
    price: Yup.number()
      .typeError("قیمت باید عدد باشد")
      .required("قیمت الزامی است"),
    stock: Yup.number()
      .typeError("تعداد باید عدد باشد")
      .required("تعداد الزامی است"),
    category_id: Yup.string().required("دسته‌بندی الزامی است"),
    part_number: Yup.string().max(120, "حداکثر ۱۲۰ کاراکتر"),
    brand: Yup.string().nullable(),
    tags: Yup.string().nullable(),
    compatible_vehicles: Yup.string().nullable(),
  });

  const handleSubmit = async (values, { resetForm }) => {
    if (!imageFile && !editingId) {
      alert("عکس محصول الزامی است");
      return;
    }

    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("description", values.description);
    formData.append("price", values.price);
    formData.append("stock", values.stock);
    formData.append("category_id", values.category_id);
    formData.append("part_number", values.part_number);
    formData.append("brand", values.brand);
    formData.append("tags", values.tags);
    formData.append("compatible_vehicles", values.compatible_vehicles);
    if (imageFile) formData.append("image", imageFile);

    try {
      if (editingId) {
        await updateProduct(editingId, formData);
      } else {
        await createProduct(formData);
      }

      resetForm();
      setImagePreview(null);
      setImageFile(null);
      setEditingId(null);
      setEditingProduct(null);
      fetchProducts();
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.message || "خطا در ذخیره‌سازی محصول");
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setEditingProduct(product);
    setImagePreview(product.image_url);
    setImageFile(null);
  };

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      fetchProducts();
    } catch (err) {
      console.error("خطا در حذف محصول:", err);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };
  
  return (
    <div className="max-w-5xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">مدیریت محصولات</h2>

      {/* فرم افزودن/ویرایش محصول */}
      <Formik
        enableReinitialize
        initialValues={{
          name: editingProduct?.name || "",
          description: editingProduct?.description || "",
          price: editingProduct?.price || "",
          stock: editingProduct?.stock || "",
          category_id: editingProduct?.category_id || "",
          part_number: editingProduct?.part_number || "",
          brand: editingProduct?.brand || "",
          tags: editingProduct?.tags || "",
          compatible_vehicles: editingProduct?.compatible_vehicles || "",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, setFieldValue }) => (
          <Form className="p-4 rounded shadow flex flex-col gap-3 mb-6">
            <Field
              name="name"
              placeholder="نام محصول"
              className="border rounded p-2"
            />
            <ErrorMessage
              name="name"
              component="div"
              className="text-red-500"
            />

            <QuillFormik
              name="description"
              value={values.description}
              setFieldValue={setFieldValue}
              placeholder="توضیحات محصول را وارد کنید..."
            />

            <div className="flex flex-col md:flex-row gap-2">
              <Field
                name="price"
                placeholder="قیمت"
                className="border rounded p-2 flex-1"
                onChange={handleChange}
                value={values.price}
              />
              <Field
                name="stock"
                placeholder="تعداد"
                className="border rounded p-2 flex-1"
                onChange={handleChange}
                value={values.stock}
              />
            </div>
            <ErrorMessage
              name="price"
              component="div"
              className="text-red-500"
            />
            <ErrorMessage
              name="stock"
              component="div"
              className="text-red-500"
            />

            {/* دسته‌بندی */}
            <Field
              as="select"
              name="category_id"
              className="border rounded p-2"
            >
              <option value="">انتخاب دسته‌بندی</option>
              {categories.map((cat) => (
                
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>

              ))}
            </Field>
            <ErrorMessage
              name="category_id"
              component="div"
              className="text-red-500"
            />

            <div className="flex flex-col md:flex-row gap-2">
              <Field
                name="part_number"
                placeholder="شماره فنی (part number)"
                className="border rounded p-2 flex-1"
              />
              <Field
                name="brand"
                placeholder="برند (brand)"
                className="border rounded p-2 flex-1"
              />
            </div>
            <ErrorMessage
              name="part_number"
              component="div"
              className="text-red-500"
            />
            <ErrorMessage
              name="brand"
              component="div"
              className="text-red-500"
            />

            <Field
              name="tags"
              placeholder="تگ‌ها"
              className="border rounded p-2"
            />
            <ErrorMessage
              name="tags"
              component="div"
              className="text-red-500"
            />

            <div>
              <Field
                as="input"
                name="compatible_vehicles"
                placeholder="سازگاری با چه ماشین‌هایی؟"
                className="border w-full rounded p-2 font-mono"
              />
              <ErrorMessage
                name="compatible_vehicles"
                component="div"
                className="text-red-500"
              />
            </div>

            <input
              type="file"
              onChange={handleImageChange}
              className="border w-40 rounded-xl p-2"
              accept="image/*"
            />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="w-24 h-24 object-cover rounded mt-2"
              />
            )}

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              {editingId ? "ویرایش محصول" : "افزودن محصول"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setEditingProduct(null);
                  setImageFile(null);
                  setImagePreview(null);
                }}
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition"
              >
                انصراف از ویرایش
              </button>
            )}
          </Form>
        )}
      </Formik>

      {/* لیست محصولات */}
      <ul className="flex flex-col gap-3">
        {products.map((p) => {
          const tagsLine = Array.isArray(p.tags)
            ? p.tags.join(", ")
            : p.tags || "";
          return (
            <li
              key={p.id}
              className="flex flex-col md:flex-row items-center p-3 rounded shadow gap-3"
            >
              <img
                src={p.image_url}
                alt={p.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1 w-full">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                  <strong className="text-lg">{p.name}</strong>
                  <span className="text-sm text-gray-600">
                    {p.brand ? `برند: ${p.brand}` : ""}
                    {p.brand && p.part_number ? " | " : ""}
                    {p.part_number ? `Part#: ${p.part_number}` : ""}
                  </span>
                </div>
                <p className="text-sm text-gray-700">{p.description}</p>
                <p className="mt-1">
                  {toPersianNumber(formatNumber(p.price))} تومان{" "}
                  (موجودی: {toPersianNumber(formatNumber(p.stock))})
                </p>
                {tagsLine && (
                  <p className="text-xs text-gray-500 mt-1">تگ‌ها: {tagsLine}</p>
                )}
                {p.compatible_vehicles && (
                  <details className="mt-1">
                    <summary className="cursor-pointer text-xs text-gray-600">
                      خودروهای سازگار
                    </summary>
                    <pre className="bg-gray-100 p-2 rounded text-xs overflow-auto">
                      {p.compatible_vehicles}
                    </pre>
                  </details>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(p)}
                  className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500"
                  title="ویرایش"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 text-white"
                  title="حذف"
                >
                  🗑
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

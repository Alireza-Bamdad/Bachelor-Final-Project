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


export default function ProductManager() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null); // ✅ اضافه شد
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    const res = await getAllProducts();
    setProducts(res);
  };

  const fetchCategories = async () => {
    const res = await getAllCategories();
    setCategories(res);
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("نام محصول الزامی است"),
    price: Yup.number().typeError("قیمت باید عدد باشد").required("قیمت الزامی است"),
    stock: Yup.number().typeError("تعداد باید عدد باشد").required("تعداد الزامی است"),
    category_id: Yup.string().required("دسته‌بندی الزامی است"),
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
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setEditingProduct(product); 
    setImagePreview(product.image_url);
    setImageFile(null);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    fetchProducts();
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

      <Formik
        enableReinitialize
        initialValues={{
          name: editingProduct?.name || "",
          description: editingProduct?.description || "",
          price: editingProduct?.price || "",
          stock: editingProduct?.stock || "",
          category_id: editingProduct?.category_id || "",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange }) => (
          <Form className="bg-white p-4 rounded shadow flex flex-col gap-3 mb-6">
            <Field name="name" placeholder="نام محصول" className="border rounded p-2" />
            <ErrorMessage name="name" component="div" className="text-red-500" />

            <Field as="textarea" name="description" placeholder="توضیحات" className="border rounded p-2" />
            <ErrorMessage name="description" component="div" className="text-red-500" />

            <div className="flex flex-col md:flex-row gap-2">
              <Field
                name="price"
                type="number"
                placeholder="قیمت"
                className="border rounded p-2 flex-1"
                onChange={handleChange}
                value={values.price}
              />
              <Field
                name="stock"
                type="number"
                placeholder="تعداد"
                className="border rounded p-2 flex-1"
                onChange={handleChange}
                value={values.stock}
              />
            </div>
            <ErrorMessage name="price" component="div" className="text-red-500" />
            <ErrorMessage name="stock" component="div" className="text-red-500" />

            <Field as="select" name="category_id" className="border rounded p-2">
              <option value="">انتخاب دسته‌بندی</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Field>
            <ErrorMessage name="category_id" component="div" className="text-red-500" />

            <input type="file" onChange={handleImageChange} className="border rounded p-2" />
            {imagePreview && (
              <img src={imagePreview} alt="Preview" className="w-24 h-24 object-cover rounded mt-2" />
            )}

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              {editingId ? "ویرایش محصول" : "افزودن محصول"}
            </button>
          </Form>
        )}
      </Formik>

      <ul className="flex flex-col gap-3">
        {products.map((p) => (
          <li
            key={p.id}
            className="flex flex-col md:flex-row items-center bg-white p-3 rounded shadow gap-3"
          >
            <img src={p.image_url} alt={p.name} className="w-20 h-20 object-cover rounded" />
            <div className="flex-1">
              <strong className="text-lg">{p.name}</strong>
              <p>{p.description}</p>
              <p>
                {toPersianNumber(formatNumber(p.price))} تومان (موجودی:{" "}
                {toPersianNumber(formatNumber(p.stock))})
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(p)}
                className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500"
              >
                ✏️
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 text-white"
              >
                🗑
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

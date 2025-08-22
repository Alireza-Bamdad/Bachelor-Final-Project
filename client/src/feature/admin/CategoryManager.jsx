import { useEffect, useState } from "react";
import { getAllCategories, createCategory, updateCategory, deleteCategory } from "../../services/admin/categories";

export default function CategoryManager() {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState({ name: "", description: "" });
  const [editingCategory, setEditingCategory] = useState(null);

  // Fetch categories on initial load
  useEffect(() => {
    getCategories();
  }, []);

  const getCategories = async () => {
    const res = await getAllCategories();
    setCategories(res);
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append("name", newCategory.name);
    form.append("description", newCategory.description);

    await createCategory(form);
    setNewCategory({ name: "", description: "" });
    getCategories(); // Refresh category list
  };

  const handleUpdateCategory = async (e, id) => {
    e.preventDefault();
    const form = new FormData();
    form.append("name", editingCategory.name);
    form.append("description", editingCategory.description);

    await updateCategory(id, form);
    setEditingCategory(null); // Exit edit mode
    getCategories(); // Refresh category list
  };

  const handleDeleteCategory = async (id) => {
    await deleteCategory(id);
    getCategories(); // Refresh category list
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCategory({ ...newCategory, [name]: value });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingCategory({ ...editingCategory, [name]: value });
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8">مدیریت کتگوری</h1>

      {/* Create Category Section */}
      <div className="mb-8 p-6 bg-white rounded-lg shadow-md">
        <h3 className="text-2xl font-semibold mb-4">اضافه کردن دسته‌بندی جدید</h3>
        <form onSubmit={handleCreateCategory}>
          <div className="mb-4">
            <label className="block text-gray-600 font-medium mb-2">نام دسته‌بندی:</label>
            <input
              type="text"
              name="name"
              value={newCategory.name}
              onChange={handleInputChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-600 font-medium mb-2">توضیحات:</label>
            <textarea
              name="description"
              value={newCategory.description}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition duration-200"
          >
            ایجاد دسته‌بندی
          </button>
        </form>
      </div>

      {/* Categories List Section */}
      <div className="p-6 bg-white rounded-lg shadow-md">
        <h3 className="text-2xl font-semibold mb-4">دسته‌بندی‌ها</h3>
        {categories.length > 0 ? (
          <ul>
            {categories.map((category) => (
              <li key={category.id} className="border-b border-gray-300 py-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-xl font-semibold text-gray-800">{category.name}</h4>
                    <p className="text-gray-600">{category.description}</p>
                  </div>

                  {/* Edit and Delete Buttons */}
                  <div className="space-x-4">
                    <button
                      onClick={() => setEditingCategory(category)}
                      className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition duration-200"
                    >
                      ویرایش
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(category.id)}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200"
                    >
                      حذف
                    </button>
                  </div>
                </div>

                {/* Edit Form */}
                {editingCategory?.id === category.id && (
                  <form onSubmit={(e) => handleUpdateCategory(e, category.id)} className="mt-4">
                    <div className="mb-4">
                      <label className="block text-gray-600 font-medium mb-2">نام دسته‌بندی:</label>
                      <input
                        type="text"
                        name="name"
                        value={editingCategory.name}
                        onChange={handleEditChange}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-600 font-medium mb-2">توضیحات:</label>
                      <textarea
                        name="description"
                        value={editingCategory.description}
                        onChange={handleEditChange}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="flex space-x-4">
                      <button
                        type="submit"
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-200"
                      >
                        بروزرسانی
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingCategory(null)}
                        className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition duration-200"
                      >
                        لغو
                      </button>
                    </div>
                  </form>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">دسته‌بندی‌ای وجود ندارد.</p>
        )}
      </div>
    </div>
  );
}

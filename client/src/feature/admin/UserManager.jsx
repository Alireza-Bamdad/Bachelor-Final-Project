import { useState, useEffect } from "react";
import { createUser, updateUser, deleteUser, getAllUsers } from "../../services/admin/user";

export default function UserManager() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ first_name: "", last_name: "", phone: "", email: "", role: "" ,password:""});
  const [editingUser, setEditingUser] = useState(null);

  // Fetch users on component load
  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    const res = await getAllUsers();
    setUsers(res);
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await createUser(newUser);
      getUsers(); // Refresh users list
      setNewUser({
         first_name: "",
         last_name: "", 
         phone: "", 
         email: "", 
         role: "" ,
         password:"",
        
        });
    } catch (error) {
      console.error("Error in creating user:", error);
    }
  };

  const handleUpdateUser = async (e, id) => {
    e.preventDefault();
    try {
      await updateUser(id, editingUser);
      getUsers(); // Refresh users list
      setEditingUser(null); // Exit edit mode
    } catch (error) {
      console.error("Error in updating user:", error);
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await deleteUser(id);
      getUsers(); // Refresh users list
    } catch (error) {
      console.error("Error in deleting user:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser({ ...newUser, [name]: value });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingUser({ ...editingUser, [name]: value });
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">مدیریت کاربران</h1>

      {/* Create User Section */}
      <div className="mb-8 p-6 bg-white rounded-lg shadow-md">
        <h3 className="text-2xl font-semibold mb-4">ایجاد کاربر جدید</h3>
        <form onSubmit={handleCreateUser}>
          <div className="mb-4">
            <label className="block text-gray-600 font-medium mb-2">نام:</label>
            <input
              type="text"
              name="first_name"
              value={newUser.first_name}
              onChange={handleInputChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-600 font-medium mb-2">نام خانوادگی:</label>
            <input
              type="text"
              name="last_name"
              value={newUser.last_name}
              onChange={handleInputChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-600 font-medium mb-2">شماره تلفن:</label>
            <input
              type="text"
              name="phone"
              value={newUser.phone}
              onChange={handleInputChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-600 font-medium mb-2">ایمیل:</label>
            <input
              type="email"
              name="email"
              value={newUser.email}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-600 font-medium mb-2">نقش:</label>
            <input
              type="text"
              name="role"
              value={newUser.role}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-600 font-medium mb-2">رمزعبور:</label>
            <input
              type="password"
              name="password"
              required
              value={newUser.password}
              onChange={handleInputChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition duration-200"
          >
            ایجاد کاربر
          </button>
        </form>
      </div>

      {/* Users List Section */}
      <div className="p-6 bg-white rounded-lg shadow-md">
        <h3 className="text-2xl font-semibold mb-4">لیست کاربران</h3>
        {users.length > 0 ? (
          <ul>
            {users.map((user) => (
              <li key={user.id} className="border-b border-gray-300 py-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-xl font-semibold text-gray-800">{user.first_name} {user.last_name}</h4>
                    <p className="text-gray-600">{user.phone}</p>
                    <p className="text-gray-600">{user.email}</p>
                    <p className="text-gray-600">{user.role}</p>
                  </div>

                  {/* Edit and Delete Buttons */}
                  <div className="space-x-4">
                    <button
                      onClick={() => setEditingUser(user)}
                      className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition duration-200"
                    >
                      ویرایش
                    </button>
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200"
                    >
                      حذف
                    </button>
                  </div>
                </div>

                {/* Edit Form */}
                {editingUser?.id === user.id && (
                  <form onSubmit={(e) => handleUpdateUser(e, user.id)} className="mt-4">
                    <div className="mb-4">
                      <label className="block text-gray-600 font-medium mb-2">نام:</label>
                      <input
                        type="text"
                        name="first_name"
                        value={editingUser.first_name}
                        onChange={handleEditChange}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-600 font-medium mb-2">نام خانوادگی:</label>
                      <input
                        type="text"
                        name="last_name"
                        value={editingUser.last_name}
                        onChange={handleEditChange}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-600 font-medium mb-2">شماره تلفن:</label>
                      <input
                        type="text"
                        name="phone"
                        value={editingUser.phone}
                        onChange={handleEditChange}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-600 font-medium mb-2">ایمیل:</label>
                      <input
                        type="email"
                        name="email"
                        value={editingUser.email}
                        onChange={handleEditChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-600 font-medium mb-2">نقش:</label>
                      <input
                        type="text"
                        name="role"
                        value={editingUser.role}
                        onChange={handleEditChange}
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
                        onClick={() => setEditingUser(null)}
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
          <p className="text-gray-500">هیچ کاربری یافت نشد.</p>
        )}
      </div>
    </div>
  );
}

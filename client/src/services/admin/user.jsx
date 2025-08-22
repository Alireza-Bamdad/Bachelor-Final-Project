import { http } from '../http.js';


export const createUser = async (formData) => {
    try {
        const { data } = await http.post("/admin/users/create-user", formData)
        return data
    } catch (error) {
        console.error("Error in creating user:", error.response ? error.response.data : error.message);
        throw error;
    }

};

// ویرایش اطلاعات کاربر
export const updateUser = async (id, formData) => {
  try {
    const { data } = await http.put(`/admin/users/update-user/${id}`, formData);
    return data;
  } catch (error) {
    console.error("Error in updating user:", error.response ? error.response.data : error.message);
    throw error;
  }
};

// حذف کاربر
export const deleteUser = async (id) => {
  try {
    const { data } = await http.delete(`/admin/users/delete-user/${id}`);
    return data;
  } catch (error) {
    console.error("Error in deleting user:", error.response ? error.response.data : error.message);
    throw error;
  }
};

// دریافت تمام کاربران
export const getAllUsers = async () => {
  try {
    const { data } = await http.get(`/admin/users/all-users`);
    return data;
  } catch (error) {
    console.error("Error in fetching users:", error.response ? error.response.data : error.message);
    throw error;
  }
};

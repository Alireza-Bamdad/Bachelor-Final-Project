import {http} from '../http.js';


export const getAllCategories = async ()=>{
    const res = await http.get("/admin/categories/all-categories");
    return  res.data;
}



export const createCategory = async (formData) => {
  const res = await http.post("/admin/categories/create-category", formData);
  return res.data;
};

export const updateCategory = async (id, formData) => {
  const res = await http.put(`/admin/categories/update-category/${id}`, formData);
  return res.data;
};

export const deleteCategory = async (id) => {
  const res = await http.delete(`/admin/categories/delete-category/${id}`);
  return res.data;
};

// src/services/admin/product.jsx
import { http } from "../http.js";

export const getAllProducts = async () => {
  try {
    const { data } = await http.get("/admin/products/all-products");
    return data;
  } catch (error) {
    console.error("خطا در دریافت محصولات:", error);
    throw error;
  }
};

export const createProduct = async (formData) => {
  
    const { data } = await http.post("/admin/products/create-product", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;

};

export const updateProduct = async (id, formData ) => {
      const { data } = await http.put(`/admin/products/update-product/${id}`, formData,{
          headers: { "Content-Type": "multipart/form-data" },

      });
      return data;



  

};

export const deleteProduct = async (id) => {
  const { data } = await http.delete(`/admin/products/delete-product/${id}`);
  return data;
};

export const getProductById = async (id) => {
  const { data } = await http.get(`/admin/products/product/${id}`);
  return data.product;
};

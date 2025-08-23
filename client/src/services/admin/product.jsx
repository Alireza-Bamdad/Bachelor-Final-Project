// src/services/admin/product.jsx
import { http } from "../http.js";

export const getAllProducts = async () => {
  const { data } = await http.get("/admin/products/all-products");
  return data;
};

export const createProduct = async (formData /* FormData */) => {
  const { data } = await http.post("/admin/products/create-product", formData);
  return data;
};

export const updateProduct = async (id, formData /* FormData */) => {
  const { data } = await http.put(`/admin/products/update-product/${id}`, formData);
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

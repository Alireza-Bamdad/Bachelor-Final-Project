import { http } from "../http.js";

export const getAllProducts = async () => {
  const { data } = await http.get("/admin/products/all-products");
  return data;
};

export const createProduct = async (product) => {
  const { data } = await http.post("/admin/products/create-product", product, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const updateProduct = async (id, product) => {
  const { data } = await http.put(`/admin/products/update-product/${id}`, product, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const deleteProduct = async (id) => {
  const { data } = await http.delete(`/admin/products/delete-product/${id}`);
  return data;
};

export const getProductById = async (id) => {
  try {
    const response = await axios.get(`admin/products/product/${id}`);
    return response.data.product;  
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
};
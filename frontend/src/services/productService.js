import axios from "axios";
const API = "http://localhost:5000/product";

const getAuthHeaders = (isFormData = false) => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    ...(isFormData && { "Content-Type": "multipart/form-data" })
  }
});

export const getProducts = () =>
  axios.get(`${API}/getallproducts`, getAuthHeaders());

export const addProduct = (data) =>
  axios.post(
    `${API}/addproduct`,
    data,
    getAuthHeaders(true)   // 👈 IMPORTANT
  );

export const searchProduct = (id) =>
  axios.get(`${API}/getproduct/${id}`, getAuthHeaders());

export const deleteProduct = (id) =>
  axios.delete(`${API}/deleteproduct/${id}`, getAuthHeaders());

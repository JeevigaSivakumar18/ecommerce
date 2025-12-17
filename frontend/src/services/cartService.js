import axios from "axios";
const API = "http://localhost:5000/cart";

const getAuthHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`
  }
});

export const viewCart = () =>
  axios.get(`${API}/viewcart`, getAuthHeaders());

export const addToCart = (data) =>
  axios.post(`${API}/addtocart`, data, getAuthHeaders());

export const deleteCart = (id) =>
  axios.delete(`${API}/deletecart/${id}`, getAuthHeaders());

import axios from "axios";

const API = "http://localhost:5000/order";

const getAuthHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`
  }
});

export const checkoutOrder = () =>
  axios.post(`${API}/checkout`, {}, getAuthHeaders());

export const getMyOrders = () =>
  axios.get(`${API}/myorders`, getAuthHeaders());

export const getAllOrders = () =>
  axios.get(`${API}/allorders`, getAuthHeaders());

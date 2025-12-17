import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import Cart from "./pages/Cart";
import Auth from "./pages/Auth";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminOrders from "./pages/AdminOrders";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      
      <Routes>
        <Route path="/login" element={<Auth />} />
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route
  path="/add-product"
  element={
    <ProtectedRoute roleRequired="admin">
      <AddProduct />
    </ProtectedRoute>
  }
/>

      <Route
  path="/cart"
  element={
    <ProtectedRoute>
      <Cart />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/orders"
  element={
    <ProtectedRoute roleRequired="admin">
      <AdminOrders />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
};
 
export default App;

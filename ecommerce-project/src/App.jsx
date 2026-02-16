import { HomePage } from "./pages/home/HomePage";
import { useState, useEffect } from "react";
import axios from "axios";
import { Routes, Route } from "react-router";
import "./App.css";
import { CheckoutPage } from "./pages/checkout/CheckoutPage";
import { OrdersPage } from "./pages/orders/OrdersPage";
import { TrackPackage } from "./pages/TrackPackage";
import { PageNotFound } from "./pages/PageNotFound";
function App() {
  const [cart, setCart] = useState([]);
  const getCartData = async () => {
    const response = await axios.get("/api/cart-items?expand=product");
    setCart(response.data);
  };
  useEffect(() => {
    //this is a query parameter it lets us add additional parameters to our request
    //backend will expland the cart with product details
    getCartData();
  }, []);
  return (
    <Routes>
      <Route
        index
        element={<HomePage cart={cart} getCartData={getCartData} />}
      />
      <Route
        path="/checkout"
        element={<CheckoutPage cart={cart} getCartData={getCartData} />}
      />
      <Route path="/orders" element={<OrdersPage cart={cart} />} />
      <Route
        path="/tracking/:orderId/:productId"
        element={<TrackPackage cart={cart} />}
      />
      <Route path="*" element={<PageNotFound cart={cart} />} />
    </Routes>
  );
}

export default App;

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
  useEffect(() => {
    //this is a query parameter it lets us add additional parameters to our request
    //backend will expland the cart with product details
    axios.get("/api/cart-items?expand=product").then((response) => {
      setCart(response.data);
    });
  }, []);
  return (
    <Routes>
      <Route index element={<HomePage cart={cart} />} />
      <Route path="/checkout" element={<CheckoutPage cart={cart} />} />
      <Route path="/orders" element={<OrdersPage cart={cart} />} />
      <Route path="/tracking" element={<TrackPackage />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App;

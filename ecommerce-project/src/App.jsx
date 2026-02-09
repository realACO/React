import { HomePage } from "./pages/HomePage";
import { Routes, Route } from "react-router";
import "./App.css";
import { CheckoutPage } from "./pages/checkout/CheckoutPage";
import { OrdersPage } from "./pages/OrdersPage";
import { TrackPackage } from "./pages/TrackPackage";
import { PageNotFound } from "./pages/PageNotFound";
function App() {
  return (
    <Routes>
      <Route index element={<HomePage />} />;
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/orders" element={<OrdersPage />} />
      <Route path="/tracking" element={<TrackPackage />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App;

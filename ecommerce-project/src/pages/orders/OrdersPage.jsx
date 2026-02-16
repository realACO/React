import axios from "axios";
import { useState, useEffect, Fragment } from "react";
import { OrdersGrid } from "./OrdersGrid";
import "./OrdersPage.css";
import { Header } from "../../Components/Header";
export function OrdersPage({ cart, getCartData }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    const getProductsData = async () => {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    };
    getProductsData();
  }, []);
  return (
    <>
      <title>Orders</title>
      <link rel="icon" type="image/svg+xml" href="orders-favicon.png"></link>
      <Header cart={cart}></Header>

      <div className="orders-page">
        <div className="page-title">Your Orders</div>
        <OrdersGrid orders={orders} getCartData={getCartData}></OrdersGrid>
      </div>
    </>
  );
}

import { Fragment } from "react";
import { OrderHeader } from "./OrderHeader";
import { OrderDetailGrid } from "./OrderDetailGrid";
export function OrdersGrid({ orders, getCartData }) {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        return (
          <div key={order.id} className="order-container">
            <OrderHeader order={order}></OrderHeader>
            <OrderDetailGrid
              order={order}
              getCartData={getCartData}
            ></OrderDetailGrid>
          </div>
        );
      })}
    </div>
  );
}

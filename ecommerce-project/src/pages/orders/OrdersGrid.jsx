import { Fragment } from "react";
import { OrderHeader } from "./OrderHeader";
import { OrderDetailGrid } from "./OrderDetailGrid";
export function OrdersGrid({ orders }) {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        return (
          <div key={order.id} className="order-container">
            <OrderHeader order={order}></OrderHeader>
            <OrderDetailGrid order={order}></OrderDetailGrid>
          </div>
        );
      })}
    </div>
  );
}

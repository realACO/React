import { CartItemDetails } from "./CartItemDetails";
import { DeliveryOptions } from "../DeliveryOptions";
import { DeliveryDate } from "./DeliveryDate";
export function OrderSummary({ deliveryOptions, getCartData, cart }) {
  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 &&
        cart.map((cartItem) => {
          const selectedDeliveryOptions = deliveryOptions.find(
            (deliveryOption) => {
              return deliveryOption.id === cartItem.deliveryOptionId;
            },
          );
          return (
            <div key={cartItem.productId} className="cart-item-container">
              <DeliveryDate
                selectedDeliveryOptions={selectedDeliveryOptions}
              ></DeliveryDate>

              <div className="cart-item-details-grid">
                <CartItemDetails
                  cartItem={cartItem}
                  getCartData={getCartData}
                ></CartItemDetails>

                <DeliveryOptions
                  deliveryOptions={deliveryOptions}
                  getCartData={getCartData}
                  cartItem={cartItem}
                ></DeliveryOptions>
              </div>
            </div>
          );
        })}
    </div>
  );
}

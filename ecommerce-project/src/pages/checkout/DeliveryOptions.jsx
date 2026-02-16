import { formatMoney } from "../../utils/money";
import dayjs from "dayjs";
import axios from "axios";
export function DeliveryOptions({ deliveryOptions, getCartData, cartItem }) {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOptions.map((deliveryOption) => {
        let priceString = "FREE Shipping";
        if (deliveryOption.priceCents > 0) {
          priceString = `${formatMoney(deliveryOption.priceCents)} -
                                            Shipping`;
        }
        const unpdateDeliveryOption = async () => {
          await axios.put(`/api/cart-items/${cartItem.productId}`, {
            deliveryOptionId: deliveryOption.id,
          });
          await getCartData();
        };
        return (
          <div
            key={deliveryOption.id}
            className="delivery-option"
            onClick={unpdateDeliveryOption}
          >
            <input
              type="radio"
              checked={deliveryOption.id === cartItem.deliveryOptionId}
              onChange={() => {}}
              //whenever we use checked property we have to use a onChange property with it
              //here we use onClick before we dont actuall need onchange so we pass empty function in onChange
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`}
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format(
                  "dddd, MMMM D",
                )}
              </div>
              <div className="delivery-option-price">{priceString}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

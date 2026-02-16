import "./CartItemDetails.css";
import { formatMoney } from "../../../utils/money";
import axios from "axios";
import { useState } from "react";
export function CartItemDetails({ cartItem, getCartData }) {
  const [isQuantityUpdating, setIsQuantityUpdating] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);
  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await getCartData();
  };

  const updateQuantity = async () => {
    if (isQuantityUpdating) {
      await axios.put(`/api/cart-items/${cartItem.productId}`, {
        quantity: Number(quantity),
      });
      await getCartData();
      setIsQuantityUpdating(false);
    } else {
      setIsQuantityUpdating(true);
    }
  };

  const quantityUpdationFunction = (event) => {
    setQuantity(event.target.value);
  };

  const handleQuantityKeyDown = (event) => {
    const keyPressed = event.key;
    if (keyPressed === "Enter") {
      updateQuantity();
    } else if (keyPressed === "Escape") {
      setQuantity(cartItem.quantity);
      setIsQuantityUpdating(false);
    }
  };
  return (
    <>
      <img className="product-image" src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">{cartItem.product.name}</div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:
            {isQuantityUpdating ? (
              <input
                type="text"
                className="quantity-input"
                value={quantity}
                onChange={quantityUpdationFunction}
                onKeyDown={handleQuantityKeyDown}
              />
            ) : (
              <span className="quantity-label">{cartItem.quantity}</span>
            )}
          </span>
          <span
            className="update-quantity-link link-primary"
            onClick={updateQuantity}
          >
            Update
          </span>
          <span
            className="delete-quantity-link link-primary"
            onClick={deleteCartItem}
          >
            Delete
          </span>
        </div>
      </div>
    </>
  );
}

import dayjs from "dayjs";
import { Fragment } from "react";
import buyagain from "../../assets/images/icons/buy-again.png";
export function OrderDetailGrid({ order }) {
  return (
    <div className="order-details-grid">
      {order.products.map((orderProduct) => {
        return (
          //we cant use normal fragment because as we loop through the map we need to assigned the returned container with a key value
          //so we import fragment
          <Fragment key={orderProduct.product.id}>
            <div className="product-image-container">
              <img src={orderProduct.product.image} />
            </div>

            <div className="product-details">
              <div className="product-name">{orderProduct.product.name}</div>
              <div className="product-delivery-date">
                Arriving on:{" "}
                {dayjs(orderProduct.estimatedDeliveryTimeMs).format("MMMM D")}
              </div>
              <div className="product-quantity">
                Quantity: {orderProduct.quantity}
              </div>
              <button className="buy-again-button button-primary">
                <img className="buy-again-icon" src={buyagain} />
                <span className="buy-again-message">Add to Cart</span>
              </button>
            </div>

            <div className="product-actions">
              <a href="/tracking">
                <button className="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>
          </Fragment>
        );
      })}

      <div className="product-image-container">
        <img src="images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg" />
      </div>

      <div className="product-details">
        <div className="product-name">Adults Plain Cotton T-Shirt - 2 Pack</div>
        <div className="product-delivery-date">Arriving on: August 19</div>
        <div className="product-quantity">Quantity: 2</div>
        <button className="buy-again-button button-primary">
          <img className="buy-again-icon" src={buyagain} />
          <span className="buy-again-message">Add to Cart</span>
        </button>
      </div>

      <div className="product-actions">
        <a href="/tracking">
          <button className="track-package-button button-secondary">
            Track package
          </button>
        </a>
      </div>
    </div>
  );
}

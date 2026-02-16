import { Product } from "./Product";
export function ProductsGrid({ products, getCartData }) {
  return (
    <div className="products-grid">
      {products.map((product) => {
        return (
          <Product
            key={product.id}
            product={product}
            getCartData={getCartData}
          ></Product>
        );
      })}
    </div>
  );
}

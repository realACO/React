import { Product } from "./Product";
export function ProductsGrid({ products, getCartData }) {
  return (
    <div className="products-grid">
      {products.map((product) => {
        //we wanted seperate useState for ecah maped item since we cant place useState here we will make a seperate componenet for it and and use useState on top of it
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

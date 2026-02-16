import "./HomePage.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../../Components/Header";
import { ProductsGrid } from "./ProductsGrid";
export function HomePage({ cart, getCartData }) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const getHomeData = async () => {
      const response = await axios.get("/api/products");
      setProducts(response.data);
    };
    getHomeData();
  }, []);
  return (
    <>
      <title>HomePage</title>
      <link rel="icon" type="image/svg+xml" href="home-favicon.png"></link>
      <Header cart={cart}></Header>
      <div className="home-page">
        <ProductsGrid
          products={products}
          getCartData={getCartData}
        ></ProductsGrid>
      </div>
    </>
  );
}

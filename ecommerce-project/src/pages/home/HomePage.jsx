import "./HomePage.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../../Components/Header";
import { ProductsGrid } from "./ProductsGrid";
export function HomePage({ cart, getCartData }) {
  const [products, setProducts] = useState([]);

  //inside useEffect we cant directly use await function
  // so we make another function inside that function and retun it once
  useEffect(() => {
    const getHomeData = async () => {
      const response = await axios.get("/api/products");
      setProducts(response.data);
    };
    // dont need to write http://localhost:3000
    //we can create a shortcut in vite.confid.js

    //async await lets us write asynchronous code in a normal form
    //we dont need to write .then if we use it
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

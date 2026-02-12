import "./HomePage.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../../Components/Header";
import { ProductsGrid } from "./ProductsGrid";
export function HomePage({ cart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // dont need to write http://localhost:3000
    //we can create a shortcut in vite.confid.js
    axios.get("/api/products").then((response) => {
      setProducts(response.data);
    });
  }, []);
  return (
    <>
      <title>HomePage</title>
      <link rel="icon" type="image/svg+xml" href="home-favicon.png"></link>
      <Header cart={cart}></Header>
      <div className="home-page">
        <ProductsGrid products={products}></ProductsGrid>
      </div>
    </>
  );
}

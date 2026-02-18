import "./HomePage.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../../Components/Header";
import { ProductsGrid } from "./ProductsGrid";
import { useSearchParams } from "react-router";
export function HomePage({ cart, getCartData }) {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");
  useEffect(() => {
    const getHomeData = async () => {
      const urlPath = search
        ? `/api/products?search=${search}`
        : "/api/products";
      const response = await axios.get(urlPath);
      setProducts(response.data);
    };
    getHomeData();
  }, [search]);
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

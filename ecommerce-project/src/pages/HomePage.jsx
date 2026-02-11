import "./HomePage.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../Components/Header";
import checkmark from "../assets/images/icons/checkmark.png";
// import { products } from "../../starting-code/data/products";
// dont need to import products as we will be suing out backend server to generate the stuff we need
export function HomePage() {
  const [products, setProducts] = useState([]);

  //fetch is a build in function provided by javascript
  //istead of fetch use axios.get
  useEffect(() => {
    axios.get("http://localhost:3000/api/products").then((response) => {
      setProducts(response.data);
    });
  }, []);
  //empty array means this code only runs once
  //we will pust it inside a useEffect so that whenever the page represhes, no new request is sent again
  // fetch("http://localhost:3000/api/products")
  //   .then((response) => {
  //     return response.json();
  //   })
  //   .then((data) => {
  //     console.log(data);
  //   });
  //respponse also has a inbuild function called ,json, its  a asynchronous function that return a promise to we can also use .then function in it
  //inside it we will find the data of the jason
  // response.json().then((data) => {
  //   console.log(data);
  // });
  //if there is a nested then statement we can make teh statement small bu returnnin gresponse.json
  //and moving the code after then outside
  //fetch return s a promise and a promise lets us wait for the asuynchronous code to finish
  //it has a function called .then() inside it  we pass a arrow fucntion
  return (
    <>
      <title>HomePage</title>
      <link rel="icon" type="image/svg+xml" href="home-favicon.png"></link>
      <Header></Header>
      <div className="home-page">
        <div class="products-grid">
          {products.map((product) => {
            return (
              <div key={product.id} class="product-container">
                <div class="product-image-container">
                  <img class="product-image" src={product.image} />
                </div>

                <div class="product-name limit-text-to-2-lines">
                  {product.name}
                </div>

                <div class="product-rating-container">
                  <img
                    class="product-rating-stars"
                    src={`images/ratings/rating-${product.rating.stars * 10}.png`}
                  />
                  <div class="product-rating-count link-primary">
                    {product.rating.count}
                  </div>
                </div>

                <div class="product-price">
                  ${(product.priceCents / 100).toFixed(2)}
                </div>

                <div class="product-quantity-container">
                  <select>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                  </select>
                </div>

                <div class="product-spacer"></div>

                <div class="added-to-cart">
                  <img src={checkmark} />
                  Added
                </div>

                <button class="add-to-cart-button button-primary">
                  Add to Cart
                </button>
              </div>
            );
          })}

          <div class="product-container">
            <div class="product-image-container">
              <img
                class="product-image"
                src="images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg"
              />
            </div>

            <div class="product-name limit-text-to-2-lines">
              Adults Plain Cotton T-Shirt - 2 Pack
            </div>

            <div class="product-rating-container">
              <img
                class="product-rating-stars"
                src="images/ratings/rating-45.png"
              />
              <div class="product-rating-count link-primary">56</div>
            </div>

            <div class="product-price">$7.99</div>

            <div class="product-quantity-container">
              <select>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
              </select>
            </div>

            <div class="product-spacer"></div>

            <div class="added-to-cart">
              <img src={checkmark} />
              Added
            </div>

            <button class="add-to-cart-button button-primary">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

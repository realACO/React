import axios from "axios";
import { it, expect, describe, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { HomePage } from "./HomePage";
import { userEvent } from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
//header should be inside router because the hompage has a header componenet that uses Link and inorder to use link we have to use ReactRouter

//describe-groups related tests
//it defines single test case
//expect- make assursions
//vi- vitest mocking spying utility
//beforeEach- runs setup code before each test
vi.mock("axios");
//mock so that no real api calls happen
describe("HomePage component", () => {
  let getCartData;
  let user;

  beforeEach(() => {
    getCartData = vi.fn();

    //whenever aios.get is called this function will be called
    //int this fake functin we should match what axoios .get actually returns
    //here its the objext that have a array of data in it

    //since the original get function is a async function we need to eigther Promise,resolve or make the fuction used inside a async function
    axios.get.mockImplementation(async (urlPath) => {
      if (urlPath === "/api/products") {
        return {
          data: [
            {
              id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
              image: "images/products/athletic-cotton-socks-6-pairs.jpg",
              name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
              rating: {
                stars: 4.5,
                count: 87,
              },
              priceCents: 1090,
              keywords: ["socks", "sports", "apparel"],
            },
            {
              id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
              image: "images/products/intermediate-composite-basketball.jpg",
              name: "Intermediate Size Basketball",
              rating: {
                stars: 4,
                count: 127,
              },
              priceCents: 2095,
              keywords: ["sports", "basketballs"],
            },
          ],
        };
      }
    });
    user = userEvent.setup();
  });

  it("displays the products correct", async () => {
    //ender id used to render react component
    render(
      <MemoryRouter>
        <HomePage cart={[]} getCartData={getCartData} />
      </MemoryRouter>,
    );

    //screen is used to access the rendered component
    const productContainers = await screen.findAllByTestId("product-container");

    expect(productContainers.length).toBe(2);

    expect(
      within(productContainers[0]).getByText(
        "Black and Gray Athletic Cotton Socks - 6 Pairs",
      ),
    ).toBeInTheDocument();
    //within lets us find a element within or inside a element
    expect(
      within(productContainers[1]).getByText("Intermediate Size Basketball"),
    ).toBeInTheDocument();
  });

  it("adds a product to cart", async () => {
    render(
      <MemoryRouter>
        <HomePage cart={[]} getCartData={getCartData} />
      </MemoryRouter>,
    );
    const productContainers = await screen.findAllByTestId("product-container");
    const quantitySelector1 = within(productContainers[0]).getByTestId(
      "product-quantity-selector",
    );
    await user.selectOptions(quantitySelector1, "2");
    const addToCartButton1 = within(productContainers[0]).getByTestId(
      "add-to-cart-button",
    );
    await user.click(addToCartButton1);
    const quantitySelector2 = within(productContainers[1]).getByTestId(
      "product-quantity-selector",
    );
    await user.selectOptions(quantitySelector2, "3");
    const addToCartButton2 = within(productContainers[1]).getByTestId(
      "add-to-cart-button",
    );
    await user.click(addToCartButton2);
    expect(axios.post).toHaveBeenNthCalledWith(1, "/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 2,
    });
    expect(axios.post).toHaveBeenNthCalledWith(2, "/api/cart-items", {
      productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
      quantity: 3,
    });
    expect(getCartData).toHaveBeenCalledTimes(2);
  });
});

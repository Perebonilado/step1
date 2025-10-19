import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import HomePage from "../pages/index";

describe("Add products to the shopping cart..", () => {
  it("ensures cart is initially empty", async () => {
    render(<HomePage />);
    const openCheckoutButton = screen.getByTestId("open-checkout-button");

    fireEvent.click(openCheckoutButton);

    const emptyCartText = screen.getByTestId("empty-cart-text");

    expect(emptyCartText).toHaveTextContent("Your cart is empty")
  });

  it("calculates total correctly", async ()=> {
    render(<HomePage />);
    const incrementButton = screen.getByTestId("increment-button");
    const addToCartButton = screen.getByTestId("add-to-cart-button");
    const openCheckoutButton = screen.getByTestId("open-checkout-button");

    const productCountToAdd = 5;

    for (let i = 0; i < productCountToAdd - 1; i++) {
      fireEvent.click(incrementButton);
    }

    fireEvent.click(addToCartButton);

    fireEvent.click(openCheckoutButton);

    const totalValue = screen.getByTestId("total-value");

    await waitFor(()=>{
      expect(totalValue).toHaveTextContent("199.95")
    }, { timeout: 2000 })
  })
});

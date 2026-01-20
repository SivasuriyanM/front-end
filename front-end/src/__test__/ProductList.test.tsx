import React from "react";
import { screen } from "@testing-library/react";
import ProductList from "../Component/ProductList";
import { renderWithStore } from "./testUtils";

describe("ProductList Component", () => {
  it("shows loading state", () => {
    renderWithStore(React.createElement(ProductList), {
      preloadedState: {
        product: {
          products: [],
          loading: true,
          error: null,
        },
      },
    });

    expect(screen.getByRole("status")).toHaveTextContent(
      "Loading products"
    );
  });

  it("shows error state", () => {
    renderWithStore(React.createElement(ProductList), {
      preloadedState: {
        product: {
          products: [],
          loading: false,
          error: "Failed to fetch",
        },
      },
    });

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Failed to fetch"
    );
  });

  it("renders product cards", () => {
    renderWithStore(React.createElement(ProductList), {
      preloadedState: {
        product: {
          loading: false,
          error: null,
          products: [
            {
              id: 1,
              title: "Product 1",
              price: 50,
              description: "desc",
              category: "cat",
              image: "img",
            },
          ],
        },
      },
    });

    expect(screen.getByText("Product 1")).toBeInTheDocument();
    expect(screen.getByText("$50")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("alt", "Product 1");
  });
});
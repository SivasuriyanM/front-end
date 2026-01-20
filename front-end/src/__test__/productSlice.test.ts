import reducer, {
  fetchProducts,
} from "../redux/features/productSlice";

describe("productSlice reducer", () => {
  const initialState = {
    products: [],
    loading: false,
    error: null,
  };

  it("should handle initial state", () => {
    expect(reducer(undefined, { type: "unknown" })).toEqual(initialState);
  });

  it("should handle fetchProducts.pending", () => {
    const state = reducer(initialState, fetchProducts.pending("", undefined));
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it("should handle fetchProducts.fulfilled", () => {
    const mockProducts = [
      {
        id: 1,
        title: "Test Product",
        price: 100,
        description: "desc",
        category: "cat",
        image: "img",
      },
    ];

    const state = reducer(
      initialState,
      fetchProducts.fulfilled(mockProducts, "", undefined)
    );

    expect(state.loading).toBe(false);
    expect(state.products.length).toBe(1);
  });

  it("should handle fetchProducts.rejected", () => {
    const action = {
      type: fetchProducts.rejected.type,
      error: { message: "Network error" },
    };

    const state = reducer(initialState, action);
    expect(state.loading).toBe(false);
    expect(state.error).toBe("Network error");
  });
});

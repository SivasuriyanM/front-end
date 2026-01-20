import store from "../redux/store";

describe("Redux Store", () => {
  it("should initialize correctly", () => {
    const state = store.getState();
    expect(state.product).toBeDefined();
    expect(state.product.products).toEqual([]);
  });
});

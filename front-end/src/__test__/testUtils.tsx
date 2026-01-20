import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { render } from "@testing-library/react";
import productReducer from "../redux/features/productSlice";
// ...existing code...

export function renderWithStore(
  ui: React.ReactElement,
  {
    preloadedState,
  }: {
    preloadedState?: any; // changed to any to avoid strict key mismatch
  } = {}
) {
  const store = configureStore({
    reducer: productReducer,
    preloadedState: preloadedState as any, // cast to avoid TS error
  });

  return render(<Provider store={store}>{ui}</Provider>);
}
// src/App.tsx
import  { useEffect } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../hooks"; // custom typed hooks
import  { type RootState}  from "../redux/store";
import  {fetchProducts}  from "../redux/features/productSlice";
// import './productList.css'
function ProductList() {
  const dispatch =useAppDispatch();

  // Select state from product slice
  const { products, loading, error } = useSelector(
    (state: RootState) => state.product
  );

  // Fetch products on mount
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
  <main className="products">
  <section className="products__section" aria-labelledby="products-heading">
    <header className="products__header">
      <h1 id="products-heading" className="products__title">
        Products
      </h1>
    </header>

    {loading && (
      <p className="products__status" role="status" aria-live="polite" aria-atomic="true">
        Loading products…
      </p>
    )}

    {error && (
      <p className="products__error" role="alert" aria-atomic="true">
        Error: {error}
      </p>
    )}

    {!loading && !error && (
      <ul className="products__list">
        {products.map((product) => (
            <li className="products__item" key={product.id}>
            <article
                className="product-card"
                tabIndex={0}
                aria-labelledby={`product-title-${product.id}`}
                aria-describedby={`product-desc-${product.id}`}
            >
                <img
                src={product.image}
                alt={product.title}
                className="product-card__image"
                loading="lazy"
                />

                <div className="product-card__content">
                <h2
                    id={`product-title-${product.id}`}
                    className="product-card__title"
                >
                    {product.title}
                </h2>

                <p className="product-card__category">
                    {product.category}
                </p>

                <p
                    id={`product-desc-${product.id}`}
                    className="product-card__description"
                >
                    {product.description}
                </p>

                <p className="product-card__price">
                    ${product.price}
                </p>
                </div>
            </article>
            </li>
        ))}
    </ul>
    )}
  </section>
</main>


  );
}

export default ProductList;

"use client";

/**
 * DOLLY P. BEAUTY PLACE
 * SHOP CATALOGUE COMPONENT
 *
 * Displays products retrieved from the Google Sheets database.
 * Supports searching, category filtering and stock filtering.
 */

import { useMemo, useState } from "react";
import type { Product } from "@/types/product";

interface ShopCatalogueProps {
  products: Product[];
}

export default function ShopCatalogue({
  products,
}: ShopCatalogueProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");

  // Product card colours used when a product has no image.
  const productColors = [
    "product-pink",
    "product-blue",
    "product-gold",
    "product-lilac",
  ];

  const productSymbols = ["✧", "♡", "❋", "✦"];

  // Format prices using Nigerian Naira.
  function formatPrice(price: number) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(price);
  }

  // Build a unique category list from the live products.
  const categories = useMemo(() => {
    return [
      "All",
      ...Array.from(
        new Set(products.map((product) => product.category))
      ).sort(),
    ];
  }, [products]);

  // Apply search, category and stock filters.
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        product.name.toLowerCase().includes(search) ||
        product.brand.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search);

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      const matchesStock =
        stockFilter === "All" ||
        (stockFilter === "Available" &&
          product.availableQuantity > 0) ||
        (stockFilter === "Low Stock" &&
          product.stockStatus.toLowerCase() === "low stock");

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStock
      );
    });
  }, [products, searchTerm, selectedCategory, stockFilter]);

  return (
    <main className="shop-page">

      {/* Shop introduction */}
      <section className="shop-hero">
        <span className="eyebrow">THE DOLLY P. COLLECTION</span>

        <h1>
          Find your
          <br />
          <em>beauty essentials.</em>
        </h1>

        <p>
          Explore our collection of skincare, fragrances,
          personal-care products and everyday beauty favourites.
        </p>
      </section>

      {/* Catalogue */}
      <section className="shop-catalogue section">

        <div className="shop-heading">
          <div>
            <span className="eyebrow">EXPLORE OUR COLLECTION</span>
            <h2>Shop all products</h2>
            <p>
              {filteredProducts.length} products found
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="shop-controls">

          <div className="shop-search">
            <span>⌕</span>

            <input
              type="search"
              placeholder="Search products, brands..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
              aria-label="Search products"
            />
          </div>

          <select
            value={stockFilter}
            onChange={(event) =>
              setStockFilter(event.target.value)
            }
            aria-label="Filter by stock status"
          >
            <option value="All">All stock statuses</option>
            <option value="Available">Available products</option>
            <option value="Low Stock">Low stock</option>
          </select>

        </div>

        {/* Category filters */}
        <div className="shop-category-filters">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                selectedCategory === category
                  ? "category-filter active"
                  : "category-filter"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Product grid */}
        {filteredProducts.length > 0 ? (

          <div className="product-grid shop-product-grid">

            {filteredProducts.map((product, index) => (

              <article
                className="product-card"
                key={product.productId}
              >

                <a
                  href={`/products/${product.productId}`}
                  className="product-image-link"
                >

                  <div
                    className={`product-image ${
                      productColors[index % productColors.length]
                    }`}
                    style={
                      product.imageUrl
                        ? {
                            backgroundImage: `url("${product.imageUrl}")`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                          }
                        : undefined
                    }
                  >

                    {!product.imageUrl && (
                      <>
                        <span className="product-symbol">
                          {productSymbols[
                            index % productSymbols.length
                          ]}
                        </span>

                        <span className="product-brand">
                          DOLLY P. BEAUTY
                        </span>
                      </>
                    )}

                    <span
                      className={`product-badge ${
                        product.availableQuantity <= 0
                          ? "out-of-stock-badge"
                          : ""
                      }`}
                    >
                      {product.availableQuantity > 0
                        ? product.stockStatus
                        : "Out of Stock"}
                    </span>

                  </div>

                </a>

                <div className="product-information">

                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>
                    <a href={`/products/${product.productId}`}>
                      {product.name}
                    </a>
                  </h3>

                  <p className="shop-product-brand">
                    {product.brand}
                  </p>

                  <div className="product-bottom">

                    <strong>
                      {formatPrice(product.sellingPrice)}
                    </strong>

                    <a
                      href={`/products/${product.productId}`}
                      className="product-view-button"
                      aria-label={`View ${product.name}`}
                    >
                      →
                    </a>

                  </div>

                </div>

              </article>

            ))}

          </div>

        ) : (

          <div className="empty-shop">

            <span>♡</span>

            <h3>No products found</h3>

            <p>
              Try another search term or select a different category.
            </p>

            <button
              type="button"
              className="primary-button"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
                setStockFilter("All");
              }}
            >
              Clear filters
            </button>

          </div>

        )}

      </section>

    </main>
  );
}
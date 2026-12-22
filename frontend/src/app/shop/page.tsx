/**
 * DOLLY P. BEAUTY PLACE
 * SHOP PAGE
 *
 * Retrieves live products from Google Apps Script
 * and passes them to the interactive catalogue.
 */

import { getProducts } from "@/lib/api";
import ShopCatalogue from "@/components/products/ShopCatalogue";
import type { Product } from "@/types/product";

export const metadata = {
  title: "Shop Beauty Products | Dolly P. Beauty Place",
  description:
    "Explore skincare, perfumes, roll-on, body care and beauty essentials at Dolly P. Beauty Place.",
};

export default async function ShopPage() {
  let products: Product[] = [];
  let apiError = false;

  try {
    products = await getProducts();
  } catch (error) {
    console.error("Shop catalogue error:", error);
    apiError = true;
  }

  return (
    <>
      {apiError ? (
        <div className="empty-shop">
          <span>♡</span>
          <h3>Our collection is temporarily unavailable.</h3>
          <p>Please try again shortly.</p>
        </div>
      ) : (
        <ShopCatalogue products={products} />
      )}
    </>
  );
}
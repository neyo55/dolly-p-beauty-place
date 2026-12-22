/**
 * DOLLY P. BEAUTY PLACE
 * GOOGLE APPS SCRIPT API CLIENT
 *
 * PURPOSE:
 * Connects the Next.js frontend to the Google Sheets
 * database through the deployed Apps Script Web App.
 */

import type {
  Product,
  ProductsApiResponse,
} from "@/types/product";

// ==========================================
// API CONFIGURATION
// ==========================================

const API_URL = process.env.APPS_SCRIPT_API_URL;

/**
 * Product IDs reserved for backend testing.
 *
 * These products remain in Google Sheets but
 * are temporarily hidden from the public store.
 */
const EXCLUDED_PRODUCT_IDS = [
  "DP-0004",
  "DP-0005",
];

// ==========================================
// FETCH ALL PRODUCTS
// ==========================================

export async function getProducts(): Promise<Product[]> {
  if (!API_URL) {
    throw new Error(
      "Missing APPS_SCRIPT_API_URL in frontend/.env.local"
    );
  }

  const response = await fetch(
    `${API_URL}?action=products`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      next: {
        revalidate: 60,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `Product API request failed: ${response.status}`
    );
  }

  const data: ProductsApiResponse = await response.json();

  if (!data.success || !Array.isArray(data.products)) {
    throw new Error(
      data.message || "Unable to retrieve products."
    );
  }

  // Hide backend testing products from the storefront.
  const publicProducts = data.products.filter(
    (product) =>
      !EXCLUDED_PRODUCT_IDS.includes(product.productId)
  );

  return publicProducts;
}

// ==========================================
// FETCH A SINGLE PRODUCT
// ==========================================

export async function getProductById(
  productId: string
): Promise<Product | null> {
  const products = await getProducts();

  return (
    products.find(
      (product) => product.productId === productId
    ) || null
  );
}

// ==========================================
// FETCH PRODUCTS BY CATEGORY
// ==========================================

export async function getProductsByCategory(
  category: string
): Promise<Product[]> {
  const products = await getProducts();

  return products.filter(
    (product) =>
      product.category.toLowerCase() ===
      category.toLowerCase()
  );
}
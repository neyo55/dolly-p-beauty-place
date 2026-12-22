/**
 * DOLLY P. BEAUTY PLACE
 * PRODUCT DATA TYPE
 *
 * Defines the structure of products returned
 * by the Google Apps Script API.
 */

export interface Product {
  productId: string;
  name: string;
  category: string;
  brand: string;
  description: string;
  unit: string;
  sellingPrice: number;
  imageUrl: string;
  availableQuantity: number;
  stockStatus: string;
}

/**
 * Standard API response returned by Apps Script.
 */
export interface ProductsApiResponse {
  success: boolean;
  count: number;
  products: Product[];
  message?: string;
}
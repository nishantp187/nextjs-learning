import { ProductsResponse } from '@/types/product';

const API_BASE_URL = 'https://dummyjson.com';

// Utility function for making API calls
export async function fetchAPI<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);
  
  if (!response.ok) {
    throw new Error(`API call failed: ${response.statusText}`);
  }
  
  return response.json();
}

// Function to fetch products with pagination
export async function getProducts(skip = 0, limit = 10): Promise<ProductsResponse> {
  return fetchAPI<ProductsResponse>(`/products?skip=${skip}&limit=${limit}`);
}

// Function to fetch a single product
export async function getProduct(id: number) {
  return fetchAPI(`/products/${id}`);
}

// Function to search products
export async function searchProducts(query: string) {
  return fetchAPI<ProductsResponse>(`/products/search?q=${query}`);
} 
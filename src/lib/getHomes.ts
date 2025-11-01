import Product from "@/types/product";

// استخدم relative URL للعمل في client و server
const getBaseUrl = () => {
  if (typeof window !== 'undefined') {
    // في المتصفح، استخدم relative URL
    return '';
  }
  // في السيرفر، استخدم localhost
  return 'http://localhost:3000';
};

export default async function getProducts(): Promise<Product[]> {
  const baseUrl = getBaseUrl();
  const res = await fetch(`${baseUrl}/api/products`, {
    cache: 'no-store'
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }

  return res.json();
}

export async function getproductById(id: string): Promise<Product | null> {
  const baseUrl = getBaseUrl();
  const res = await fetch(`${baseUrl}/api/products/${id}`, {
    cache: 'no-store'
  });
  if (!res.ok) return null;
  return res.json();
}


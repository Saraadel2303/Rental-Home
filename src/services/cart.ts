// services/cart.ts

// استخدم relative URL للعمل في client و server
const getBaseUrl = () => {
  if (typeof window !== 'undefined') {
    return ''; // في المتصفح
  }
  return 'http://localhost:3000'; // في السيرفر
};

export async function getCart() {
  const baseUrl = getBaseUrl();
  const res = await fetch(`${baseUrl}/api/cart`, {
    cache: 'no-store'
  });
  if (!res.ok) throw new Error("Failed to fetch cart");
  return res.json();
}

export async function addToCart(productId: number, quantity: number = 1) {
  const baseUrl = getBaseUrl();
  const res = await fetch(`${baseUrl}/api/cart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, quantity }),
  });
  if (!res.ok) throw new Error("Failed to add to cart");
  return res.json();
}

export async function updateCartItem(id: string, quantity: number) {
  const baseUrl = getBaseUrl();
  const res = await fetch(`${baseUrl}/api/cart/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity }),
  });
  if (!res.ok) throw new Error("Failed to update cart item");
  return res.json();
}

export async function removeFromCart(id: string) {
  const baseUrl = getBaseUrl();
  const res = await fetch(`${baseUrl}/api/cart/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to remove cart item");
  return res.json();
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCart, updateCartItem, removeFromCart } from "@/services/cart";
import  getProducts  from "@/lib/getHomes";
import { useSession } from "next-auth/react";

export default function CartPage() {
  const { data: session, status } = useSession();
  const queryClient = useQueryClient();

  const { data: cart, isLoading: cartLoading } = useQuery({
    queryKey: ["cart"],
    queryFn: getCart,
    enabled: !!session,
  });

  const { data: products, isLoading: productsLoading } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
    enabled: !!session,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, quantity }: { id: string; quantity: number }) =>
      updateCartItem(id, quantity),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });

  const removeMutation = useMutation({
    mutationFn: (id: string) => removeFromCart(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });

  // التحقق من تسجيل الدخول
  if (status === "loading") {
    return <p className="p-8 text-gray-600">Loading...</p>;
  }

  if (!session) {
    return (
      <div className="max-w-2xl mx-auto p-8 text-center">
        <h1 className="text-3xl font-bold mb-4 text-blue-950">🔒 Access Denied</h1>
        <p className="text-gray-600 mb-6">
          You need to sign in to view your cart.
        </p>
        <Link
          href="/signin"
          className="inline-block bg-blue-900 hover:bg-blue-800 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition"
        >
          Sign In
        </Link>
      </div>
    );
  }

  if (cartLoading || productsLoading) {
    return <p className="p-8 text-gray-600">Loading cart...</p>;
  }

  if (!cart || cart.length === 0) {
    return <p className="p-8 text-gray-600">Your cart is empty 🛒</p>;
  }

  if (!products || products.length === 0) {
    return <p className="p-8 text-gray-600">Products not found</p>;
  }

  const cartItems = cart
    .map((item: any) => {
      const product = products.find((p: any) => p.id === item.productId);
      return product ? { ...product, cartId: item.id, quantity: item.quantity } : null;
    })
    .filter(Boolean);

  const totalPrice = cartItems.reduce(
    (sum: number, item: any) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6 text-blue-950">Your Cart</h1>

      <div className="space-y-4">
        {cartItems.map((item: any) => (
          <div
            key={item.cartId}
            className="flex items-center gap-4 border rounded-lg p-4 shadow-sm"
          >
            <div className="relative w-24 h-24 flex-shrink-0">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover rounded"
              />
            </div>

            <div className="flex-1">
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="text-gray-600">
                {item.price.toLocaleString()} EGP × {item.quantity}
              </p>
              <p className="text-blue-900 font-bold">
                {(item.price * item.quantity).toLocaleString()} EGP
              </p>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  item.quantity > 1
                    ? updateMutation.mutate({ id: item.cartId, quantity: item.quantity - 1 })
                    : removeMutation.mutate(item.cartId)
                }
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                –
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() =>
                  updateMutation.mutate({ id: item.cartId, quantity: item.quantity + 1 })
                }
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-right">
        <h2 className="text-2xl font-bold">
          Total: {totalPrice.toLocaleString()} EGP
        </h2>
      </div>
    </div>
  );
}

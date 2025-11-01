"use client";

import Image from "next/image";
import Link from "next/link";
import Product from "@/types/product";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addToCart } from "@/services/cart";

interface Props {
  product: Product;
}

export default function Productcart({ product }: Props) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => addToCart(product.id, 1),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });

  return (
    <div className="bg-white border rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col">
      <div className="relative w-full h-56 mb-3">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover rounded"
        />
      </div>

      <h2 className="text-xl font-semibold">{product.title}</h2>
      <p className="text-gray-600">{product.address}</p>
      <p className="mt-2 text-blue-800 font-bold text-lg">
        {product.price.toLocaleString()} EGP / Month
      </p>

      <p className="text-gray-700 mt-1">
        🛏 {product.rooms} | 🚿 {product.bathrooms} | 📐 {product.area} m²
      </p>

      <div className="flex gap-2 mt-4">
        <Link
          href={`/products/${product.id}`}
          className="flex-1 bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-800 transition text-center"
        >
          View Details
        </Link>
        <button
          onClick={() => mutation.mutate()}
          disabled={mutation.isPending}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 transition"
        >
          {mutation.isPending ? "Adding..." : "Add"}
        </button>
      </div>
    </div>
  );
}

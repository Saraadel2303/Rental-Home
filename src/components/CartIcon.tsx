"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getCart } from "@/services/cart";
import { useSession } from "next-auth/react";

export default function CartIcon() {
  const { data: session } = useSession();
  
  const { data: cart = [] } = useQuery({
    queryKey: ["cart"],
    queryFn: getCart,
    enabled: !!session, // فقط جلب البيانات إذا كان المستخدم مسجل دخول
  });

  return (
    <li className="relative">
      <Link
        href="/cart"
        className="flex items-center text-gray-700 hover:text-blue-800"
      >
        <ShoppingCart size={25} />
        {session && cart.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {cart.length}
          </span>
        )}
      </Link>
    </li>
  );
}

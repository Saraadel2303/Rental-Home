"use client";

import React, { useEffect, useState } from "react";
import Productcart from "./Productcart";
import Product from "@/types/product";
import getProducts from "@/lib/getHomes";

export default function Productlist() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredValue, setFilteredValue] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const data: Product[] = await getProducts();
      setProducts(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) return <p>Loading products...</p>;

  const filteredProducts = products.filter((product) => {
    const value = filteredValue.toLowerCase();
    if (value === "all") return true;
    if (value === "small") return Number(product.rooms) < 3;
    if (value === "medium") return Number(product.rooms) >= 3 && Number(product.rooms) <= 5;
    if (value === "large") return Number(product.rooms) > 5;
    return true;
  });

  return (
    <div>
      <div className="mb-6 flex gap-4 flex-wrap justify-end">
        {["all", "small", "medium", "large"].map((size) => (
          <button
            key={size}
            onClick={() => setFilteredValue(size)}
            className={`
              px-5 py-2 rounded-full font-semibold transition-colors duration-200
              ${filteredValue === size 
                ? "bg-blue-700 text-white shadow-lg"
                : "bg-blue-100 text-blue-800 hover:bg-blue-200"}
            `}
          >
            {size.charAt(0).toUpperCase() + size.slice(1)}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <Productcart key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

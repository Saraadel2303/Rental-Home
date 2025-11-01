"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function CategoryLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const links = [
    { href: "/category", label: "All" },
    { href: "/category/apartment", label: "Apartments" },
    { href: "/category/villa", label: "Villas" },
    { href: "/category/office", label: "Offices" },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 border-r border-blue-800 p-6">
        <h2 className="text-xl font-bold mb-6 text-white">Categories</h2>
        <ul className="space-y-4">
          {links.map((link) => {
            const isActive = pathname === link.href;

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block px-3 py-2 rounded transition ${
                    isActive
                      ? "bg-blue-700 text-white font-semibold"
                      : "text-blue-100 hover:text-blue-300"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>
      <main className="flex-1 p-8 bg-gray-50">{children}</main>
    </div>
  );
}

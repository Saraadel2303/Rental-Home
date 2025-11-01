"use client";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-blue-100 py-6">
      <div className="container mx-auto px-6 text-center space-y-3">
        
        {/* Contact Link */}
        <a
          href="/contact"
          className="text-sm font-medium text-blue-300 hover:text-white transition"
        >
          Get in Touch
        </a>

        {/* Copyright */}
        <p className="text-xs text-blue-300">
          &copy; {new Date().getFullYear()} Rental Home. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

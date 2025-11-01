import React from "react";
import { HomeModernIcon } from "@heroicons/react/24/solid";

export default function Logo() {
  return (
    <div className="flex items-center gap-2 text-blue-900 font-bold text-xl">
      <HomeModernIcon className="w-8 h-8 text-blue-900" />
      <span>Rental Home</span>
    </div>
  );
}


"use client";
import Image from "next/image";
import Link from "next/link";
import { Raleway } from "next/font/google";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default function HomeHero() {
  return (
    <div className={`relative w-full h-screen overflow-hidden ${raleway.className}`}>
      <Image
        src="/images/home3.jpg"
        alt="Quiet Urban Minimalist Street"
        fill
        priority
        className="object-cover brightness-75"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/70 via-blue-950/50 to-black/60"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
          Find Your Dream Home
        </h1>
        <p className="text-lg md:text-2xl text-blue-200 mb-8 drop-shadow">
          Elegant apartments, villas & offices for rent
        </p>
        <Link
          href="/category"
          className="bg-blue-900 hover:bg-blue-800 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition transform hover:scale-105"
        >
          Explore Now
        </Link>
      </div>
    </div>
  );
}


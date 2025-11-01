import React from "react";
import Image from "next/image";

type Home = {
  id: string;
  title: string;
  category: string;
  address: string;
  price: number;
  rooms: number;
  bathrooms: number;
  area: number;
  image: string;
};

interface Props {
  params: Promise<{ types: string }>;
}

async function getHomes(): Promise<Home[]> {
  // في server component، استخدم absolute URL مباشرة
  const res = await fetch('http://localhost:3000/api/homes', {
    cache: 'no-store'
  });
  if (!res.ok) {
    throw new Error('Failed to fetch homes');
  }
  const data: Home[] = await res.json();
  return data;
}

export default async function CategoryTypePage({ params }: Props) {
  const { types } = await params;
  const homes = await getHomes();

  const filteredHomes = homes.filter(
    (home) => home.category.toLowerCase() === types.toLowerCase()
  );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 capitalize text-blue-950">{types}</h1>

      {filteredHomes.length === 0 ? (
        <p>No properties found in this category.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHomes.map((home) => (
            <div key={home.id} className="border rounded-lg shadow p-4 flex flex-col">
              <div className="w-full h-64 relative mb-3">
                <Image
                  src={home.image}
                  alt={home.title}
                  fill
                  className="object-cover rounded"
                />
              </div>
               <h2 className="text-xl font-semibold">{home.title}</h2>
            <p className="text-gray-600">{home.address}</p>
            <p className="mt-1 font-bold text-blue-700">
              Price: {home.price.toLocaleString()} EGP
            </p>
            <p className="font-bold text-green-700">
              Rooms: {home.rooms}, Bathrooms: {home.bathrooms}
            </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

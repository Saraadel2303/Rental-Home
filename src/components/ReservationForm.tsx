"use client";

import { useState } from "react";

export default function ReservationForm({ productId }: { productId: string }) {
  const [guests, setGuests] = useState(1);
  const [date, setDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Reservation submitted:", { productId, guests, date });
    alert("Reservation submitted successfully!");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 p-4 border rounded-lg shadow-sm bg-gray-50"
    >
      <h2 className="text-xl font-semibold mb-4 text-blue-950">Make a Reservation</h2>

      <div className="mb-4">
        <label className="block mb-2 font-medium">Number of Guests</label>
        <input
          type="number"
          min={1}
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="w-full border p-2 rounded"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-medium">Reservation Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border p-2 rounded"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-950 text-white px-4 py-2 rounded hover:bg-blue-800"
      >
        Reserve Now
      </button>
    </form>
  );
}

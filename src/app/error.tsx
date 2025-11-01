"use client";

interface Props {
  error: Error;
}

export default function Error({ error }: Props) {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-gray-50 text-center px-6">
      <h1 className="text-6xl font-bold text-red-600 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">
        Something Went Wrong
      </h2>
      <p className="text-lg text-red-700 mb-6">{error.message}</p>
      <button
        onClick={() => (window.location.href = "/")}
        className="rounded-lg bg-blue-950 px-6 py-2 text-white font-medium shadow hover:bg-red-700 transition"
      >
        Go Back Home
      </button>
    </div>
  );
}

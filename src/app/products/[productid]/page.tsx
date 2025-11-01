import { getproductById } from "@/lib/getHomes";
import Image from "next/image";
import { auth } from "@/services/auth";
import ReservationForm from "@/components/ReservationForm";
import Textexpandable from "@/components/Textexpandable";

interface Props {
  params: Promise<{ productid: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { productid } = await params;
  const product = await getproductById(productid);
  return {
    title: product ? product.title : "Product not found",
  };
}

export default async function ProductPage({ params }: Props) {
  const { productid } = await params;
  const product = await getproductById(productid);
  const session = await auth();

  if (!product) {
    return <div className="p-8 text-red-600">Product not found</div>;
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
      <Textexpandable text={product.address} maxChars={8} />
      <p className="text-2xl font-bold text-green-700 mb-4">
        {product.price.toLocaleString()} EGP / Month
      </p>

      <div className="relative w-full h-80 mb-4">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover rounded-lg"
        />
      </div>

      <p className="text-gray-700">
        🛏 {product.rooms} | 🚿 {product.bathrooms} | 📐 {product.area} m²
      </p>
      {session ? (
        <ReservationForm productId={productid} />
      ) : (
        <p className="mt-6 text-red-600">
          Please <a href="/signin" className="underline">login</a> to make a reservation.
        </p>
      )}
    </div>
  );
}

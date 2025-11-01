import Productlist from "@/components/Productlist";

interface Props {
  searchParams: { rooms?: string };
}

export const revalidate = 15;

export default function ProductsPage({ searchParams }: Props) {
  const rooms = searchParams.rooms ?? "all";
  const filteredValue = rooms.toLowerCase();

  console.log("Filtered Value (Server):", filteredValue);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-blue-950">Available Homes</h1>
      <Productlist filteredValue={filteredValue} />
    </div>
  );
}

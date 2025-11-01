"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface Props {
  name: string;
  path: string;
}

export default function NavLinks({ name, path }: Props) {
  const pathname = usePathname();

  return (
    <li>
      <Link
        href={path}
        className={`transition-colors text-lg no-underline ${
          pathname === path
            ? "text-blue-950 font-semibold"
            : "text-gray-700"
        } hover:text-blue-800`}
      >
        {name}
      </Link>
    </li>
  );
}

"use client";

import { useSession, signOut } from "next-auth/react";
import NavLinks from "./Navlinks";
import CartIcon from "./CartIcon";
import Image from "next/image";

const links = [
  { path: "/", name: "Home" },
  { path: "/category", name: "Category" },
  { path: "/products", name: "Products" },
  { path: "/contactus", name: "Contact Us" },
];

export default function Nav() {
  const { data: session } = useSession(); // client-side session

  return (
    <ul className="flex gap-8 items-center list-none">
      {links.map(({ name, path }) => (
        <NavLinks key={path} name={name} path={path} />
      ))}

      {session ? (
        <>
          <li>
            <button onClick={() => signOut()} className="text-gray-700 text-lg hover:text-red-600 transition">
              Sign out
            </button>
          </li>
          {session.user?.image && (
            <Image
              src={session.user.image}
              alt="user image"
              width={32}
              height={32}
              className="rounded-full border border-gray-300"
            />
          )}
        </>
      ) : (
        <NavLinks path="/signin" name="Sign in" />
      )}

      <CartIcon />
    </ul>
  );
}

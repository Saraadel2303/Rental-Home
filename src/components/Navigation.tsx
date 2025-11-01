import React from "react";
import Logo from "./Logo";
import Nav from "./Nav";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 h-16 w-full z-50 flex justify-between items-center px-10 py-2 shadow-md">
      <Logo />
      <Nav />
    </nav>
  );
}

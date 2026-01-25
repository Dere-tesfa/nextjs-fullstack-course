import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div className="flex gap-4 p-4 bg-gray-300">
      <Link href="/">Home</Link>
      <Link href="/users">UserTable</Link>
      <Link href="/admin">Admin</Link>
    </div>
  );
};

export default Navbar;

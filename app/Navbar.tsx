"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";

const Navbar = () => {
  const { data: session, status } = useSession();
  if (status === "loading") {
    return null;
  }
  return (
    <div className="flex gap-4 p-4 bg-gray-300 space-x-3">
      <Link href="/">Home</Link>
      <Link href="/users">UserTable</Link>
      <Link href="/admin">Admin</Link>
      {status === "authenticated" && (
        <>
          <span className=" float-right font-bold">
            Welcome, {session?.user?.name}
          </span>
          <Link href="/api/auth/signout">Signout</Link>
        </>
      )}
      {status === "unauthenticated" && (
        <Link href="/api/auth/signin">Signin</Link>
      )}
    </div>
  );
};

export default Navbar;

import Link from "next/link";

const Navbar = () => {
  return (
    <div className="flex gap-4 p-4 bg-gray-300 space-x-3">
      <Link href="/">Home</Link>
      <Link href="/users">UserTable</Link>
      <Link href="/admin">Admin</Link>
      <Link href="/api/auth/signin">Signin</Link>
    </div>
  );
};

export default Navbar;

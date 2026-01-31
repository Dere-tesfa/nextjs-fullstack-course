import ProductCard from "./components/ProductCard";
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";

export default async function Home() {
  const session = await getServerSession(authOptions);
  console.log(session);
  return (
    <>
      <main>
        <h1>Hello {session!.user!.name}</h1>
        <ProductCard />
        <button className="btn btn-accent m-2">Click Me</button>
      </main>
    </>
  );
}

import Image from "next/image";
import ProductCard from "./components/ProductCard";

export default function Home() {
  return (
    <>
      <main>
        <h1>hello world</h1>
        <ProductCard />
        <button className="btn btn-neutral m-2">Click Me</button>
      </main>
    </>
  );
}

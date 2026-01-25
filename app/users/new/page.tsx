"use client";
import { useRouter } from "next/navigation";

const NewUsers = async () => {
  const route = useRouter();

  return (
    <div>
      <h1>new users</h1>
      <button
        onClick={() => route.push("/users")}
        className="btn btn-secondary"
      >
        create
      </button>
    </div>
  );
};

export default NewUsers;

import { Suspense } from "react";
import UserTable from "./UserTable";

interface PageProps {
  searchParams: {
    sortOrder?: string;
  };
}

const Page = ({ searchParams }: PageProps) => {
  return (
    <div className="">
      <UserTable sortOrder={searchParams.sortOrder} />;
    </div>
  );
};

export default Page;

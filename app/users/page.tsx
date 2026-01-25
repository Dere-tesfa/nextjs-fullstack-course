import UserTable from "./UserTable";

interface PageProps {
  searchParams: {
    sortOrder?: string;
  };
}

const Page = ({ searchParams }: PageProps) => {
  return <UserTable sortOrder={searchParams.sortOrder} />;
};

export default Page;

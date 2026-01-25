import Link from "next/link";
import { sort } from "fast-sort";
interface User {
  id: number;
  name: string;
  email: string;
}
interface Props {
  sortOrder?: string;
}
const UserTable = async ({ sortOrder }: Props) => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
  });
  const users: User[] = await res.json();
  console.log(users);

  const sortedUsers = sort(users).asc(
    sortOrder === "email" ? (user) => user.email : (user) => user.name,
  ); //sorting based on query param
  return (
    <div className="p-4 ml-1">
      <h1 className="font-bold">users</h1>
      <table className="table table-zebra table-compact">
        <thead>
          <tr>
            <th>
              <Link href="users/?sortOrder=name">Name</Link>
            </th>
            <th>
              <Link href="users/?sortOrder=email">Email</Link>
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedUsers.map(({ id, name, email }) => (
            <tr key={id}>
              <td>{name}</td>
              <td>{email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;

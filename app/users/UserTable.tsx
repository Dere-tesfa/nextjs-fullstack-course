import Link from "next/link";
import { sort } from "fast-sort";
interface User {
  id: number;
  title: string;
  body: string;
}
interface Props {
  sortOrder?: string;
}
const UserTable = async ({ sortOrder }: Props) => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store",
  });
  const users: User[] = await res.json();
  console.log(users);

  const sortedUsers = sort(users).asc(
    sortOrder === "title" ? (user) => user.title : (user) => user.body,
  ); //sorting based on query param
  return (
    <div className="p-4 ml-1">
      <h1 className="font-bold">users</h1>
      <table className="table table-zebra table-compact">
        <thead>
          <tr>
            <th>
              <Link href="users/?sortOrder=title">Title</Link>
            </th>
            <th>
              <Link href="users/?sortOrder=body">Body</Link>
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedUsers.map(({ id, title, body }) => (
            <tr key={id}>
              <td>{title}</td>
              <td>{body}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;

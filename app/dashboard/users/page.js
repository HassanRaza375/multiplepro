import Link from "next/link";
import React from "react";

async function getUsers() {
  const res = await fetch(`http://localhost:3000/api/users`, {});

  if (!res.ok) {
    throw new Error("Failed to fetch book data");
  }

  return res.json();
}
const Users = async () => {
  const users = await getUsers();
  return (
    <div>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link href={`/dashboard/users/${user.id}`}>{user.Name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;

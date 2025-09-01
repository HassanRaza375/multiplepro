import Link from "next/link";
import React from "react";
async function getUser(id) {
  const res = await fetch(`http://localhost:3000/api/users/${+id}`, {
    cache: "no-store", // Disable caching for fresh data
  });
  console.log(res);

  if (!res.ok) {
    throw new Error("Failed to fetch user data");
  }

  return res.json();
}
const dynamicUser = async ({ params }) => {
  const { id } = await params;
  const user = await getUser(id);
  return (
    <>
      <div className="mb-2">
        <p className="text-gray-500 leading-3.5 text-sm font-medium mb-4">
          {user.id}
        </p>
        <h1 className="text-gray-500 leading-4 text-lg font-bold mb-4">
          {user.Name}
        </h1>
        <p className="text-gray-500 leading-4 text-lg font-semibold mb-4">
          {user.details}
        </p>
      </div>
      <Link
        href={"/dashboard/users"}
        className="hover:bg-amber-300 border border-amber-500 p-2 rounded-2xl"
      >
        Go Back
      </Link>
    </>
  );
};

export default dynamicUser;

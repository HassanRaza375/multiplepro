import { users } from "@/app/api/db";

// GET all books
export async function GET() {
  return new Response(JSON.stringify(users), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// POST - Add new book
export async function POST(request) {
  const body = await request.json();
  const newUsers = {
    id: String(users.length + 1),
    title: body.title,
    author: body.author,
  };
  users.push(newUsers);

  return new Response(JSON.stringify(newUsers), {
    status: 201,
    headers: { "Content-Type": "application/json" },
  });
}

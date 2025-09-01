import { books } from "@/app/api/db";

// GET all books
export async function GET() {
  return new Response(JSON.stringify(books), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// POST - Add new book
export async function POST(request) {
  const body = await request.json();
  const newBook = {
    id: String(books.length + 1),
    title: body.title,
    author: body.author,
  };
  books.push(newBook);

  return new Response(JSON.stringify(newBook), {
    status: 201,
    headers: { "Content-Type": "application/json" },
  });
}

import { books } from "@/app/api/db";

// GET single book by ID
export async function GET(request, { params }) {
  const { id } = await params;

  const book = books.find((b) => b.id === +id);

  if (!book) {
    return new Response(JSON.stringify({ error: "Book not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(JSON.stringify(book), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// PUT - Update book by ID
export async function PUT(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  const bookIndex = books.findIndex((b) => b.id === +id);

  if (bookIndex === -1) {
    return new Response(JSON.stringify({ error: "Book not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  books[bookIndex] = { ...books[bookIndex], ...body };

  return new Response(JSON.stringify(books[bookIndex]), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// DELETE - Remove book by ID
export async function DELETE(request, { params }) {
  const { id } = await params;
  const bookIndex = books.findIndex((b) => b.id === +id);

  if (bookIndex === -1) {
    return new Response(JSON.stringify({ error: "Book not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  const deletedBook = books.splice(bookIndex, 1)[0];

  return new Response(
    JSON.stringify({ message: "Book deleted", deletedBook }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    }
  );
}

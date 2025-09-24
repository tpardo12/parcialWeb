"use client";
import DeleteUserButon from "./DeleUserButton";
import { useEffect, useState } from "react";

interface Props {
  books: Books[];
  onEdit?: (book: Books) => void;
}

function BooksList({ books: initial, onEdit }: Props) {
  const [books, setBooks] = useState<Books[]>(initial);

  useEffect(() => setBooks(initial), [initial]);

  const actionButtonBase =
    "inline-flex items-center justify-center rounded-lg px-3 py-1.5 text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950";
  const editButtonClass = `${actionButtonBase} border border-purple-500 text-purple-200 hover:bg-purple-500/10 focus:ring-purple-400`;
  const deleteButtonClass = `${actionButtonBase} border border-red-500 text-red-200 hover:bg-red-500/10 focus:ring-red-400`;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <ul
        role="list"
        className="mt-8 divide-y divide-white/10 rounded-2xl bg-gray-900/70 p-6 shadow-2xl backdrop-blur"
      >
        {books.map((book) => (
          <li
            key={book.id}
            className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-center gap-3">
              <img
                src={book.image}
                alt={book.name}
                className="h-12 w-12 flex-none rounded-full border border-white/10 object-cover"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">{book.name}</p>
                <p className="mt-1 truncate text-xs text-gray-400">
                  {book.publishingDate}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onEdit?.(book)}
                className={editButtonClass}
              >
                Detalle
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BooksList;

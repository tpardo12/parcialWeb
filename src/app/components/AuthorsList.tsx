"use client";
import DeleteUserButon from "./DeleUserButton";
import { useEffect, useState } from "react";

interface Props {
  authors: Authors[];
  onEdit?: (author: Authors) => void;
}

function AuthorsList({ authors: initial, onEdit }: Props) {
  const [authors, setAuthors] = useState<Authors[]>(initial);

  useEffect(() => setAuthors(initial), [initial]);

  const handleDeleted = (id: Authors["id"]) => {
    setAuthors((prev) => prev.filter((a) => a.id !== id));
  };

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
        {authors.map((author) => (
          <li
            key={author.id}
            className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-center gap-3">
              <img
                src={author.image}
                alt={author.name}
                className="h-12 w-12 flex-none rounded-full border border-white/10 object-cover"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">{author.name}</p>
                <p className="mt-1 truncate text-xs text-gray-400">
                  {author.birthDate}
                </p>
              </div>
            </div>
            <div className="flex gap-2 sm:flex-row">
              <DeleteUserButon
                books={author.books}
                prizes={author.prizes}
                id={author.id}
                onDeleted={() => handleDeleted(author.id)}
                className={deleteButtonClass}
              ></DeleteUserButon>
              <button
                type="button"
                onClick={() => onEdit?.(author)}
                className={editButtonClass}
              >
                Editar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AuthorsList;

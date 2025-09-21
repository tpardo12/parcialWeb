"use client";
import { useState } from "react";

interface props {
  id: string;
  books: Books[];
  prizes: Prices[];
  onDeleted?: () => void;
  className?: string;
}

function DeleteUserButon({ id, books, prizes, onDeleted, className }: props) {
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (loading) return;
    setLoading(true);
    try {
      await Promise.all(
        (books ?? []).map((b) =>
          fetch(`http://127.0.0.1:8080/api/authors/${id}/books/${b.id}`, {
            method: "DELETE",
          })
        )
      );

      await Promise.all(
        (prizes ?? []).map((p) =>
          fetch(`http://127.0.0.1:8080/api/prizes/${p.id}/author`, {
            method: "DELETE",
          })
        )
      );

      await fetch(`http://127.0.0.1:8080/api/authors/${id}`, {
        method: "DELETE",
      });
      onDeleted?.();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      className={
        className ??
        "inline-flex items-center justify-center rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 focus:ring-offset-gray-900 transition"
      }
      disabled={loading}
    >
      {loading ? "Eliminando..." : "Eliminar"}
    </button>
  );
}

export default DeleteUserButon;

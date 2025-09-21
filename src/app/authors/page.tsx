"use client";
import { useEffect, useState } from "react";
import { z } from "zod";
import AuthorsList from "../components/AuthorsList";
import FCreateUser from "../components/FCreateUser";
import { UserValidation } from "@/Validations/UserValidation";

type UserFormData = z.infer<typeof UserValidation>;

function AuthorsPage() {
  const [authors, setAuthors] = useState<Authors[]>([]);
  const [editingAuthor, setEditingAuthor] = useState<Authors | null>(null);

  const Formatear = (value: string) => {
    if (!value) return "";
    const dateOnly = value.split("T")[0] ?? value;
    return dateOnly;
  };

  useEffect(() => {
    fetch("http://127.0.0.1:8080/api/authors")
      .then((res) => res.json())
      .then((data: Authors[]) =>
        setAuthors(
          data.map((author) => ({
            ...author,
            birthDate: Formatear(author.birthDate),
          }))
        )
      )
      .catch((err) => console.log(err));
  }, []);

  const handleEdit = (author: Authors) => {
    setEditingAuthor(author);
  };

  const handleCancelEdit = () => {
    setEditingAuthor(null);
  };

  const handleUpdate = async (data: UserFormData) => {
    if (!editingAuthor) {
      return;
    }

    const payload = {
      name: data.name,
      birthDate: data.birthDate,
      image: data.image,
      description: data.description,
    };

    try {
      const res = await fetch(
        `http://127.0.0.1:8080/api/authors/${editingAuthor.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(`Error ${res.status}: ${msg}`);
      }

      const updated: Authors = await res.json();
      const normalizedUpdated: Authors = {
        ...updated,
        birthDate: Formatear(updated.birthDate),
      };

      setAuthors((prev) =>
        prev.map((author) =>
          author.id === normalizedUpdated.id ? normalizedUpdated : author
        )
      );
      setEditingAuthor(null);
    } catch (error) {
      console.error("no se pudo actualizar el autor", error);
      alert("no se pudo actualizar el auto");
    }
  };

  if (editingAuthor) {
    return (
      <FCreateUser
        mode="edit"
        initialValues={{
          name: editingAuthor.name,
          birthDate: Formatear(editingAuthor.birthDate),
          image: editingAuthor.image,
          description: editingAuthor.description,
        }}
        onSubmit={handleUpdate}
        onCancel={handleCancelEdit}
      />
    );
  }

  return <AuthorsList authors={authors} onEdit={handleEdit} />;
}

export default AuthorsPage;

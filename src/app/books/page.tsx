"use client";
import { useEffect, useState } from "react";
import { z } from "zod";
import AuthorsList from "../components/AuthorsList";
import FCreateUser from "../components/FCreateUser";
import { UserValidation } from "@/Validations/UserValidation";
import BooksList from "../components/Bookslist";

function Bookspage() {
  const [books, setBooks] = useState<Books[]>([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8080/api/books")
      .then((res) => res.json())
      .then((data: Books[]) =>
        setBooks(
          data.map((book) => ({
            ...book,
          }))
        )
      )
      .catch((err) => console.log(err));
  }, []);

  return <BooksList books={books} />;
}

export default Bookspage;

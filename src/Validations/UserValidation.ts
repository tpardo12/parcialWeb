"use client";
import { z } from "zod";

export const UserValidation = z.object({
  name: z.string().min(3, {
    message: "El nombre debe tener por lo menos 3 caracteres",
  }),
  birthDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "formato AAAA-MM-DD" })
    .refine((value) => value <= "2013-12-31", {
      message: "La fecha no puede ser posterior al 2013",
    }),
  description: z.string().min(30, {
    message: "La descripción debe tener por lo menos 30 caracteres",
  }),
  image: z.string().url({ message: "Sube una URL válida" }),
  bookname: z.string().min(3, {
    message: "el nombre debe tener por lo menos 3 caracteres",
  }),
  isbn: z.string().min(3, {
    message: "por lo menos tiene que tener longitud 3",
  }),
  bookimage: z.string().url({ message: "Sube una URL válida" }),

  publishingDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "formato AAAA-MM-DD" })
    .refine((value) => value <= "2013-12-31", {
      message: "La fecha no puede ser posterior al 2013",
    }),
  bookdescription: z.string(),
});

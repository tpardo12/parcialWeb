"use client";
import FCreateUser from "../components/FCreateUser";
import { z } from "zod";
import { UserValidation } from "@/Validations/UserValidation";

function CreateUser() {
  type UserFormData = z.infer<typeof UserValidation>;
  const onSubmit = async (data: UserFormData) => {
    const payload = {
      name: data.name,
      birthDate: data.birthDate,
      image: data.image,
      description: data.description,
    };
    try {
      const res = await fetch("http://127.0.0.1:8080/api/authors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(`Error ${res.status}: ${msg}`);
      }

      const created = await res.json();
      console.log("created", created);
      alert("creado");
    } catch (e) {
      console.error(e);
      alert("No se creo el usuario");
    }
  };
  return <FCreateUser onSubmit={onSubmit} />;
}

export default CreateUser;

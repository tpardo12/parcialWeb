"use client";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { UserValidation } from "@/Validations/UserValidation";

type UserFormData = z.infer<typeof UserValidation>;

type Props = {
  initialValues?: Partial<UserFormData>;
  onSubmit: (values: UserFormData) => Promise<void> | void;
  mode?: "create" | "edit";
  onCancel?: () => void;
};

function FCreateUser({
  initialValues,
  onSubmit,
  mode = "create",
  onCancel,
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: zodResolver(UserValidation),
    defaultValues: {
      name: "",
      birthDate: "",
      image: "",
      description: "",
    },
  });

  useEffect(() => {
    if (initialValues) {
      reset({
        name: initialValues.name ?? "",
        birthDate: initialValues.birthDate ?? "",
        image: initialValues.image ?? "",
        description: initialValues.description ?? "",
      });
    }
  }, [initialValues, reset]);

  const isEdit = mode === "edit";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-lg bg-gray-900 p-10 rounded-2xl shadow-2xl space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          {isEdit ? "Editar autor" : "Ingresar autor"}
        </h2>
        <div>
          <label
            className=" block text-sm font-medium text-gray-300 mb-2"
            htmlFor="name"
          >
            Nombre del autor
          </label>
          <input
            type="text"
            id="name"
            aria-invalid={Boolean(errors.name) || undefined}
            {...register("name")}
            className="w-full px-5 py-4 text-lg rounded-xl bg-gray-800 border border-gray-700 
               text-white placeholder-gray-400 
               focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />

          {errors.name && <p>{errors.name.message}</p>}
        </div>

        <div>
          <label
            className="  block text-sm font-medium text-gray-300 mb-2"
            htmlFor="birthDate"
          >
            Fecha de nacimiento (AAAA-MM-DD)
          </label>
          <input
            type="text"
            id="birthDate"
            placeholder="AAAA-MM-DD"
            inputMode="numeric"
            aria-invalid={Boolean(errors.birthDate) || undefined}
            {...register("birthDate")}
            className="w-full px-5 py-4 text-lg rounded-xl bg-gray-800 border border-gray-700 
               text-white placeholder-gray-400 
               focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
          {errors.birthDate && <p>{errors.birthDate.message}</p>}
        </div>

        <div>
          <label
            className="  block text-sm font-medium text-gray-300 mb-2"
            htmlFor="description"
          >
            Descripción del autor
          </label>
          <textarea
            id="description"
            aria-invalid={Boolean(errors.description) || undefined}
            {...register("description")}
            className="w-full px-5 py-4 text-lg rounded-xl bg-gray-800 border border-gray-700 
               text-white placeholder-gray-400 
               focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
          {errors.description && <p>{errors.description.message}</p>}
        </div>

        <div>
          <label
            className=" block text-sm font-medium text-gray-300 mb-2"
            htmlFor="image"
          >
            Imagen del autor
          </label>
          <input
            type="url"
            id="image"
            aria-invalid={Boolean(errors.image) || undefined}
            {...register("image")}
            className="w-full px-5 py-4 text-lg rounded-xl bg-gray-800 border border-gray-700 
               text-white placeholder-gray-400 
               focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
          {errors.image && <p>{errors.image.message}</p>}
        </div>
        <div className="flex gap-4">
          {isEdit && (
            <button
              type="button"
              onClick={onCancel}
              className="w-full py-4 text-lg font-semibold rounded-xl bg-gray-700 hover:bg-gray-600 text-white transition duration-300 shadow-lg"
            >
              Cancelar
            </button>
          )}
          <button
            type="submit"
            className="w-full py-4 text-lg font-semibold rounded-xl 
               bg-purple-600 hover:bg-purple-700 text-white 
               transition duration-300 shadow-lg"
          >
            {isEdit ? "Guardar cambios" : "Enviar"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default FCreateUser;

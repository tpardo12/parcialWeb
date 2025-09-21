import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 flex items-center justify-center">
      <div className="text-center space-y-10">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Parcial 1
        </h1>

        <div className="flex items-center justify-center gap-4 md:gap-6">
          <Link
            href="/authors"
            className="px-6 md:px-8 py-3 md:py-4 rounded-xl bg-purple-600 hover:bg-purple-500 
                       font-semibold shadow-lg transition focus:outline-none 
                       focus:ring-2 focus:ring-purple-400 ring-offset-2 ring-offset-gray-950"
          >
            Ver autores
          </Link>

          <Link
            href="/crear"
            className="px-6 md:px-8 py-3 md:py-4 rounded-xl bg-gray-800 hover:bg-gray-700 
                       border border-gray-700 font-semibold shadow 
                       transition focus:outline-none focus:ring-2 
                       focus:ring-gray-500 ring-offset-2 ring-offset-gray-950"
          >
            Crear autor
          </Link>
        </div>
      </div>
    </main>
  );
}

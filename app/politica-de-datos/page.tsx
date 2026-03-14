import Link from "next/link";

export const metadata = {
  title: "Política de Tratamiento de Datos Personales | ForjaConsulting",
  description: "Política de tratamiento de datos personales según Ley 1581 de 2012.",
};

export default function PoliticaDeDatosPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-heading text-2xl font-bold text-[#27325A]">
          Política de Tratamiento de Datos Personales
        </h1>
        <p className="mt-4 text-gray-600">
          Este contenido se publicará con el texto legal completo. Por ahora puedes
          volver al formulario de evaluación.
        </p>
        <Link
          href="/evaluacion"
          className="mt-6 inline-block text-[#27325A] font-medium underline hover:no-underline"
        >
          ← Volver a la evaluación
        </Link>
      </div>
    </main>
  );
}

export default function ContactPage() {
  async function sendMessage(formData: FormData) {
    "use server";

    const name = formData.get("name");
    console.log("Mensaje recibido de:", name);
  }

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-3xl font-bold">Contacto</h1>

      <form action={sendMessage} className="mt-6 flex flex-col gap-4 max-w-sm">
        <input
          type="text"
          name="name"
          placeholder="Tu nombre"
          className="border p-2"
        />

        <button
          type="submit"
          className="self-start rounded bg-blue-600 px-4 py-2 text-white"
        >
          Enviar
        </button>
      </form>
    </main>
  );
}

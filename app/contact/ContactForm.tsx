"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";


type ContactFormStatus = "idle" | "sent";

type ContactFormProps = {
  action: (formData: FormData) => Promise<void>;
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="self-start rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
    >
      {pending ? "Enviando..." : "Enviar"}
    </button>
  );
}



export default function ContactForm({ action }: ContactFormProps) {
  const [status, setStatus] = useState<ContactFormStatus>("idle");

  async function handleSubmit(formData: FormData) {
    
    await action(formData);
    setStatus("sent");
  }

  return (
    <form action={handleSubmit} className="mt-6 flex max-w-sm flex-col gap-4">
      <input
        type="text"
        name="name"
        placeholder="Tu nombre"
        className="border p-2"
        required
        onChange={()=>setStatus("idle")}
      />

     <SubmitButton />

       
      {status === "sent" && (
        <p className="text-green-600">Mensaje enviado correctamente ✔️</p>
      )}
    </form>
  );
}

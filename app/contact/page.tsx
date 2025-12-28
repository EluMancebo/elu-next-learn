
import ContactForm from "./ContactForm";

export default function ContactPage() {
  async function sendMessage(formData: FormData) {
    "use server";


    const name = formData.get("name");
    console.log("Mensaje recibido de:", name);
  }

  return (
    <>
    
      <h1 className="text-3xl font-bold tracking-tight">Contacto</h1>
      <p className="mt-3 text-slate-600">
        Formulario con Server Actions + estado pending en cliente.
      </p>
      <ContactForm action={sendMessage} />
  
    </>
  );
}

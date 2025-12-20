
import ContactForm from "./ContactForm";

export default function ContactPage() {
  async function sendMessage(formData: FormData) {
    "use server";


    const name = formData.get("name");
    console.log("Mensaje recibido de:", name);
  }

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-3xl font-bold">Contacto</h1>

      <ContactForm action={sendMessage} />
  
      
    </main>
  );
}

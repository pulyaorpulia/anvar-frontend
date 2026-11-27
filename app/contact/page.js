// app/contact/page.js
import ContactForm from "../../components/ContactForm";

export const metadata = { title: "Aloqa — Anvar" };

export default function ContactPage() {
  return (
    <main className="cf-page">
      <p className="sec-label">Aloqa</p>
      <h1 className="projects__title">Gaplashamiz</h1>
      <ContactForm />
    </main>
  );
}
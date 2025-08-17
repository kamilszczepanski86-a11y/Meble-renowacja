import { motion } from "framer-motion";
import { Hammer, Sofa, Phone } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Meble Art – Renowacja i Meble na Wymiar</h1>
        <nav className="space-x-4">
          <a href="#oferta" className="hover:text-blue-600">Oferta</a>
          <a href="#realizacje" className="hover:text-blue-600">Realizacje</a>
          <a href="#kontakt" className="hover:text-blue-600">Kontakt</a>
        </nav>
      </header>

      <section className="text-center py-20 bg-gradient-to-r from-gray-100 to-gray-200">
        <motion.h2 className="text-4xl font-bold mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          Odnawiamy i tworzymy meble z charakterem
        </motion.h2>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Specjalizujemy się w renowacji klasycznych mebli oraz tworzeniu unikatowych projektów na wymiar.
        </p>
        <a href="#kontakt" className="bg-blue-600 text-white px-6 py-3 rounded-2xl shadow hover:bg-blue-700 transition">Umów się na wycenę</a>
      </section>

      <section id="oferta" className="py-16 px-6 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div className="rounded-2xl shadow-lg bg-white p-6 text-center">
          <Hammer className="w-12 h-12 mx-auto text-blue-600 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Renowacja mebli</h3>
          <p>Przywracamy dawny blask meblom antycznym i klasycznym.</p>
        </div>
        <div className="rounded-2xl shadow-lg bg-white p-6 text-center">
          <Sofa className="w-12 h-12 mx-auto text-blue-600 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Meble na wymiar</h3>
          <p>Tworzymy meble dostosowane do Twoich potrzeb i przestrzeni.</p>
        </div>
        <div className="rounded-2xl shadow-lg bg-white p-6 text-center">
          <Phone className="w-12 h-12 mx-auto text-blue-600 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Doradztwo</h3>
          <p>Pomożemy w wyborze najlepszego rozwiązania i materiałów.</p>
        </div>
      </section>

      <section id="realizacje" className="py-16 bg-gray-100 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Nasze realizacje</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="rounded-2xl shadow overflow-hidden bg-white h-64"></div>
          <div className="rounded-2xl shadow overflow-hidden bg-white h-64"></div>
          <div className="rounded-2xl shadow overflow-hidden bg-white h-64"></div>
        </div>
      </section>

      <section id="kontakt" className="py-16 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Skontaktuj się z nami</h2>
        <form className="grid gap-4">
          <input type="text" placeholder="Imię i nazwisko" className="p-3 border rounded-xl" />
          <input type="email" placeholder="Adres e-mail" className="p-3 border rounded-xl" />
          <textarea placeholder="Wiadomość" rows="4" className="p-3 border rounded-xl"></textarea>
          <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-2xl shadow hover:bg-blue-700 transition w-fit mx-auto">Wyślij</button>
        </form>
      </section>

      <footer className="bg-white shadow p-6 text-center mt-10">
        <p>© {new Date().getFullYear()} Meble Art. Wszystkie prawa zastrzeżone.</p>
      </footer>
    </div>
  );
}
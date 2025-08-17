"use client";
import Link from "next/link";

export default function Kontakt() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-pink-200 via-blue-200 to-green-200 flex flex-col items-center justify-center p-8">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-5xl w-full text-black">
        <h1 className="text-4xl font-bold mb-8 text-center">Kontakt</h1>

        {/* GRID: mapa vlavo, údaje vpravo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Mapa vľavo */}
          <div className="w-full h-64 md:h-80">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2666.295815469358!2d18.5592931!3d49.2232142!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471461dcbdac3a57%3A0x2e0cfa5b251207ff!2sStanislava%20Biro%C5%A1a%20373%2F4%2C%20014%2001%20Byt%C4%8Da!5e0!3m2!1ssk!2ssk!4v1692200000000!5m2!1ssk!2ssk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Údaje vpravo */}
          <div className="space-y-4 text-lg">
            <p>
              <strong>Adresa:</strong> Stanislava Biroša 373/4, 014 01 Bytča
            </p>
            <p>
              <strong>Telefón:</strong> +421 910 510 562
            </p>
            <p>
              <strong>Email:</strong> ada.bednarova@centrum.sk
            </p>
          </div>
        </div>

        {/* Tlačidlo späť */}
        <div className="mt-10 text-center">
          <Link
            href="/"
            className="bg-pink-500 text-white px-6 py-3 rounded-lg shadow-md hover:scale-105 transition"
          >
            Späť
          </Link>
        </div>
      </div>
    </main>
  );
}

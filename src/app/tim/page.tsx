"use client";

import Link from "next/link";

export default function Tim() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-between bg-gradient-to-r from-pink-200 via-purple-200 to-green-200 text-gray-800">
      {/* Logo hore vľavo */}
      <div className="absolute top-4 left-4">
        <Link href="/">
          <img
            src="/dk.png"
            alt="Dúhové Kráľovstvo logo"
            className="w-16 h-16 cursor-pointer"
          />
        </Link>
      </div>

      {/* Obsah */}
      <section className="flex flex-col items-center justify-center flex-1 text-center px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold text-pink-600 mb-6 drop-shadow-lg">
          Náš tím
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-2xl mb-10">
          Sme hrdí na náš tím starostlivých a skúsených pedagógov, ktorí
          vytvárajú bezpečné, hravé a podnetné prostredie pre vaše deti.
        </p>

        {/* Karty tímu */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mb-12">
          {/* Člen tímu 1 */}
          <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
            <img
              src="/riaditelka.jpg" // pridaj do /public
              alt="Člen tímu"
              className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
            />
            <h3 className="text-xl font-bold text-pink-600">
              Mgr. Andrea Bednárová
            </h3>
            <p className="text-gray-600">Riaditeľka</p>
          </div>

          {/* Člen tímu 2 */}
          <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
            <img
              src="/teacher2.jpg"
              alt="Člen tímu"
              className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
            />
            <h3 className="text-xl font-bold text-pink-600">Michaela Švancárová</h3>
            <p className="text-gray-600">Učiteľka</p>
          </div>
        </div>

        {/* Tlačidlo späť */}
        <Link
          href="/"
          className="px-6 py-3 rounded-xl bg-pink-500 text-white font-semibold shadow-lg hover:bg-pink-600 transition"
        >
          ← Späť
        </Link>
      </section>

      {/* Footer */}
      <footer className="w-full bg-pink-600 text-white text-center py-3 text-sm">
        © 2025 | Dúhové Kráľovstvo | Všetky práva vyhradené
      </footer>
    </main>
  );
}

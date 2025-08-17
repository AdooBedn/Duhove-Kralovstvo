"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Application {
  meno: string;
  vek: string;
  kontakt: string;
  otec: string;
  matka: string;
}

export default function LogPage() {
  const [apps, setApps] = useState<Application[]>([]);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const logged = localStorage.getItem("loggedIn");
    if (logged === "true") {
      setLoggedIn(true);
    }
    const stored = JSON.parse(localStorage.getItem("applications") || "[]");
    setApps(stored);
  }, []);

  const handleDelete = (index: number) => {
    const updated = apps.filter((_, i) => i !== index);
    setApps(updated);
    localStorage.setItem("applications", JSON.stringify(updated));
  };

  if (!loggedIn) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <p className="text-xl text-red-600 mb-4">Nemáš prístup k tejto stránke.</p>
          <Link
            href="/"
            className="px-4 py-2 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-700 transition"
          >
            Späť na domovskú stránku
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-pink-600">Prihlášky</h1>
        <Link
          href="/"
          className="px-4 py-2 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-700 transition"
        >
          Späť na domovskú stránku
        </Link>
      </div>

      {apps.length === 0 ? (
        <p className="text-gray-600">Zatiaľ neprišli žiadne prihlášky.</p>
      ) : (
        <div className="grid gap-4">
          {apps.map((a, i) => (
            <div
              key={i}
              className="relative p-4 bg-white shadow rounded-lg text-black w-80"
            >
              <button
                onClick={() => handleDelete(i)}
                className="absolute top-2 right-2 text-red-600 hover:text-red-800 font-bold"
              >
                ✕
              </button>

              <p><b>Meno:</b> {a.meno}</p>
              <p><b>Vek:</b> {a.vek}</p>
              <p><b>Kontakt:</b> {a.kontakt}</p>
              <p><b>Otec:</b> {a.otec}</p>
              <p><b>Matka:</b> {a.matka}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

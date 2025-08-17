"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

interface Application {
  meno: string;
  vek: string;
  kontakt: string;
  otec: string;
  matka: string;
}

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [welcomeMessage, setWelcomeMessage] = useState(false);
  const [thankYou, setThankYou] = useState(false);

  useEffect(() => {
    const logged = localStorage.getItem("loggedIn");
    if (logged === "true") {
      setLoggedIn(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const username = data.get("username");
    const password = data.get("password");

    if (username === "Admin" && password === "2012") {
      setLoggedIn(true);
      localStorage.setItem("loggedIn", "true");
      setShowLogin(false);
      setWelcomeMessage(true);
      setTimeout(() => setWelcomeMessage(false), 3000);
    }
  };

  const handleLogout = () => {
    setLoggedIn(false);
    localStorage.setItem("loggedIn", "false");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const newApp: Application = {
      meno: (data.get("meno") as string) || "",
      vek: (data.get("vek") as string) || "",
      kontakt: (data.get("kontakt") as string) || "",
      otec: (data.get("otec") as string) || "",
      matka: (data.get("matka") as string) || "",
    };

    const stored = JSON.parse(localStorage.getItem("applications") || "[]");
    stored.push(newApp);
    localStorage.setItem("applications", JSON.stringify(stored));

    setShowForm(false);
    setThankYou(true);
    setTimeout(() => setThankYou(false), 3000);
  };

  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen text-gray-800 overflow-x-hidden overflow-y-auto bg-gradient-to-r from-pink-200 via-purple-200 to-green-200">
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

      {/* Hamburger menu */}
      <div className="absolute top-6 right-6 z-50">
        <button
          className="flex flex-col justify-between w-8 h-6 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block h-1 w-full bg-pink-600 rounded transition-transform duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          ></span>
          <span
            className={`block h-1 w-full bg-pink-600 rounded transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          ></span>
          <span
            className={`block h-1 w-full bg-pink-600 rounded transition-transform duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></span>
        </button>

        {menuOpen && (
          <nav className="absolute right-0 mt-3 bg-white/90 rounded-xl shadow-lg p-4 w-40">
            <ul className="flex flex-col space-y-2 text-center">
              <li>
                <Link
                  href="/"
                  className="text-pink-600 font-medium hover:bg-pink-200 hover:text-pink-700 rounded-lg px-3 py-2 transition"
                  onClick={() => setMenuOpen(false)}
                >
                  Domov
                </Link>
              </li>
              <li>
                <Link
                  href="/tim"
                  className="text-pink-600 font-medium hover:bg-pink-200 hover:text-pink-700 rounded-lg px-3 py-2 transition"
                  onClick={() => setMenuOpen(false)}
                >
                  Náš Tím
                </Link>
              </li>
              <li>
                <Link
                  href="/fotoalbum"
                  className="text-pink-600 font-medium hover:bg-pink-200 hover:text-pink-700 rounded-lg px-3 py-2 transition"
                  onClick={() => setMenuOpen(false)}
                >
                  Fotoalbum
                </Link>
              </li>
              <li>
                <Link
                  href="/kontakt"
                  className="text-pink-600 font-medium hover:bg-pink-200 hover:text-pink-700 rounded-lg px-3 py-2 transition"
                  onClick={() => setMenuOpen(false)}
                >
                  Kontakt
                </Link>
              </li>
              {loggedIn && (
                <>
                  <li>
                    <Link
                      href="/log"
                      className="text-pink-600 font-medium hover:bg-pink-200 hover:text-pink-700 rounded-lg px-3 py-2 transition"
                      onClick={() => setMenuOpen(false)}
                    >
                      Log
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        handleLogout();
                        setMenuOpen(false);
                      }}
                      className="w-full text-left text-pink-600 font-medium hover:bg-pink-200 hover:text-pink-700 rounded-lg px-3 py-2 transition"
                    >
                      Log out
                    </button>
                  </li>
                </>
              )}
            </ul>
          </nav>
        )}
      </div>

      {/* Obsah */}
      <section className="flex flex-col items-center text-center px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold text-pink-600 mb-4 drop-shadow-lg">
          Dúhové Kráľovstvo
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-8">
          Bezpečné miesto, kde vaše detičky objavujú svet hravou formou.
        </p>
        <button
          onClick={() => setShowForm(true)}
          className="px-6 py-3 rounded-xl bg-pink-500 text-white font-semibold shadow-lg hover:bg-pink-700 hover:scale-110 transition-transform duration-300"
        >
          Prihlásiť dieťa
        </button>
      </section>

      {/* Formulár prihlásenia */}
      {showForm && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-96 max-w-full text-left">
            <h2 className="text-2xl font-bold text-pink-600 mb-4">
              Prihlásenie dieťaťa
            </h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Meno dieťaťa
                </label>
                <input
                  type="text"
                  name="meno"
                  required
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Vek dieťaťa
                </label>
                <input
                  type="number"
                  name="vek"
                  required
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Meno otca
                </label>
                <input
                  type="text"
                  name="otec"
                  required
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Meno matky
                </label>
                <input
                  type="text"
                  name="matka"
                  required
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Telefónne číslo alebo e-mail
                </label>
                <input
                  type="text"
                  name="kontakt"
                  required
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div className="flex justify-between pt-4">
                <button
                  type="submit"
                  className="px-4 py-2 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-700 hover:scale-105 transition-transform duration-300"
                >
                  Odoslať
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 hover:scale-105 transition-transform duration-300"
                >
                  Zrušiť
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Login tlačidlo */}
      {!loggedIn && (
        <button
          onClick={() => setShowLogin(true)}
          className="absolute bottom-4 right-4 bg-pink-500 text-white rounded-full p-3 shadow-lg hover:bg-pink-700"
        >
          🔒
        </button>
      )}

      {/* Login modal */}
      {showLogin && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-xl p-6 w-80">
            <h2 className="text-xl font-bold text-pink-600 mb-4">Admin Login</h2>
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="text"
                name="username"
                placeholder="Meno"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
              <input
                type="password"
                name="password"
                placeholder="Heslo"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
              <div className="flex justify-between">
                <button
                  type="submit"
                  className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-700"
                >
                  Prihlásiť
                </button>
                <button
                  type="button"
                  onClick={() => setShowLogin(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400"
                >
                  Zrušiť
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Welcome správa */}
      {welcomeMessage && (
        <div className="absolute top-10 bg-pink-600 text-white px-6 py-3 rounded-lg shadow-lg text-lg font-bold">
          Vitaj Admin
        </div>
      )}

      {/* Ďakovná správa */}
      {thankYou && (
        <div className="absolute top-1/2 transform -translate-y-1/2 bg-pink-600 text-white px-6 py-3 rounded-lg shadow-lg text-lg font-bold">
          Ďakujeme za prihlásenie!
        </div>
      )}

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 w-full bg-pink-600 text-white text-center py-3 text-sm">
        © 2025 | Dúhové Kráľovstvo | Všetky práva vyhradené
      </footer>
    </main>
  );
}

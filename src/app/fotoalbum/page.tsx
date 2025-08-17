"use client";

import { useState } from "react";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight } from "lucide-react"; // ikony

export default function Fotoalbum() {
  // albumy – môžeš si ich rozšíriť
  const albums = [
    {
      title: "Karneval",
      photos: [
        "/album/karneval1.jpg",
        "/album/karneval2.jpg",
        "/album/karneval3.jpg",
        "/album/karneval4.jpg",
      ],
    },
    {
      title: "Vianoce",
      photos: [
        "/album/vianoce1.jpg",
        "/album/vianoce2.jpg",
        "/album/vianoce3.jpg",
      ],
    },
  ];

  const [activeAlbum, setActiveAlbum] = useState<null | number>(null); // index albumu
  const [activeIndex, setActiveIndex] = useState(0); // index fotky v albume

  const closeLightbox = () => {
    setActiveAlbum(null);
    setActiveIndex(0);
  };

  const nextPhoto = () => {
    if (activeAlbum !== null) {
      setActiveIndex(
        (prev) => (prev + 1) % albums[activeAlbum].photos.length
      );
    }
  };

  const prevPhoto = () => {
    if (activeAlbum !== null) {
      setActiveIndex(
        (prev) =>
          (prev - 1 + albums[activeAlbum].photos.length) %
          albums[activeAlbum].photos.length
      );
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-r from-purple-100 via-pink-100 to-green-100 p-6">
      {/* Späť button */}
      <div className="mb-6">
        <Link
          href="/"
          className="px-4 py-2 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-600 hover:scale-105 transition-transform duration-300"
        >
          ← Späť
        </Link>
      </div>

      {/* Nadpis */}
      <h1 className="text-4xl font-bold text-pink-600 text-center mb-8 drop-shadow-lg">
        Fotoalbum
      </h1>

      {/* Zoznam albumov */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {albums.map((album, index) => (
          <div
            key={index}
            onClick={() => setActiveAlbum(index)}
            className="cursor-pointer bg-white/80 p-6 rounded-2xl shadow-lg text-center hover:scale-105 transition-transform duration-300"
          >
            <h2 className="text-2xl font-semibold text-pink-600 mb-3">
              {album.title}
            </h2>
            <img
              src={album.photos[0]}
              alt={album.title}
              className="w-full h-48 object-cover rounded-xl shadow"
            />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {activeAlbum !== null && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          {/* Zatvárací krížik */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-pink-400 transition"
          >
            <X size={36} />
          </button>

          {/* Ľavá šípka */}
          <button
            onClick={prevPhoto}
            className="absolute left-6 text-white hover:text-pink-400 transition"
          >
            <ChevronLeft size={48} />
          </button>

          {/* Obrázok */}
          <img
            src={albums[activeAlbum].photos[activeIndex]}
            alt="Foto"
            className="max-h-[80vh] max-w-[90vw] rounded-xl shadow-2xl"
          />

          {/* Pravá šípka */}
          <button
            onClick={nextPhoto}
            className="absolute right-6 text-white hover:text-pink-400 transition"
          >
            <ChevronRight size={48} />
          </button>
        </div>
      )}
    </main>
  );
}

// components/FilterGame.jsx
"use client";

import { useState } from "react";
import Link from "next/link";

const daftarKategori = [
  "Semua",
  "Sandbox",
  "MOBA",
  "First-Person Shooter",
  "Action RPG",
  "Battle Royale",
];

export default function FilterGame({ daftarGame }) {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");

  const gameTampil =
    kategoriAktif === "Semua"
      ? daftarGame
      : daftarGame.filter((game) => game.category === kategoriAktif);

  return (
    <div>
      <div className="mt-6 flex flex-wrap gap-2">
        {daftarKategori.map((kategori) => (
          <button
            key={kategori}
            type="button"
            onClick={() => setKategoriAktif(kategori)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
              kategoriAktif === kategori
                ? "bg-slate-900 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            {kategori}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gameTampil.map((game) => (
          <div
            key={game.id}
            className="border border-slate-300 rounded-lg bg-white p-4 hover:shadow-md transition"
          >
            <div>
              <span className="text-2xl">{game.icon}</span>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                {game.name}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {game.developer} ({game.releaseYear})
              </p>
              <p className="mt-2 text-sm text-slate-600">{game.description}</p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-medium text-slate-500">
                {game.category}
              </span>
              <Link
                href={`/game/${game.id}`}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Lihat Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

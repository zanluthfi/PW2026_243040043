"use client";

import { useState } from "react";
import Link from "next/link";

const daftarKategori = [
  "Semua",
  "Pemrograman",
  "Web",
  "UI/UX",
  "Sistem",
  "Umum",
];

export default function FilterBuku({ daftarBuku }) {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");

  const bukuTampil =
    kategoriAktif === "Semua"
      ? daftarBuku
      : daftarBuku.filter((buku) => buku.kategori === kategoriAktif);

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
                : "border border-slate-300 text-slate-700 hover:bg-slate-100"
            }`}
          >
            {kategori}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bukuTampil.map((buku) => (
          <div
            key={buku.id}
            className="border border-slate-300 rounded-lg p-4 hover:shadow-md transition"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-2xl">{buku.ikon}</span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    buku.status === "Tersedia"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {buku.status}
                </span>
              </div>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                {buku.judul}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {buku.penulis} ({buku.tahun})
              </p>
              <p className="mt-2 text-sm text-slate-600">{buku.ringkasan}</p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-medium text-slate-500">
                {buku.kategori}
              </span>
              <Link
                href={`/buku/${buku.id}`}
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

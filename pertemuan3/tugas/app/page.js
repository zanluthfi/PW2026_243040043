// app/page.js
import Link from "next/link";
import { daftarGame } from "@/data/game";
export default function HomePage() {
  const gamePilihan = daftarGame.slice(0, 3);
  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-slate-900 p-8 text-white shadow-sm">
        <span className="inline-block rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200">
          Katalog Game
        </span>
        <h1 className="mt-4 text-3xl font-bold leading-tight">
          Selamat Datang di Gamepedia
        </h1>
        <p className="mt-3 max-w-xl text-slate-300">
          Cari koleksi game sandbox, MOBA, FPS, dan RPG.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/game"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            Lihat Katalog game
          </Link>
        </div>
      </section>
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Game Rekomendasi</h2>
          <Link
            href="/game"
            className="text-sm font-medium text-slate-700 hover:underline"
          >
            Semua Koleksi &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {gamePilihan.map((game) => (
            <Link
              key={game.id}
              href={`/game/${game.id}`}
              className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-400 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-2xl">
                {game.icon}
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                {game.name}
              </h3>
              <p className="mt-1 text-xs text-slate-500">{game.developer}</p>
              <span className="mt-3 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                {game.category}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

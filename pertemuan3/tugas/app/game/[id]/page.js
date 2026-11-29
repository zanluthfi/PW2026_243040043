// app/game/[id]/page.js
import Link from "next/link";
import { notFound } from "next/navigation";
import { daftarGame } from "@/data/game";
import TombolBeli from "@/components/TombolBeli";

export const instant = false;

export function generateStaticParams() {
  return daftarGame.map((game) => ({ id: game.id }));
}

export default async function DetailGamePage({ params }) {
  const { id } = await params;
  const game = daftarGame.find((item) => item.id === id);
  if (!game) {
    notFound();
  }
  return (
    <div className="space-y-6">
      <Link
        href="/game"
        className="inline-block text-sm font-medium text-slate-700 hover:underline"
      >
        &larr; Kembali ke Katalog Game
      </Link>
      <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-slate-100 text-4xl">
            {game.icon}
          </div>
          <div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
              {game.category}
            </span>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              {game.name}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {game.developer} &middot; Rilis {game.releaseYear}
            </p>
          </div>
        </div>
        <p className="mt-6 leading-relaxed text-slate-700">
          {game.description}
        </p>
        <div className="mt-6 border-t border-slate-100 pt-6">
          <TombolBeli namaGame={game.name} />
        </div>
      </article>
    </div>
  );
}

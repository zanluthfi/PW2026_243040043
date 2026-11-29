// app/game/page.js
import { daftarGame } from "@/data/game";
import FilterGame from "@/components/FilterGame";

export default function KatalogGamePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Katalog Game</h1>
      <p className="mt-1 text-sm text-slate-600">
        Pilih salah satu Game di bawah untuk melihat info lebih lanjut.
      </p>
      <FilterGame daftarGame={daftarGame} />
    </div>
  );
}
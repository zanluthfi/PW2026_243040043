import { useState, useEffect } from "react";
import "./App.css";
import FormTransaksi from "./components/FormTransaksi";
import DaftarTransaksi from "./components/DaftarTransaksi";
import Ringkasan from "./components/Ringkasan";

function App() {
  const [transaksi, setTransaksi] = useState(
    () => JSON.parse(localStorage.getItem("catatan-keuangan")) || [],
  );

  useEffect(() => {
    localStorage.setItem("catatan-keuangan", JSON.stringify(transaksi));
  }, [transaksi]);

  const tambah = (baru) => setTransaksi([...transaksi, baru]);
  const hapus = (id) => setTransaksi(transaksi.filter((t) => t.id !== id));

  return (
    <div className="wadah">
      <h1>Catatan Keuangan Pribadi</h1>
      <Ringkasan transaksi={transaksi} />
      <div className="kartu">
        <FormTransaksi onTambah={tambah} />
      </div>
      <div className="kartu">
        <DaftarTransaksi transaksi={transaksi} onHapus={hapus} />
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";
import "./App.css";
import FormTransaksi from "./components/FormTransaksi";

function App() {
  const [transaksi, setTransaksi] = useState([]);
  const tambah = (baru) => setTransaksi([...transaksi, baru]);

  return (
    <div className="wadah">
      <h1>Catatan Keuangan Pribadi</h1>
      <div className="kartu">
        <FormTransaksi onTambah={tambah} />
      </div>
      <p>Jumlah transaksi: {transaksi.length}</p>
    </div>
  );
}

export default App;

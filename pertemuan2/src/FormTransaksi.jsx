// src/FormTransaksi.jsx
import { useState } from "react";
function FormTransaksi({ onTambah }) {
  // State lokal
  const [keterangan, setKeterangan] = useState("");
  const [nominal, setNominal] = useState("");
  const [jenis, setJenis] = useState("pemasukan");
  // Validasi
  const tidakValid = keterangan.trim() === "" || Number(nominal) <= 0;
  const tanganiKirim = (event) => {
    event.preventDefault();
    if (tidakValid) return;
    // text to angka
    onTambah(keterangan.trim(), Number(nominal), jenis);
    setKeterangan("");
    setNominal("");
  };
  return (
    <form onSubmit={tanganiKirim}>
      <div className="baris form-keuangan">
        <input
          className="input"
          type="text"
          placeholder="Keterangan"
          value={keterangan}
          onChange={(event) => setKeterangan(event.target.value)}
        />
        <input
          className="input"
          type="number"
          placeholder="Nominal"
          value={nominal}
          onChange={(event) => setNominal(event.target.value)}
        />
        <select
          className="input"
          value={jenis}
          onChange={(event) => setJenis(event.target.value)}
        >
          <option value="pemasukan">Pemasukan</option>
          <option value="pengeluaran">Pengeluaran</option>
        </select>
        <button className="tombol" type="submit" disabled={tidakValid}>
          Tambah
        </button>
      </div>
    </form>
  );
}
export default FormTransaksi;

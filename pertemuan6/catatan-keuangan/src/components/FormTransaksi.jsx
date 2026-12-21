import { useState } from "react";

function FormTransaksi({ onTambah }) {
  const [keterangan, setKeterangan] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [jenis, setJenis] = useState("Masuk");
  const tidakValid = keterangan.trim() === "" || Number(jumlah) <= 0;

  const kirim = (e) => {
    e.preventDefault();
    if (tidakValid) return;
    onTambah({
      id: Date.now(),
      keterangan: keterangan.trim(),
      jumlah: Number(jumlah),
      jenis,
    });
    setKeterangan("");
    setJumlah("");
  };

  return (
    <form className="baris" onSubmit={kirim}>
      <input
        className="input"
        placeholder="Keterangan"
        value={keterangan}
        onChange={(e) => setKeterangan(e.target.value)}
      />
      <input
        className="input"
        type="number"
        placeholder="Jumlah (Rp)"
        value={jumlah}
        onChange={(e) => setJumlah(e.target.value)}
      />
      <select
        className="input"
        value={jenis}
        onChange={(e) => setJenis(e.target.value)}
      >
        <option value="Masuk">Masuk</option>
        <option value="Keluar">Keluar</option>
      </select>
      <button className="tombol" disabled={tidakValid}>
        Tambah
      </button>
    </form>
  );
}

export default FormTransaksi;

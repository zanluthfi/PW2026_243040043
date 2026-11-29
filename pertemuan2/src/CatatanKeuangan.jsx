// src/CatatanKeuangan.jsx
import { useState, useEffect } from "react";
import Kartu from "./Kartu";
import FormTransaksi from "./FormTransaksi";
import ItemTransaksi from "./ItemTransaksi";
function CatatanKeuangan() {
  const [daftarTransaksi, setDaftarTransaksi] = useState(() => {
    const dataTersimpan = localStorage.getItem("catatan-keuangan");
    if (dataTersimpan) {
      return JSON.parse(dataTersimpan);
    }
    return [];
  });
  // Simpan
  useEffect(() => {
    localStorage.setItem("catatan-keuangan", JSON.stringify(daftarTransaksi));
  }, [daftarTransaksi]);

  const tambahTransaksi = (keterangan, nominal, jenis) => {
    const transaksiBaru = { id: Date.now(), keterangan, nominal, jenis };
    setDaftarTransaksi([...daftarTransaksi, transaksiBaru]);
  };
  const hapusTransaksi = (id) => {
    setDaftarTransaksi(
      daftarTransaksi.filter((transaksi) => transaksi.id !== id),
    );
  };
  const saldo = daftarTransaksi.reduce((total, transaksi) => {
    return transaksi.jenis === "pemasukan"
      ? total + transaksi.nominal
      : total - transaksi.nominal;
  }, 0);
  return (
    <>
      <Kartu judul="Catatan Keuangan Mini">
        <FormTransaksi onTambah={tambahTransaksi} />
        <p className="saldo">Saldo: Rp {saldo.toLocaleString("id-ID")}</p>
      </Kartu>
      <Kartu judul="Daftar Transaksi">
        {daftarTransaksi.length === 0 ? (
          <p className="kosong">Belum ada transaksi.</p>
        ) : (
          <ul className="daftar">
            {daftarTransaksi.map((transaksi) => (
              <ItemTransaksi
                key={transaksi.id}
                transaksi={transaksi}
                onHapus={hapusTransaksi}
              />
            ))}
          </ul>
        )}
      </Kartu>
    </>
  );
}
export default CatatanKeuangan;

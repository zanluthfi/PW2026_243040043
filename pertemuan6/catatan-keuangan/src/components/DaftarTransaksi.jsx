function DaftarTransaksi({ transaksi, onHapus }) {
  if (transaksi.length === 0) return <p>Belum ada transaksi.</p>;

  return (
    <ul className="daftar">
      {transaksi.map((t) => (
        <li key={t.id} className="item">
          <span>{t.keterangan}</span>
          <span className={t.jenis === "Masuk" ? "masuk" : "keluar"}>
            {t.jenis === "Masuk" ? "+" : "-"} Rp
            {t.jumlah.toLocaleString("id-ID")}
          </span>
          <button className="tombol tombol-hapus" onClick={() => onHapus(t.id)}>
            Hapus
          </button>
        </li>
      ))}
    </ul>
  );
}

export default DaftarTransaksi;

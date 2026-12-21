function Ringkasan({ transaksi }) {
  const total = (jenis) =>
    transaksi
      .filter((t) => t.jenis === jenis)
      .reduce((jml, t) => jml + t.jumlah, 0);
  const masuk = total("Masuk");
  const keluar = total("Keluar");
  const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

  return (
    <div className="kartu">
      <p className="masuk">Pemasukan: {rupiah(masuk)}</p>
      <p className="keluar">Pengeluaran: {rupiah(keluar)}</p>
      <strong>Saldo: {rupiah(masuk - keluar)}</strong>
    </div>
  );
}

export default Ringkasan;

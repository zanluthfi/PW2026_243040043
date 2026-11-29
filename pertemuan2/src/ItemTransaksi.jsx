// src/ItemTransaksi.jsx
function ItemTransaksi({ transaksi, onHapus }) {
  return (
    <li className="item">
      <span>{transaksi.keterangan}</span>
      <span className={transaksi.jenis}>
        {transaksi.jenis === "pemasukan" ? "+" : "-"} Rp{" "}
        {transaksi.nominal.toLocaleString("id-ID")}
      </span>
      <button
        className="tombol tombol-merah tombol-kecil"
        onClick={() => onHapus(transaksi.id)}
      >
        Hapus
      </button>
    </li>
  );
}
export default ItemTransaksi;

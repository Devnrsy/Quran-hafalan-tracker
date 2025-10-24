// Import fitur React & CSS tampilan
import { useState } from "react";
import "./Hafalantracker.css";

// Komponen utama Hafalantracker
// Dapet data hafalan & fungsi ubahnya dari App.jsx
function Hafalantracker({ hafalan, setHafalan }) {
  // Simpen input nama surat & ayat
  const [surat, setSurat] = useState("");
  const [ayat, setAyat] = useState("");

  // ➕ Tambah hafalan baru
  const handleAdd = (e) => {
    e.preventDefault(); // cegah reload
    if (!surat || !ayat) return; // kalau kosong, stop
    const newItem = { id: Date.now(), surat, ayat, status: "baru" };
    setHafalan([...hafalan, newItem]); // tambahkan ke daftar
    setSurat(""); // reset input
    setAyat("");
  };

  // ❌ Hapus hafalan
  const handleDelete = (id) => {
    setHafalan(hafalan.filter((item) => item.id !== id));
  };

  // 🔄 Ganti status hafalan (baru → murojaah → lancar → baru)
  const handleNextStatus = (id) => {
    setHafalan(
      hafalan.map((item) => {
        if (item.id === id) {
          let nextStatus =
            item.status === "baru"
              ? "murojaah"
              : item.status === "murojaah"
              ? "lancar"
              : "baru";
          return { ...item, status: nextStatus };
        }
        return item; // yang lain tetap
      })
    );
  };

  // 🧩 Tampilan utama
  return (
    <div className="tracker-container">
      {/* Form input hafalan */}
      <form onSubmit={handleAdd} className="hafalan-form">
        <input
          type="text"
          placeholder="Nama Surat..."
          value={surat}
          onChange={(e) => setSurat(e.target.value)}
        />
        <input
          type="text"
          placeholder="Ayat..."
          value={ayat}
          onChange={(e) => setAyat(e.target.value)}
        />
        <button type="submit" className="tambah-btn">
          Tambah Target
        </button>
      </form>

      {/* Daftar hafalan */}
      <div className="hafalan-list">
        {hafalan.length === 0 ? (
          <p className="kosong">Belum ada hafalan 📚</p>
        ) : (
          hafalan.map((item) => (
            <div key={item.id} className={`hafalan-card ${item.status}`}>
              <div>
                <strong>{item.surat}</strong> - Ayat {item.ayat}
                <p>Status: {item.status}</p>
              </div>

              {/* Tombol aksi */}
              <div className="buttons">
                <button
                  onClick={() => handleNextStatus(item.id)}
                  className={`status-btn ${item.status}`}
                >
                  {item.status === "baru"
                    ? "Baru"
                    : item.status === "murojaah"
                    ? "Murojaah"
                    : "Lancar"}
                </button>

                <button
                  className="hapus"
                  onClick={() => handleDelete(item.id)}
                >
                  Hapus
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Export biar bisa dipakai di App.jsx
export default Hafalantracker;
  
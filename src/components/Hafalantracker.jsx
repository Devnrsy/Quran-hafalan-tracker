import { useState } from "react";
import "./Hafalantracker.css";

function Hafalantracker({ hafalan, setHafalan }) {
  const [surat, setSurat] = useState("");
  const [ayat, setAyat] = useState("");

  // 🔹 Fase 2: Create (Tambah Data)
  const handleAdd = (e) => {
    e.preventDefault();
    if (!surat || !ayat) return;

    const newItem = { id: Date.now(), surat, ayat, status: "baru" };
    setHafalan([...hafalan, newItem]);
    setSurat("");
    setAyat("");
  };

  // 🔹 Fase 4: Delete (Hapus Data)
  const handleDelete = (id) => {
    setHafalan(hafalan.filter((item) => item.id !== id));
  };

  // 🔹 Fase 4: Update (Ubah Status Data)
  const handleNextStatus = (id) => {
    setHafalan(
      hafalan.map((item) => {
        if (item.id === id) {
          let nextStatus;
          if (item.status === "baru") nextStatus = "murojaah";
          else if (item.status === "murojaah") nextStatus = "lancar";
          else nextStatus = "baru";
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  return (
    <div className="tracker-container">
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

      <div className="hafalan-list">
        {hafalan.length === 0 ? (
          <p className="kosong">Belum ada hafalan 📚</p>
        ) : (
          hafalan.map((item) => (
            <div key={item.id} className={`hafalan-card ${item.status}`}>
              <div>
                <strong>{item.surat}</strong> - Ayat {item.ayat}
                <p>
                  Status:{" "}
                  {item.status === "baru"
                    ? " Baru"
                    : item.status === "murojaah"
                    ? " Murojaah"
                    : " Lancar"}
                </p>
              </div>
              <div className="buttons">
                <button
                  onClick={() => handleNextStatus(item.id)}
                  className={`status-btn ${item.status}`}
                >
                  {item.status === "baru"
                    ? "Murojaah"
                    : item.status === "murojaah"
                    ? "Lancar"
                    : "Baru"}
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

export default Hafalantracker;

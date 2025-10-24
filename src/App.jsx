// Ambil fitur React buat nyimpen & ngatur data
import { useState, useEffect } from "react";
// Ambil komponen Hafalantracker (bagian yang ngurus input, hapus, ubah hafalan)
import Hafalantracker from "./components/hafalantracker";

function App() {
  // State utama buat nyimpen semua data hafalan
  // Pas pertama buka, cek dulu localStorage. Kalau ada data lama -> pakai, kalau nggak -> kosong
  const [hafalan, setHafalan] = useState(() => {
    const saved = localStorage.getItem("hafalan");
    return saved ? JSON.parse(saved) : [];
  });

  // Setiap kali data hafalan berubah, langsung simpen ke localStorage
  // Biar pas di-refresh, data nggak ilang
  useEffect(() => {
    localStorage.setItem("hafalan", JSON.stringify(hafalan));
  }, [hafalan]);

  // Tampilan utama aplikasi
  return (
    <div className="app-container">
      <h1>📖 Pengingat Hafalan Qur’an</h1>

      {/* Kirim data & fungsi ubah data ke komponen Hafalantracker */}
      <Hafalantracker hafalan={hafalan} setHafalan={setHafalan} />
    </div>
  );
}

// Biar komponen App bisa dipakai di file lain
export default App;

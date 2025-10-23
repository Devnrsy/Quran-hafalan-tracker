import { useState, useEffect } from "react";
import Hafalantracker from "./components/hafalantracker"

function App() {
  const [hafalan, setHafalan] = useState(() => {
    const saved = localStorage.getItem("hafalan");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("hafalan", JSON.stringify(hafalan));
  }, [hafalan]);

  return (
    <div className="app-container">
      <h1>📖 Tracker Hafalan Qur’an</h1>
      <Hafalantracker hafalan={hafalan} setHafalan={setHafalan} />
    </div>
  );
}

export default App;

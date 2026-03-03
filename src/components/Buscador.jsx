import { useState } from "react";

function Buscador({ setMangas }) {
  const [busqueda, setBusqueda] = useState("");

  function buscar() {
    fetch(`http://localhost:3001/mangas?q=${busqueda}`)
      .then(res => res.json())
      .then(data => {
        setMangas(data);
      });
  }

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Buscar manga..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      <button onClick={buscar}>Buscar</button>
    </div>
  );
}

export default Buscador;
import { useEffect, useState } from "react";
import Buscador from "./components/Buscador";
import ListaMangas from "./components/ListaMangas";

function App() {
  const [mangas, setMangas] = useState([]);

  // Cargar todos los mangas al iniciar
  useEffect(() => {
    fetch("http://localhost:3001/mangas")
      .then(res => res.json())
      .then(data => setMangas(data));
  }, []);

  return (
    <div>
      <h1>Mi tienda de manga</h1>

      {/* 👇 Barra de búsqueda */}
      <Buscador setMangas={setMangas} />

      {/* 👇 Lista de resultados */}
      <ListaMangas mangas={mangas} />
    </div>
  );
}

export default App;
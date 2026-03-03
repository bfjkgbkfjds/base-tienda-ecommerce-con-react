function ListaMangas({ mangas }) {
  return (
    <div>
      {mangas.map(manga => (
        <div key={manga.id}>
          <h2>{manga.titulo}</h2>
          <p>${manga.precio}</p>
        </div>
      ))}
    </div>
  );
}

export default ListaMangas;
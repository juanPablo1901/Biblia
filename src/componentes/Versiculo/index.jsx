import { useState } from "react";
import '/workspaces/Biblia/src/App.jsx'
import './versiculo.css'


function Versiculos() {
  const [data, setData] = useState(null);
  const [book, setBook] = useState("");
  const [chapter, setChapter] = useState("");
  const [verse, setVerse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleBuscar = async () => {
    if (!book || !chapter || !verse) return alert("Completa todos los campos");
    if (loading) return;

    setLoading(true);
    setError(null);
    setData(null);

    const url = `https://bible-api.com/${book}+${chapter}:${verse}`;

    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error("Error al cargar datos");
      const json = await resp.json();
      setData(json);
    } catch (err) {
      setError("No se pudo obtener información");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="titulo">
      <h1> Buscador de Versículos</h1>

      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Libro (ej: john)"
          value={book}
          onChange={(e) => setBook(e.target.value)}
        />
        <input
          type="number"
          placeholder="Capítulo"
          value={chapter}
          onChange={(e) => setChapter(e.target.value)}
        />
        <input
          type="number"
          placeholder="Versículo"
          value={verse}
          onChange={(e) => setVerse(e.target.value)}
        />
      </div>

      <button onClick={handleBuscar} disabled={loading}>
          {loading ? "Buscando..." : "Buscar"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {data?.text && (
        <div className="ver-style">
          <h2>{data.reference}</h2>
          <p style={{ fontStyle: "italic" }}>{data.text}</p>
          <p>
            <strong>Traducción:</strong> {data.translation_name}
          </p>
        </div>
      )}
    </div>
  );
}

export default Versiculos;
import { useState } from "react";
import '/workspaces/Biblia/src/App.jsx'

function Random() {
  const [versiculo, setVersiculo] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

const obtenerVersiculoAleatorio = async () => {
  try {
    const respuesta = await fetch("https://labs.bible.org/api/?passage=random&type=json");
    const data = await respuesta.json();

    // La respuesta es un array con un único versículo
    const versiculoData = data[0];
    setVersiculo({
      texto: versiculoData.text,
      referencia: `${versiculoData.bookname} ${versiculoData.chapter}:${versiculoData.verse}`,
    });
  } catch (err) {
    console.error(err);
    setError("No se pudo obtener el versículo aleatorio.");
  }
};


  return (
    <div className="titulo">
      <h2>Versículo Aleatorio</h2>
      <button onClick={obtenerVersiculoAleatorio} disabled={loading}>
        {loading ? "Cargando..." : "Mostrar versículo"}
      </button>

    <div className="Versiculos">
      {versiculo && (
        <div>
          <p><strong>{versiculo.referencia}</strong></p>
          <p>{versiculo.texto}</p>
        </div>
      )}
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default Random;



import React from 'react';
import './inicio.css'

function Inicio() {
  return (
    <section className="inicio-section">
      <div className="inicio-container">
        <h1 className="inicio-titulo">Bienvenido a Biblia</h1>

        <p className="inicio-descripcion">
          <strong>BIBLIA</strong> es un sitio web en cual podras buscar versiculos de la biblia en diferentes idiomas todo con el
          proposito de insentivar a las personas a reflexionar sobre la palabra de Dios                                                                                                                                                                                                                                    
        </p>

        <h2 className="inicio-subtitulo">¿Cómo funciona nuestra web?</h2>
        <p className="inicio-texto">
          Explora nuestras secciones, donde podrás descubrir versículos inspiradores, información sobre
          nuestro equipo y contenido pensado para ti.  
          Usa la barra de navegación superior para moverte fácilmente entre las diferentes páginas del sitio.
        </p>

        <p className="inicio-mensaje">
           ¡Explora, inspírate y deja que Dios entre en tu hogar!
        </p>
      </div>
    </section>
  );
}

export default Inicio;

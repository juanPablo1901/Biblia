import React from 'react';
import './Informacion.css';
import foto from './Foto-de-Juan-Pablo.jpg'; // asegúrate de tener esta imagen en la misma carpeta

function Informacion() {
  const formacion = [
    { titulo: 'Bachiller Académico', institucion: 'Colegio Isabel II', año: '2020' },
    { titulo: 'Tecnología en Desarrollo de Software', institucion: 'Uniagustiniana', año: '2021' }
  ];

  const perfil = {
    github: 'https://github.com/juanPablo1901'
  };

  return (
    <section className="info-section">
      <h2 className="info-title">Formación Personal</h2>

      <div className="info-foto">
        <img src={foto} alt="Foto personal" className="foto-perfil" />
      </div>

      <div className="Descripcion">
        <p>
          Me llamo Juan Pablo y soy un joven estudiante de la Uniagustiniana, <br />
          apasionado y determinado. Si quieres conocer más de mí, sigue bajando.
        </p>
      </div>

      {/* Tabla principal de formación */}
      <table className="info-table">
        <thead>
          <tr>
            <th>Título</th>
            <th>Institución</th>
            <th>Año</th>
          </tr>
        </thead>
        <tbody>
          {formacion.map((item, index) => (
            <tr key={index}>
              <td>{item.titulo}</td>
              <td>{item.institucion}</td>
              <td>{item.año}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Tabla horizontal con GitHub */}
      <section className="info-table-2">
        <table className="tabla-horizontal">
          <tbody>
            <tr>
              <th>GitHub:</th>
              <td>
                <a
                  href={perfil.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-link"
                >
                  {perfil.github}
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </section>
  );
}

export default Informacion;

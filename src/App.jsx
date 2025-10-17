import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { useState, useEffect } from 'react'
import './App.css'
import Versiculos from './componentes/Versiculo/index';
import Random from './componentes/Random/index';
import Informacion from './componentes/Informacion/index';
import Inicio from './componentes/Inicio/index';

function App() {

  return (
    <>
      <div className='body-app'>

      <Router>
        
          <nav className="nav">
              <Link to="/Empezar" >INICIO</Link>
              <Link to="/Acerca">ACERCA DE NOSOTROS</Link>
              <Link to="/Versiculo">VERSICULOS</Link>
              <Link to="/Random">MENSAJE DE DIOS</Link>
          </nav>

          <Routes>
            <Route path="/Empezar" element={<Inicio />} />
            <Route path="/Acerca" element={<Informacion /> } />
            <Route path="/Versiculo" element={<Versiculos /> } />
            <Route path="/Random" element={<Random />} />
            
          </Routes>
      
      </Router>

       


        
        <footer id="Contacto">
          <section>
              <br></br>
              <a href="mailto: juanpagarsi18@gmail.com"> Una pagína creada por:<br></br>Juan Pablo Castañeda silva</a>
          </section>

          <br></br>
          <p> © Copyright 2025 </p>
          <p>Telefonos: 
          <br></br> 
          (+57) 312 4327208 </p>
  
      </footer>
      </div>
    </>
  );
}

export default App;

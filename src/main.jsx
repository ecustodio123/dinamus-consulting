import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Footer, Header, PageHero, RouteEffects } from './ui'
import { About, Clients, Experience, Home, Services } from './pages'
import { Contact, Jobs } from './forms'
import './styles.css'

function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <RouteEffects />
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<About />} />
          <Route path="/servicios" element={<Services />} />
          <Route path="/experiencia" element={<Experience />} />
          <Route path="/clientes" element={<Clients />} />
          <Route path="/bolsa-de-empleo" element={<Jobs />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="*" element={<><PageHero label="Dinamus Consulting" title="Página no encontrada" summary="Puedes volver al inicio para seguir explorando." /><div className="shell section"><Link to="/" className="button button-navy">Volver al inicio</Link></div></>} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)

import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Globe2, Mail, Menu, X } from 'lucide-react'
import { brand, contact } from './config'
import { clients, navigation, regions, services } from './content'

export function Photo({ name, alt = '', className = '', eager = false }) {
  return <img className={className} src={`/img/${name}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
}

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Dinamus Consulting · Inicio">
      {brand.logo ? <img className="brand-logo" src={brand.logo} alt={brand.name} /> : <>
        <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
        <span className="brand-name">DINAMUS<small>CONSULTING</small></span>
      </>}
    </Link>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    if (!open) return
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <button id="menu-toggle" type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-nav"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-nav" aria-label="Navegación principal" className={open ? 'site-nav is-open' : 'site-nav'}>
          {navigation.map(({ to, label }) => <NavLink key={to} to={to} end onClick={() => setOpen(false)}>{label}</NavLink>)}
          <Link to="/contacto" className="button button-navy mobile-cta" onClick={() => setOpen(false)}>Solicitar asesoría</Link>
        </nav>
        <Link to="/contacto" className="button button-navy header-cta">Solicitar asesoría</Link>
      </div>
    </header>
  )
}

export function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>
}

export function PageHero({ label, title, summary, image }) {
  return (
    <section className={`page-hero ${image ? 'page-hero-photo' : ''}`}>
      {image && <Photo name={image} className="page-hero-bg" eager />}
      <div className="shell page-hero-inner">
        <Eyebrow>{label}</Eyebrow>
        <h1>{title}</h1>
        <p className="page-summary">{summary}</p>
      </div>
    </section>
  )
}

export function CallToAction() {
  return (
    <section className="closing">
      <div className="shell closing-inner">
        <h2>Cuando tu empresa necesita soluciones, <em>la experiencia hace la diferencia.</em></h2>
        <Link to="/contacto" className="button button-gold">Conversemos</Link>
      </div>
    </section>
  )
}

export function International() {
  return (
    <section className="international section">
      <div className="shell international-layout">
        <div>
          <Eyebrow>Experiencia internacional</Eyebrow>
          <h2>Una trayectoria que cruza fronteras.</h2>
          <p>Julio César Quispe desarrolló su carrera en Recursos Humanos y administración de proyectos en cinco países de Sudamérica y África.</p>
          <div className="regions">
            {regions.map(({ name, countries }) => <div key={name}><strong>{name}</strong><p>{countries.join(' · ')}</p></div>)}
          </div>
        </div>
        <img className="world-map" src="/img/trayectoria.svg" loading="lazy" alt="" />
      </div>
    </section>
  )
}

export function ClientGrid({ featured = false }) {
  return (
    <ul className="client-grid" aria-label="Empresas y consorcios">
      {(featured ? clients.slice(0, 4) : clients).map(({ name, display, detail }) =>
        <li key={name} aria-label={name}><strong>{display}</strong><span>{detail}</span></li>)}
    </ul>
  )
}

export function SocialChannels() {
  const channels = [{ name: 'WhatsApp', url: contact.whatsapp }, ...contact.social]
  return (
    <ul className="social-list" aria-label="Canales y redes sociales">
      {channels.map(({ name, url }) => <li key={name}>{url ? <a href={url}>{name}</a> : <span>{name}</span>}</li>)}
    </ul>
  )
}

export function ContactEmail() {
  return contact.emailConfirmed
    ? <a href={`mailto:${contact.email}`}>{contact.email}</a>
    : <><span>{contact.email}</span><small>Correo pendiente de confirmación</small></>
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-main">
        <div className="footer-brand"><Brand /><p>Consultoría en Recursos Humanos, relaciones laborales y gestión empresarial para sectores exigentes.</p></div>
        <div>
          <h2>Navegación</h2>
          <ul>{navigation.map(({ label, to }) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Servicios</h2>
          <ul>{services.map(service => <li key={service.id}><Link to={`/servicios#${service.id}`}>{service.short}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Contacto</h2>
          <div className="footer-email"><Mail size={17} aria-hidden="true" /><div><ContactEmail /></div></div>
          <SocialChannels />
        </div>
      </div>
      <div className="shell footer-bottom"><span><Globe2 size={15} aria-hidden="true" /> Dinamus Consulting · Perú</span><span>Desarrollado por Kafka Tech</span></div>
    </footer>
  )
}

export function RouteEffects() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const active = navigation.find(item => item.to === pathname)
    document.title = active && pathname !== '/' ? `${active.label} | Dinamus Consulting` : 'Dinamus Consulting'
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.focus({ preventScroll: true })
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}

import React from 'react'
import { Link } from 'react-router-dom'
import { Building2, Check, Globe2, ShieldCheck } from 'lucide-react'
import { CallToAction, ClientGrid, Eyebrow, International, PageHero, Photo } from './ui'
import { projects, sectors, services } from './content'

function HomeHero() {
  return (
    <>
      <section className="home-hero">
        <Photo name="hero" className="home-hero-bg" eager />
        <div className="shell home-hero-inner">
          <Eyebrow>Consultoría empresarial y de Recursos Humanos</Eyebrow>
          <h1>Experiencia<br className="desktop-break" /> que resuelve.<br /><em>Agilidad que marca<br className="desktop-break" /> la diferencia.</em></h1>
          <p className="hero-summary">Soluciones estratégicas en Recursos Humanos, relaciones laborales y gestión empresarial para organizaciones que necesitan resultados.</p>
          <div className="button-row">
            <Link to="/servicios" className="button button-gold">Conoce nuestros servicios</Link>
            <Link to="/contacto" className="button button-ghost">Solicitar asesoría</Link>
          </div>
        </div>
      </section>
      <div className="credentials">
        <div className="shell credentials-inner">
          <div className="credential credential-primary"><strong>30<span>+</span></strong><span>Años de experiencia<br /> del gerente general</span></div>
          <div className="credential"><Globe2 aria-hidden="true" /><span><b>5 países</b> de trayectoria profesional</span></div>
          <div className="credential"><Building2 aria-hidden="true" /><span>Consultora peruana <b>desde 2020</b></span></div>
        </div>
      </div>
    </>
  )
}

function HomeServices() {
  return (
    <section className="section section-muted">
      <div className="shell">
        <div className="section-heading">
          <div><Eyebrow>Nuestros servicios</Eyebrow><h2>Soluciones para<br />operaciones exigentes.</h2></div>
          <p>Acompañamos decisiones laborales, legales y de gestión de personas a lo largo de tu operación.</p>
        </div>
        <div className="service-grid">
          {services.map(({ id, icon: Icon, short, intro }) =>
            <article className="service-card" key={id}>
              <span className="service-icon"><Icon aria-hidden="true" /></span>
              <h3>{short}</h3>
              <p>{intro}</p>
              <Link className="text-link" to={`/servicios#${id}`} aria-label={`Conoce más sobre ${short}`}>Conoce más</Link>
            </article>)}
        </div>
      </div>
    </section>
  )
}

export function Home() {
  return (
    <>
      <HomeHero />
      <section className="section">
        <div className="shell intro-layout">
          <div className="intro-visual"><Photo name="equipo-campo" alt="Profesionales de ingeniería revisando planos en una obra" /><span>Gestión de personas en campo</span></div>
          <div>
            <Eyebrow>Quiénes somos</Eyebrow>
            <h2>Más que una consultora, un aliado estratégico para tu empresa.</h2>
            <p>En construcción y minería, una contingencia laboral o la falta de personal clave puede poner en riesgo la continuidad de un proyecto.</p>
            <p>Ayudamos a anticipar esos riesgos, resolver problemas laborales y aprovechar mejor los recursos de cada operación.</p>
            <Link className="text-link" to="/nosotros">Conoce nuestra historia</Link>
          </div>
        </div>
      </section>
      <HomeServices />
      <International />
      <section className="section">
        <div className="shell">
          <div className="section-heading"><div><Eyebrow>Sectores</Eyebrow><h2>Experiencia en terreno.</h2></div><Link className="text-link" to="/experiencia">Explorar experiencia</Link></div>
          <div className="sector-grid">
            {sectors.map(({ title, icon: Icon, image }) => <article key={title} className="sector-card"><Photo name={image} /><h3><Icon size={21} aria-hidden="true" />{title}</h3></article>)}
          </div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="shell">
          <div className="section-heading"><div><Eyebrow>Clientes</Eyebrow><h2>Empresas que confían<br />en Dinamus.</h2></div><Link to="/clientes" className="text-link">Ver todos los clientes</Link></div>
          <ClientGrid featured />
        </div>
      </section>
      <section className="section">
        <div className="shell careers-banner">
          <Photo name="oficina" alt="Equipo de profesionales colaborando en una oficina" />
          <div className="careers-content"><Eyebrow>Bolsa de empleo</Eyebrow><h2>Tu próximo desafío profesional comienza aquí.</h2><p>Explora ejemplos de oportunidades en construcción, minería, infraestructura y otros sectores.</p><Link className="button button-navy" to="/bolsa-de-empleo">Explorar oportunidades</Link></div>
        </div>
      </section>
      <CallToAction />
    </>
  )
}

const milestones = [
  ['Reclutamiento', 'Julio César Quispe inició su trayectoria en la selección de personal.'],
  ['Administración y liderazgo', 'Asumió responsabilidades en Recursos Humanos y administración de proyectos.'],
  ['Experiencia internacional', 'Desarrolló su carrera en empresas nacionales e internacionales, en Sudamérica y África.'],
  ['Fundación en 2020', 'Creó Dinamus Consulting para ofrecer soluciones ágiles a empresas nacionales e internacionales.'],
  ['Consultoría especializada', 'Consolidó una práctica que integra gestión de personas, relaciones laborales y asesoría empresarial.'],
]

export function About() {
  return (
    <>
      <PageHero label="Nosotros" title="Nuestra historia" summary="Dinamus Consulting reúne experiencia en Recursos Humanos y administración de proyectos al servicio de empresas con operaciones exigentes." image="equipo-campo" />
      <section className="section">
        <div className="shell intro-layout">
          <div>
            <Eyebrow>Quiénes somos</Eyebrow>
            <h2>Experiencia en proyectos, al servicio de tu empresa.</h2>
            <p>Dinamus Consulting nació en 2020, cuando Julio César Quispe decidió convertir su trayectoria profesional en una consultora para empresas nacionales e internacionales.</p>
            <p>Nuestro enfoque combina el conocimiento de las operaciones en campo con la gestión laboral y empresarial. Ayudamos a anticipar contingencias, resolver problemas, optimizar recursos y dar continuidad a los proyectos.</p>
          </div>
          <aside className="founder">
            <Eyebrow>Gerencia general</Eyebrow>
            <h3>Julio César Quispe</h3>
            <p>Fundador y gerente general. Cuenta con más de 30 años de experiencia profesional en reclutamiento, Recursos Humanos y administración de proyectos en Perú y el extranjero.</p>
          </aside>
        </div>
      </section>
      <section className="section section-muted">
        <div className="shell timeline-layout">
          <div><Eyebrow>Trayectoria profesional</Eyebrow><h2>Del reclutamiento a la consultoría especializada.</h2></div>
          <ol className="timeline">{milestones.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
        </div>
      </section>
      <International />
      <CallToAction />
    </>
  )
}

export function Services() {
  return (
    <>
      <PageHero label="Servicios" title="Soluciones para tu operación" summary="Gestión de personas, relaciones laborales y asesoría empresarial para cada etapa de tu proyecto." image="gerencia" />
      <div className="shell services-index">
        <nav aria-label="Explorar servicios">{services.map(({ id, short }) => <Link key={id} to={`#${id}`}>{short}</Link>)}</nav>
      </div>
      <div className="shell service-details">
        {services.map(({ id, title, icon: Icon, image, description, points }) =>
          <section id={id} key={id} tabIndex={-1} className="service-detail">
            <Photo name={image} />
            <div>
              <span className="service-icon"><Icon aria-hidden="true" /></span>
              <h2>{title}</h2><p>{description}</p>
              <ul className="checklist">{points.map(point => <li key={point}><Check size={19} aria-hidden="true" />{point}</li>)}</ul>
              <Link className="button button-navy" to={`/contacto?servicio=${id}`}>Consultar por este servicio</Link>
            </div>
          </section>)}
      </div>
      <CallToAction />
    </>
  )
}

export function Experience() {
  return (
    <>
      <PageHero label="Experiencia" title="Trayectoria en grandes proyectos" summary="La trayectoria profesional que sustenta nuestra consultoría abarca obras de infraestructura, operaciones mineras y proyectos industriales." image="infraestructura" />
      <section className="section">
        <div className="shell">
          <div className="section-heading"><div><Eyebrow>Ámbitos de trabajo</Eyebrow><h2>Tipos de proyectos.</h2></div><p>Imágenes referenciales de los tipos de obra vinculados con la trayectoria profesional de nuestro gerente general.</p></div>
          <div className="project-grid">{projects.map(({ title, image }) => <figure key={title}><Photo name={image} /><figcaption>{title}</figcaption></figure>)}</div>
        </div>
      </section>
      <International />
      <CallToAction />
    </>
  )
}

export function Clients() {
  return (
    <>
      <PageHero label="Clientes" title="Empresas y consorcios" summary="Organizaciones que han confiado en Dinamus Consulting para acompañar su gestión laboral y empresarial." />
      <section className="section">
        <div className="shell">
          <ClientGrid />
          <div className="client-note"><ShieldCheck size={22} aria-hidden="true" /><p>Asesoría para empresas que necesitan anticipar contingencias laborales y asegurar la continuidad de sus operaciones.</p></div>
        </div>
      </section>
      <CallToAction />
    </>
  )
}

import React, { cloneElement, useEffect, useId, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BriefcaseBusiness, CheckCircle2, ChevronDown, Info, Mail, MapPin, Search, X } from 'lucide-react'
import { jobs, services } from './content'
import { ContactEmail, Eyebrow, PageHero, SocialChannels } from './ui'

function Select({ children, ...props }) {
  return <span className="select-wrap"><select {...props}>{children}</select><ChevronDown size={17} aria-hidden="true" /></span>
}

function Field({ label, children, wide = false }) {
  const id = useId()
  return (
    <div className={wide ? 'field field-wide' : 'field'}>
      <label htmlFor={id}>{label}</label>
      {cloneElement(children, { id })}
    </div>
  )
}

function SearchInput(props) {
  return <span className="search-wrap"><Search size={19} aria-hidden="true" /><input type="search" {...props} /></span>
}

function Notice({ children, success = false }) {
  const Icon = success ? CheckCircle2 : Info
  return <p className={`notice ${success ? 'notice-success' : ''}`} role={success ? 'status' : undefined}><Icon size={20} aria-hidden="true" /><span>{children}</span></p>
}

export function Contact() {
  const [params] = useSearchParams()
  const selected = services.find(service => service.id === params.get('servicio'))?.id ?? ''
  return (
    <>
      <PageHero label="Contacto" title="Conversemos sobre tu empresa" summary="Cuéntanos qué necesita tu operación y en qué servicio te gustaría recibir asesoría." />
      <section className="section">
        <div className="shell contact-layout">
          <aside className="contact-info">
            <Eyebrow>Canales de contacto</Eyebrow>
            <h2>Dinamus Consulting</h2>
            <div className="contact-email"><Mail aria-hidden="true" size={23} /><div><ContactEmail /></div></div>
            <h3>WhatsApp y redes sociales</h3>
            <p>Canales oficiales pendientes de confirmación.</p>
            <SocialChannels />
          </aside>
          <ContactForm key={selected} selected={selected} />
        </div>
      </section>
    </>
  )
}

function ContactForm({ selected }) {
  const [complete, setComplete] = useState(false)

  function previewSubmit(event) {
    event.preventDefault()
    event.currentTarget.reset()
    setComplete(true)
  }

  return (
    <form className="contact-form" autoComplete="off" onSubmit={previewSubmit} onChange={() => setComplete(false)}>
      <h2>Solicitar asesoría</h2>
      <Notice>Formulario demostrativo. Puedes probarlo con datos ficticios.</Notice>
      <div className="form-grid">
        <Field label="Nombre"><input type="text" required placeholder="Tu nombre" /></Field>
        <Field label="Empresa"><input type="text" required placeholder="Nombre de la empresa" /></Field>
        <Field label="Correo"><input type="email" required placeholder="nombre@empresa.com" /></Field>
        <Field label="Teléfono"><input type="tel" placeholder="Tu número de contacto" /></Field>
        <Field wide label="Servicio de interés">
          <Select defaultValue={selected}>
            <option value="">Seleccionar servicio</option>
            {services.map(({ id, title }) => <option value={id} key={id}>{title}</option>)}
          </Select>
        </Field>
        <Field wide label="Mensaje"><textarea rows={4} required placeholder="¿Cómo podemos ayudarte?" /></Field>
      </div>
      <button className="button button-navy" type="submit">Simular envío</button>
      {complete && <Notice success>Simulación completada. El envío de consultas estará disponible en la versión definitiva.</Notice>}
    </form>
  )
}

const locations = [...new Set(jobs.map(job => job.location))].sort((a, b) => a.localeCompare(b, 'es'))
const sectors = [...new Set(jobs.map(job => job.sector))].sort((a, b) => a.localeCompare(b, 'es'))

function searchText(value) {
  return value.toLocaleLowerCase('es').normalize('NFD').replace(/\p{Diacritic}/gu, '').trim()
}

function JobMeta({ job }) {
  return <div className="job-meta"><span><MapPin size={16} aria-hidden="true" />{job.location}</span><span><BriefcaseBusiness size={16} aria-hidden="true" />{job.sector}</span><span>{job.mode}</span></div>
}

export function Jobs() {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')
  const [sector, setSector] = useState('')
  const [selected, setSelected] = useState(null)
  const trigger = useRef(null)
  const filtered = jobs.filter(job => searchText(job.title).includes(searchText(query)) &&
    (!location || job.location === location) && (!sector || job.sector === sector))

  function clearFilters() {
    setQuery('')
    setLocation('')
    setSector('')
  }

  return (
    <>
      <PageHero label="Bolsa de empleo" title="Tu próximo desafío profesional comienza aquí." summary="Explora puestos de ejemplo en construcción, minería, infraestructura, industria y servicios." image="oficina" />
      <section className="section section-muted">
        <div className="shell">
          <Notice>Convocatorias ficticias para la demostración. Las ubicaciones y los requisitos son referenciales.</Notice>
          <div className="job-filters">
            <Field label="Buscar por puesto"><SearchInput placeholder="Ej. Ingeniero residente" value={query} onChange={event => setQuery(event.target.value)} /></Field>
            <Field label="Ubicación"><Select value={location} onChange={event => setLocation(event.target.value)}><option value="">Todas las ubicaciones</option>{locations.map(item => <option key={item}>{item}</option>)}</Select></Field>
            <Field label="Sector"><Select value={sector} onChange={event => setSector(event.target.value)}><option value="">Todos los sectores</option>{sectors.map(item => <option key={item}>{item}</option>)}</Select></Field>
          </div>
          <div className="result-bar">
            <p role="status">{filtered.length} {filtered.length === 1 ? 'convocatoria de ejemplo' : 'convocatorias de ejemplo'}</p>
            {(query || location || sector) && <button type="button" className="text-link" onClick={clearFilters}>Limpiar filtros</button>}
          </div>
          {filtered.length ? (
            <div className="job-grid">{filtered.map(job =>
              <article className="job-card" key={job.id}>
                <Eyebrow>Convocatoria de ejemplo</Eyebrow>
                <h2>{job.title}</h2><JobMeta job={job} />
                <p>{job.description}</p>
                <button type="button" className="text-link" aria-label={`Ver convocatoria de ${job.title}`} onClick={event => {
                  trigger.current = event.currentTarget
                  setSelected(job)
                }}>Ver convocatoria</button>
              </article>)}</div>
          ) : <div className="empty-results"><h2>No hay coincidencias</h2><p>Prueba con otro nombre de puesto o cambia los filtros.</p></div>}
        </div>
      </section>
      {selected && <JobDialog job={selected} onClose={() => {
        setSelected(null)
        trigger.current?.focus()
      }} />}
    </>
  )
}

function JobDialog({ job, onClose }) {
  const dialog = useRef(null)
  const heading = useRef(null)
  const [applying, setApplying] = useState(false)
  const [complete, setComplete] = useState(false)

  useEffect(() => {
    const modal = dialog.current
    modal.showModal()
    return () => {
      if (modal.open) modal.close()
    }
  }, [])

  useEffect(() => {
    heading.current?.focus()
  }, [applying])

  function previewApplication(event) {
    event.preventDefault()
    event.currentTarget.reset()
    setComplete(true)
  }

  return (
    <dialog ref={dialog} className="job-dialog" aria-labelledby="job-dialog-heading" onClose={onClose} onClick={event => {
      if (event.target === dialog.current) dialog.current.close()
    }}>
      <div className={applying ? 'dialog-content' : 'dialog-content job-dialog-details'}>
        <button type="button" className="icon-button dialog-close" aria-label="Cerrar convocatoria" onClick={() => dialog.current.close()}><X size={22} /></button>
        <Eyebrow>Convocatoria de ejemplo</Eyebrow>
        <h2 id="job-dialog-heading" ref={heading} tabIndex={-1}>{applying ? 'Simular postulación' : job.title}</h2>
        {applying ? (
          <>
            <Notice>La recepción de postulaciones estará disponible en la versión definitiva. Usa datos ficticios para probar el formulario.</Notice>
            <form autoComplete="off" onSubmit={previewApplication} onChange={() => setComplete(false)}>
              <div className="form-grid">
                <Field wide label="Nombres y apellidos"><input required type="text" placeholder="Nombre de ejemplo" /></Field>
                <Field label="Correo electrónico"><input required type="email" placeholder="nombre@ejemplo.com" /></Field>
                <Field label="Teléfono"><input required type="tel" placeholder="Teléfono de ejemplo" /></Field>
                <Field wide label="Puesto de interés"><input type="text" readOnly value={job.title} /></Field>
                <Field wide label="CV (opcional para la demo)"><input type="file" accept=".pdf,.doc,.docx" /></Field>
              </div>
              <div className="button-row">
                <button type="submit" className="button button-navy">Simular postulación</button>
                <button type="button" className="text-link" onClick={() => { setApplying(false); setComplete(false) }}>Volver a la convocatoria</button>
              </div>
              {complete && <Notice success>Simulación completada. La recepción de postulaciones estará disponible en la versión definitiva.</Notice>}
            </form>
          </>
        ) : (
          <>
            <section className="job-detail" aria-label="Detalle del puesto" tabIndex={0}>
              <JobMeta job={job} />
              <p>{job.description}</p>
              <div className="job-detail-columns">
                <div>
                  <h3>Responsabilidades</h3>
                  <ul>{job.responsibilities.map(responsibility => <li key={responsibility}>{responsibility}</li>)}</ul>
                </div>
                <div>
                  <h3>Requisitos referenciales</h3>
                  <ul>{job.requirements.map(requirement => <li key={requirement}>{requirement}</li>)}</ul>
                </div>
              </div>
            </section>
            <div className="job-detail-actions">
              <button type="button" className="button button-navy" onClick={() => setApplying(true)}>Postular</button>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}

import { BriefcaseBusiness, Handshake, HardHat, ShieldCheck, Scale, HeartHandshake, Pickaxe, Route, Factory, Building2 } from 'lucide-react'

export const navigation = [
  { label: 'Inicio', to: '/' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Experiencia', to: '/experiencia' },
  { label: 'Clientes', to: '/clientes' },
  { label: 'Bolsa de empleo', to: '/bolsa-de-empleo' },
  { label: 'Contacto', to: '/contacto' },
]

export const services = [
  {
    id: 'gerencia-externa', title: 'Gerencia Externa de Recursos Humanos', short: 'Gerencia Externa de RR. HH.',
    intro: 'Dirección especializada de Recursos Humanos con una estructura flexible.',
    description: 'Incorpora una gerencia especializada de Recursos Humanos sin añadirla permanentemente a la estructura de tu empresa. Alineamos la gestión de personas con las necesidades de tu operación y te acompañamos en las decisiones del día a día.',
    points: ['Diagnóstico y priorización de necesidades de Recursos Humanos', 'Organización de procesos y políticas de gestión de personas', 'Acompañamiento a la dirección y a los equipos de proyecto'],
    icon: BriefcaseBusiness, image: 'gerencia',
  },
  {
    id: 'relaciones-laborales', title: 'Consultoría en Relaciones Laborales y Sindicales', short: 'Relaciones Laborales y Sindicales',
    intro: 'Prevención de conflictos, negociación colectiva y gestión de relaciones sindicales.',
    description: 'Te acompañamos en la prevención y gestión de conflictos laborales y en la relación con los sindicatos. Diseñamos estrategias de diálogo y negociación colectiva orientadas a proteger la continuidad de la operación.',
    points: ['Identificación de riesgos y prevención de conflictos', 'Acompañamiento en negociación colectiva', 'Gestión del diálogo con organizaciones sindicales'],
    icon: Handshake, image: 'relaciones',
  },
  {
    id: 'reclutamiento', title: 'Reclutamiento y Gestión de Personal Clave para Licitaciones y Obras', short: 'Reclutamiento para Licitaciones y Obras',
    intro: 'Selección y acreditación de personal clave y reclutamiento masivo para operaciones.',
    description: 'Identificamos, seleccionamos y apoyamos la acreditación de profesionales según los requisitos contractuales de cada licitación u obra. También atendemos necesidades de reclutamiento masivo para el inicio o la ampliación de operaciones.',
    points: ['Búsqueda y validación de perfiles técnicos y profesionales', 'Acreditación de personal clave según requisitos contractuales', 'Reclutamiento de operarios, operadores, técnicos especialistas y mano de obra no especializada'],
    icon: HardHat, image: 'reclutamiento',
  },
  {
    id: 'sunafil', title: 'Asesoría y Defensa ante SUNAFIL', short: 'Asesoría y Defensa ante SUNAFIL',
    intro: 'Prevención de contingencias y acompañamiento en inspecciones laborales.',
    description: 'Apoyamos a tu empresa en la preparación y atención de inspecciones laborales, la identificación de contingencias y la defensa en procedimientos administrativos ante SUNAFIL.',
    points: ['Revisión preventiva de documentación laboral', 'Atención de requerimientos e inspecciones', 'Defensa en procedimientos administrativos'],
    icon: ShieldCheck, image: 'sunafil',
  },
  {
    id: 'asesoria-legal', title: 'Asesoría Legal', short: 'Asesoría Legal',
    intro: 'Acompañamiento en contratación pública, ejecución contractual y controversias.',
    description: 'Brindamos asesoría en contrataciones con el Estado, licitaciones y materias civiles, laborales y penales. Acompañamos a las empresas desde la conformación de consorcios hasta la gestión de controversias durante la ejecución contractual.',
    points: ['Licitaciones, conformación de consorcios y ejecución contractual', 'Ampliaciones de plazo y penalidades', 'Controversias y arbitrajes'],
    icon: Scale, image: 'legal',
  },
  {
    id: 'bienestar-social', title: 'Gestión de Bienestar Social y Relaciones con el Trabajador', short: 'Bienestar Social y Relaciones con el Trabajador',
    intro: 'Gestión de beneficios y subsidios, y fortalecimiento del clima laboral.',
    description: 'Acompañamos la gestión del bienestar laboral y la atención de los trabajadores. Apoyamos la administración de beneficios y subsidios y promovemos acciones que fortalezcan el clima organizacional.',
    points: ['Gestión de beneficios y subsidios', 'Atención y orientación al trabajador', 'Iniciativas de bienestar y clima laboral'],
    icon: HeartHandshake, image: 'bienestar',
  },
]

export const regions = [
  { name: 'Sudamérica', countries: ['Perú', 'Chile', 'Brasil'] },
  { name: 'África', countries: ['Guinea Ecuatorial', 'Ghana'] },
]

export const sectors = [
  { title: 'Construcción', icon: HardHat, image: 'construccion' },
  { title: 'Minería', icon: Pickaxe, image: 'mineria' },
  { title: 'Infraestructura', icon: Route, image: 'infraestructura' },
  { title: 'Industria', icon: Factory, image: 'industria' },
  { title: 'Servicios', icon: Building2, image: 'gerencia' },
]

export const clients = [
  { name: 'BESCO Sucursal Perú', display: 'BESCO', detail: 'Sucursal Perú' },
  { name: 'Miranda Constructores SAC', display: 'Miranda', detail: 'Constructores SAC' },
  { name: 'Tres Cumbres SAC', display: 'Tres Cumbres', detail: 'SAC' },
  { name: 'Consorcio Vial Loreto', display: 'Vial Loreto', detail: 'Consorcio' },
  { name: 'Consorcio Bellavista', display: 'Bellavista', detail: 'Consorcio' },
  { name: 'Consorcio Abralajas', display: 'Abralajas', detail: 'Consorcio' },
  { name: 'Consorcio Vial Pucahuasi', display: 'Vial Pucahuasi', detail: 'Consorcio' },
  { name: 'China Railway N10 Enginering Group Sucursal Perú', display: 'China Railway N10', detail: 'Enginering Group · Sucursal Perú' },
]

export const projects = [
  { title: 'Infraestructura hidráulica y saneamiento', image: 'saneamiento' },
  { title: 'Obras subterráneas y túneles', image: 'tunel' },
  { title: 'Infraestructura vial', image: 'infraestructura' },
  { title: 'Conservación vial', image: 'conservacion' },
  { title: 'Infraestructura hospitalaria', image: 'hospital' },
  { title: 'Infraestructura educativa', image: 'escuela' },
  { title: 'Infraestructura portuaria', image: 'puerto' },
  { title: 'Presas y obras hidráulicas', image: 'presa' },
  { title: 'Edificaciones comerciales y corporativas', image: 'edificio' },
  { title: 'Infraestructura industrial', image: 'planta' },
  { title: 'Servicios mineros', image: 'mineria' },
]

export const jobs = [
  {
    id: 'residente',
    title: 'Ingeniero residente de obra',
    location: 'Lima',
    sector: 'Construcción',
    mode: 'Presencial',
    description: 'Coordinar la ejecución de una obra y supervisar el avance, la calidad y la seguridad de los trabajos de campo.',
    responsibilities: [
      'Organizar los frentes de trabajo y coordinar con supervisión y subcontratistas.',
      'Comparar el avance físico con el cronograma y proponer medidas ante desviaciones.',
      'Revisar planos y especificaciones, y consolidar reportes de obra.',
    ],
    requirements: [
      'Título en Ingeniería Civil.',
      'Experiencia como residente o supervisor en obras de construcción.',
      'Lectura de planos y manejo de cronogramas, metrados y reportes de avance.',
      'Disponibilidad para trabajo presencial en obra.',
    ],
  },
  {
    id: 'seguridad',
    title: 'Especialista en Seguridad y Salud Ocupacional',
    location: 'Arequipa',
    sector: 'Minería',
    mode: 'Régimen de campo',
    description: 'Acompañar a los equipos en la aplicación de procedimientos de seguridad y el seguimiento de riesgos ocupacionales.',
    responsibilities: [
      'Realizar inspecciones en campo y dar seguimiento a las acciones correctivas.',
      'Acompañar las inducciones y charlas de seguridad de los equipos operativos.',
      'Apoyar la investigación de incidentes y actualizar los registros de prevención.',
    ],
    requirements: [
      'Formación en Ingeniería de Seguridad, Ingeniería Industrial o una carrera afín.',
      'Experiencia en seguridad ocupacional en operaciones mineras o industriales.',
      'Manejo de matrices de identificación de peligros y evaluación de riesgos (IPERC).',
      'Disponibilidad para trabajar en régimen de campo.',
    ],
  },
  {
    id: 'produccion',
    title: 'Ingeniero de producción',
    location: 'Cusco',
    sector: 'Infraestructura',
    mode: 'Presencial',
    description: 'Planificar los frentes de trabajo y hacer seguimiento a los rendimientos y recursos de obra.',
    responsibilities: [
      'Preparar la programación semanal e identificar restricciones antes de iniciar los trabajos.',
      'Registrar cantidades ejecutadas y comparar el rendimiento de cuadrillas y equipos con lo previsto.',
      'Coordinar con logística, topografía y supervisión la disponibilidad de recursos en campo.',
    ],
    requirements: [
      'Formación en Ingeniería Civil o una carrera afín.',
      'Experiencia en producción o planificación de obras de infraestructura.',
      'Manejo de hojas de cálculo para controlar metrados y rendimientos.',
      'Lectura de planos y experiencia coordinando con equipos de campo.',
    ],
  },
  {
    id: 'asistente',
    title: 'Asistente de Recursos Humanos',
    location: 'Lima',
    sector: 'Servicios',
    mode: 'Híbrida',
    description: 'Apoyar en los procesos de selección, inducción y gestión documental de personal.',
    responsibilities: [
      'Publicar convocatorias, revisar perfiles y coordinar entrevistas.',
      'Verificar documentos de ingreso y mantener actualizados los legajos de personal.',
      'Apoyar la coordinación de inducciones y el seguimiento de incorporaciones.',
    ],
    requirements: [
      'Estudios en Administración, Psicología, Gestión de Recursos Humanos o carreras afines.',
      'Experiencia en apoyo administrativo, selección o gestión de personal.',
      'Manejo de hojas de cálculo para organizar registros y reportes.',
      'Criterio para tratar información personal de forma confidencial.',
    ],
  },
  {
    id: 'especialista',
    title: 'Especialista en relaciones laborales',
    location: 'Lima',
    sector: 'Industria',
    mode: 'Presencial',
    description: 'Dar seguimiento a casos laborales y apoyar en la coordinación entre trabajadores y responsables de la operación.',
    responsibilities: [
      'Analizar casos laborales y preparar documentación para su atención interna.',
      'Apoyar reuniones con representantes de trabajadores y hacer seguimiento a los acuerdos.',
      'Identificar contingencias laborales y proponer medidas preventivas junto con Recursos Humanos.',
    ],
    requirements: [
      'Formación en Derecho, Relaciones Industriales o una carrera afín.',
      'Experiencia en gestión de casos laborales en entornos industriales u operativos.',
      'Conocimientos de normativa laboral peruana y relaciones colectivas de trabajo.',
      'Capacidad para documentar acuerdos y coordinar con distintas partes.',
    ],
  },
  {
    id: 'operador',
    title: 'Operador de maquinaria pesada',
    location: 'Arequipa',
    sector: 'Minería',
    mode: 'Régimen de campo',
    description: 'Operar equipos de movimiento de tierras y realizar controles diarios de su estado en coordinación con el equipo de campo.',
    responsibilities: [
      'Operar el equipo asignado en tareas de movimiento de tierras, según el plan de trabajo.',
      'Realizar inspecciones previas al turno y reportar fallas o condiciones inseguras.',
      'Registrar horas de operación y comunicar el estado del equipo al relevo.',
    ],
    requirements: [
      'Experiencia operando excavadoras, cargadores frontales u otros equipos de movimiento de tierras.',
      'Documentación vigente para el equipo asignado, según corresponda.',
      'Conocimiento de inspecciones básicas de equipos y protocolos de seguridad en campo.',
      'Disponibilidad para trabajar en régimen de campo.',
    ],
  },
]

import { Contact } from '../models/Contact.js'
import { Profile } from '../models/Profile.js'
import { Technology } from '../models/Technology.js'
import { Project } from '../models/Project.js'
import { Experience } from '../models/Experience.js'
import { EducationEntry } from '../models/EducationEntry.js'
import { LocalizedText } from '../models/LocalizedText.js'
import { baseUrl } from '../utils/baseUrl.js'

export const profile = new Profile({
  name: 'Simón Salamanca',
  location: 'Bogotá, DC',
  photo: `${baseUrl}files/profile.jpg`,
  contact: new Contact({
    phone: '+57 305 933 5354',
    email: 'simonsalamancatrab@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sim%C3%B3n-salamanca-vargas',
    github: 'https://github.com/SimonSalamanca',
  }),
})

export const softSkills = [
  new LocalizedText({ es: 'Trabajo colaborativo', en: 'Teamwork' }),
  new LocalizedText({ es: 'Resolución de problemas', en: 'Problem solving' }),
  new LocalizedText({ es: 'Aprendizaje autónomo', en: 'Self-directed learning' }),
  new LocalizedText({ es: 'Adaptabilidad', en: 'Adaptability' }),
  new LocalizedText({ es: 'Comunicación asertiva', en: 'Assertive communication' }),
]

export const technologies = [
  new Technology({ name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' }),
  new Technology({ name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' }),
  new Technology({ name: 'C#', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' }),
  new Technology({ name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' }),
  new Technology({ name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' }),
  new Technology({ name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' }),
  new Technology({ name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' }),
  new Technology({ name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' }),
  new Technology({ name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' }),
  new Technology({ name: 'Unity', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg' }),
  new Technology({ name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' }),
  new Technology({ name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' }),
  new Technology({ name: 'Jira', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/jira.svg' }),
  new Technology({ name: 'Power BI', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@9.21.0/icons/powerbi.svg' }),
]

export const experience = [
  new Experience({
    role: { es: 'Analista de ambientes', en: 'Environments Analyst' },
    company: 'Politécnico Grancolombiano',
    duration: { es: '4 meses', en: '4 months' },
    highlights: [
      { es: 'Montaje de aulas master en la plataforma virtual', en: 'Building master classrooms on the virtual learning platform' },
      { es: 'Corrección de aulas master para garantizar su calidad y funcionamiento', en: 'Fixing master classrooms to ensure quality and proper operation' },
      { es: 'Actualización de aulas master con nuevos contenidos y ajustes', en: 'Updating master classrooms with new content and adjustments' },
    ],
  }),
]

export const projects = [
  new Project({
    id: 'farmahub',
    title: { es: 'FarmaHub — Gestión de franquicia de farmacias', en: 'FarmaHub — Pharmacy franchise management' },
    note: {
      es: 'Elige a qué farmacia de la red quieres entrar. Ambas sedes tienen cuentas de prueba para ingresar con los distintos usuarios (roles) de la plataforma y explorar cada vista.',
      en: 'Choose which pharmacy of the network to enter. Both branches have test accounts so you can sign in as the different users (roles) of the platform and explore each view.',
    },
    links: [
      { label: { es: 'Entrar a Farmacia Centro', en: 'Enter Centro pharmacy' }, url: 'https://farmahub-centro.onrender.com/' },
      { label: { es: 'Entrar a Farmacia Norte', en: 'Enter Norte pharmacy' }, url: 'https://farmahub-norte.onrender.com/' },
    ],
    highlights: [
      { es: 'Sistema distribuido y transaccional para administrar una red de farmacias con sedes Centro y Norte', en: 'Distributed, transactional system to manage a pharmacy network with Centro and Norte branches' },
      { es: 'Inventario por tienda, alertas de stock y caducidad, y pedidos a proveedores', en: 'Per-store inventory, stock and expiry alerts, and supplier orders' },
      { es: 'Ventas con facturación, recetas médicas y control de caja', en: 'Sales with invoicing, medical prescriptions and cash register control' },
      { es: 'Consulta consolidada de la red y reportes comparativos entre tiendas', en: 'Consolidated network view and comparative reports across stores' },
    ],
  }),
  new Project({
    id: 'cv-site',
    title: { es: 'Mi hoja de vida — CV en línea', en: 'My résumé — Online CV' },
    url: 'https://github.com/SimonSalamanca/Hoja-de-vida',
    highlights: [
      { es: 'SPA construida con React y Vite', en: 'SPA built with React and Vite' },
      { es: 'Diseño responsive con Tailwind CSS', en: 'Responsive design with Tailwind CSS' },
      { es: 'Modo oscuro/claro y selector de idioma ES/EN', en: 'Dark/light mode and ES/EN language selector' },
      { es: 'Descarga del CV en PDF', en: 'CV download as PDF' },
      { es: 'Galería de certificados con filtros', en: 'Certificate gallery with filters' },
    ],
  }),
  new Project({
    id: 'pymes',
    title: { es: 'Consultorías a PYMES', en: 'SME Consultancies' },
    highlights: [
      {
        es: 'Análisis, planeación y construcción de soluciones web a medida para el usuario',
        en: 'Analysis, planning and building of tailor-made web solutions for the client',
      },
    ],
  }),
]

export const education = [
  new EducationEntry({
    degree: { es: 'Ingeniería de Software', en: 'Software Engineering' },
    school: 'Universidad Manuela Beltrán',
    status: { es: '8.º semestre — en curso', en: '8th semester — in progress' },
  }),
]

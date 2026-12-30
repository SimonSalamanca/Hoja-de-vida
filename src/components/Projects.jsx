import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { projects } from '../data/resume'
import ScrollReveal from './ScrollReveal'
import { SectionTitle } from './About'

const cardClass =
  'group h-full rounded-2xl border border-ink-200/80 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-600/10 dark:border-ink-700 dark:bg-ink-900 dark:hover:border-primary-500/50'

function CodeIcon() {
  return (
    <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-primary-600/10 to-cyan-500/10 p-3 text-primary-600 dark:text-primary-300">
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"
        />
      </svg>
    </div>
  )
}

function Highlights({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300"
        >
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary-500 to-cyan-400" />
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Tarjeta interactiva: al pulsarla se despliegan las opciones de acceso. */
function InteractiveCard({ project }) {
  const { t, lang } = useLanguage()
  const [open, setOpen] = useState(false)
  const panelId = `project-${project.id}-panel`

  return (
    <article className={cardClass}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="block w-full cursor-pointer text-left"
      >
        <CodeIcon />
        <h3 className="mb-3 font-display text-lg font-bold text-ink-900 dark:text-white">
          {project.getTitle(lang)}
        </h3>
        <Highlights items={project.getHighlights(lang)} />
        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700 dark:text-primary-300">
          {open ? t('projects.hide') : t('projects.explore')}
          <svg
            className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </span>
      </button>

      {open && (
        <div id={panelId} className="mt-4 border-t border-ink-200/80 pt-4 dark:border-ink-700">
          <p className="mb-4 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
            {project.getNote(lang)}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.getLinks(lang).map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-primary-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-primary-600/25 transition-transform hover:-translate-y-0.5"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}

function StaticCard({ project }) {
  const { lang } = useLanguage()
  return (
    <article className={cardClass}>
      <CodeIcon />
      <h3 className="mb-3 font-display text-lg font-bold text-ink-900 dark:text-white">
        {project.getTitle(lang)}
      </h3>
      <Highlights items={project.getHighlights(lang)} />
    </article>
  )
}

export default function Projects() {
  const { t, lang } = useLanguage()

  return (
    <section id="projects" className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <ScrollReveal>
          <SectionTitle>{t('projects.title')}</SectionTitle>
        </ScrollReveal>

        <div className="grid items-start gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 100}>
              {project.links.length > 0 ? (
                <InteractiveCard project={project} />
              ) : project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full cursor-pointer"
                  aria-label={project.getTitle(lang)}
                >
                  <StaticCard project={project} />
                </a>
              ) : (
                <StaticCard project={project} />
              )}
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

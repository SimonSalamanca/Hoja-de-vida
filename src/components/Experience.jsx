import { useLanguage } from '../context/LanguageContext'
import { experience } from '../data/resume'
import ScrollReveal from './ScrollReveal'
import { SectionTitle } from './About'

export default function Experience() {
  const { t, lang } = useLanguage()

  return (
    <section id="experience" className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <ScrollReveal>
          <SectionTitle>{t('experience.title')}</SectionTitle>
        </ScrollReveal>

        <div className="space-y-5">
          {experience.map((job, i) => (
            <ScrollReveal key={`${job.company}-${job.role.get('es')}`} delay={i * 100}>
              <article className="rounded-2xl border border-ink-200/80 bg-white p-6 shadow-sm dark:border-ink-700 dark:bg-ink-900">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink-900 dark:text-white">
                      {job.getRole(lang)}
                    </h3>
                    <p className="text-sm text-ink-500 dark:text-ink-300">{job.company}</p>
                  </div>
                  <span className="rounded-full bg-primary-600/10 px-3 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-500/15 dark:text-primary-300">
                    {job.getDuration(lang)}
                  </span>
                </div>
                <ul className="space-y-2">
                  {job.getHighlights(lang).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary-500 to-cyan-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export default function AboutPage() {
  return (
    <EditableSiteShell>
      <main className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <section className="mx-auto grid max-w-[var(--editable-container)] border border-[var(--editable-border)] lg:grid-cols-[1.1fr_0.9fr]">
          <article className="border-b border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-8 lg:border-b-0 lg:border-r lg:p-14">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--slot4-accent)]">{pagesContent.about.badge}</p>
            <h1 className="editable-display mt-7 text-5xl font-light uppercase leading-[.9] tracking-[-0.06em] sm:text-7xl">About {SITE_CONFIG.name}</h1>
            <p className="mt-7 max-w-2xl font-mono text-sm leading-7 text-[var(--slot4-muted-text)]">{pagesContent.about.description}</p>
            <div className="mt-10 space-y-5 font-mono text-sm leading-8 text-[var(--slot4-muted-text)]">
              {pagesContent.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </article>
          <aside className="bg-[var(--slot4-panel-bg)]">
            {pagesContent.about.values.map((value, index) => (
              <div key={value.title} className="border-b border-[var(--editable-border)] p-7 last:border-b-0 lg:p-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--slot4-accent)]">0{index + 1}</p>
                <h2 className="editable-display mt-4 text-2xl font-light uppercase tracking-[-0.04em]">{value.title}</h2>
                <p className="mt-4 font-mono text-sm leading-7 text-[var(--slot4-muted-text)]">{value.description}</p>
              </div>
            ))}
          </aside>
        </section>
      </main>
    </EditableSiteShell>
  )
}

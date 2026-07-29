import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalLoginForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/login', title: 'Login', description: pagesContent.auth.login.metadataDescription })
}

export default function LoginPage() {
  return (
    <EditableSiteShell>
      <main className="bg-[var(--slot4-panel-bg)] text-[var(--slot4-page-text)]">
        <section className="mx-auto grid min-h-[calc(100vh-12rem)] max-w-[var(--editable-container)] border-x border-[var(--editable-border)] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-center border-b border-[var(--editable-border)] p-7 sm:p-12 lg:border-b-0 lg:border-r lg:p-16">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--slot4-accent)]">{pagesContent.auth.login.badge}</p>
            <h1 className="mt-7 max-w-2xl text-5xl font-light uppercase leading-[.9] tracking-[-0.06em] sm:text-7xl">{pagesContent.auth.login.title}</h1>
            <p className="mt-7 max-w-lg font-mono text-sm leading-7 text-[var(--slot4-muted-text)]">{pagesContent.auth.login.description}</p>
          </div>
          <div className="flex flex-col justify-center bg-[var(--slot4-surface-bg)] p-7 sm:p-12 lg:p-16">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--slot4-muted-text)]">Member access / 01</p>
            <h2 className="mt-4 text-3xl font-light uppercase tracking-[-0.04em]">{pagesContent.auth.login.formTitle}</h2>
            <EditableLocalLoginForm />
            <p className="mt-6 text-sm text-[var(--slot4-muted-text)]">New here? <Link href="/signup" className="font-semibold text-[var(--slot4-accent)] underline-offset-4 hover:underline">{pagesContent.auth.login.createCta}</Link></p>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}

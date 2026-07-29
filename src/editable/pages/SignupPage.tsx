import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalSignupForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/signup', title: 'Sign up', description: pagesContent.auth.signup.metadataDescription })
}

export default function SignupPage() {
  return (
    <EditableSiteShell>
      <main className="bg-[var(--slot4-panel-bg)] text-[var(--slot4-page-text)]">
        <section className="mx-auto grid min-h-[calc(100vh-12rem)] max-w-[var(--editable-container)] border-x border-[var(--editable-border)] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="order-2 flex flex-col justify-center bg-[var(--slot4-surface-bg)] p-7 sm:p-12 lg:order-1 lg:border-r lg:p-16">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--slot4-muted-text)]">Site access / 02</p>
            <h1 className="mt-4 text-3xl font-light uppercase tracking-[-0.04em]">{pagesContent.auth.signup.formTitle}</h1>
            <EditableLocalSignupForm />
            <p className="mt-6 text-sm text-[var(--slot4-muted-text)]">Already have an account? <Link href="/login" className="font-semibold text-[var(--slot4-accent)] underline-offset-4 hover:underline">{pagesContent.auth.signup.loginCta}</Link></p>
          </div>
          <div className="order-1 flex flex-col justify-center border-b border-[var(--editable-border)] p-7 sm:p-12 lg:order-2 lg:border-b-0 lg:p-16">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--slot4-accent)]">{pagesContent.auth.signup.badge}</p>
            <h2 className="mt-7 max-w-2xl text-5xl font-light uppercase leading-[.9] tracking-[-0.06em] sm:text-7xl">{pagesContent.auth.signup.title}</h2>
            <p className="mt-7 max-w-lg font-mono text-sm leading-7 text-[var(--slot4-muted-text)]">{pagesContent.auth.signup.description}</p>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}

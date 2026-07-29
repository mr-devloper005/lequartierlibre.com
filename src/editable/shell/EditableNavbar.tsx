'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, Search, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()
  const navItems = useMemo(
    () => SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile').map((task) => ({ label: task.label, href: task.route })),
    [],
  )

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--editable-nav-bg)] text-[var(--editable-nav-text)]">
      <nav className="mx-auto flex h-[86px] w-full max-w-[var(--editable-container)] items-center gap-6 px-5 sm:px-8 lg:px-12">
        <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label={`${SITE_CONFIG.name} home`}>
          <span className="flex h-10 w-10 items-center justify-center border border-white/40 bg-white/5 p-1.5 transition group-hover:border-white group-hover:bg-white/10">
            <img src="/favicon.png" alt="" className="h-full w-full object-contain" />
          </span>
          <span className="hidden text-[15px] font-semibold uppercase tracking-[0.28em] sm:block">{SITE_CONFIG.name.replace(/\.(com|net|org)$/i, '')}</span>
        </Link>

        <div className="mx-auto hidden items-center gap-7 lg:flex">
          {navItems.slice(0, 5).map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link key={item.href} href={item.href} className={`relative py-8 text-[12px] font-semibold uppercase tracking-[0.08em] transition ${active ? 'text-white' : 'text-white/66 hover:text-white'}`}>
                {item.label}
                {active ? <span className="absolute inset-x-0 bottom-5 h-px bg-white" /> : null}
              </Link>
            )
          })}
          <Link href="/about" className="py-8 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/66 hover:text-white">About</Link>
          <Link href="/contact" className="py-8 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/66 hover:text-white">Contact</Link>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <Link href="/search" aria-label="Search" className="hidden p-3 text-white/70 transition hover:text-white sm:block"><Search className="h-4 w-4" /></Link>
          {session ? (
            <>
              <Link href="/create" className="hidden h-12 items-center gap-2 bg-[var(--editable-cta-bg)] px-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#4236c5] sm:inline-flex">
                Publish <ArrowUpRight className="h-4 w-4" />
              </Link>
              <button type="button" onClick={logout} className="hidden px-3 text-[11px] uppercase tracking-wider text-white/60 xl:block">Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" className="hidden border border-white/55 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-white hover:text-[#10111f] xl:block">Sign in</Link>
              <Link href="/signup" className="hidden h-12 items-center bg-[var(--editable-cta-bg)] px-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#4236c5] sm:inline-flex">Join the network</Link>
            </>
          )}
          <button type="button" onClick={() => setOpen((value) => !value)} className="border border-white/30 p-3 lg:hidden" aria-label="Toggle menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-white/10 bg-[#10111f] px-5 py-5 lg:hidden">
          <form action="/search" className="flex items-center gap-3 border-b border-white/25 pb-4">
            <Search className="h-4 w-4 text-white/60" />
            <input name="q" type="search" placeholder="Search the journal" className="min-w-0 flex-1 bg-transparent font-mono text-sm text-white outline-none placeholder:text-white/40" />
          </form>
          <div className="mt-4 grid sm:grid-cols-2">
            {[{ label: 'Home', href: '/' }, ...navItems, { label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' }, ...(session ? [{ label: 'Publish', href: '/create' }] : [{ label: 'Sign in', href: '/login' }, { label: 'Join', href: '/signup' }])].map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 text-sm uppercase tracking-[0.12em] text-white/80 hover:text-white">{item.label}</Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  )
}

'use client'

import Link from 'next/link'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'

export function EditableFooter() {
  const taskLinks = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile')
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[var(--editable-footer-bg)] text-[var(--editable-footer-text)]">
      <div className="mx-auto max-w-[var(--editable-container)] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center" aria-label={`${SITE_CONFIG.name} home`}>
              <span className="flex h-12 w-12 items-center justify-center border border-white/35 bg-white/5 p-2">
                <img src="/favicon.png" alt="" className="h-full w-full object-contain" />
              </span>
            </Link>
            <h2 className="mt-7 max-w-3xl text-4xl font-light uppercase leading-[.95] tracking-[-.055em] sm:text-6xl lg:text-7xl">Ideas in motion.<br />People in focus.</h2>
          </div>
          <div className="grid grid-cols-2 gap-8 lg:pt-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/45">Explore</p>
              <div className="mt-5 grid gap-3">
                {taskLinks.map((task) => <Link key={task.key} href={task.route} className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-white">{task.label} <ArrowUpRight className="h-3.5 w-3.5" /></Link>)}
              </div>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/45">Information</p>
              <div className="mt-5 grid gap-3">
                <Link href="/about" className="text-sm text-white/75 hover:text-white">About</Link>
                <Link href="/contact" className="text-sm text-white/75 hover:text-white">Contact</Link>
                <Link href="/create" className="text-sm text-white/75 hover:text-white">Publish</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-7 font-mono text-[11px] uppercase tracking-[0.12em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {SITE_CONFIG.name}. All rights reserved.</p>
          <a href="#top" className="inline-flex items-center gap-2 text-white/70 hover:text-white">Back to top <ArrowUp className="h-3.5 w-3.5" /></a>
        </div>
      </div>
    </footer>
  )
}

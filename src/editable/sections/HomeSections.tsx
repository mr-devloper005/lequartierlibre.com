import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Image as ImageIcon, Search, UserRound } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { getEditableCategory, getEditableExcerpt, getEditablePostImage, postHref } from '@/editable/cards/PostCards'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const container = 'mx-auto w-full max-w-[var(--editable-container)] px-5 sm:px-8 lg:px-12'

function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  return posts.filter((post) => {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function allPosts(posts: SitePost[], timeSections: HomeTimeSection[]) {
  return dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
}

function imageFor(post?: SitePost) {
  return post ? getEditablePostImage(post) : '/placeholder.svg?height=1000&width=1500'
}

function titleFor(post: SitePost | undefined, fallback: string) {
  return post?.title?.trim() || fallback
}

function EditorialLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-3 border-b border-current pb-2 text-xs font-semibold uppercase tracking-[0.12em] transition hover:gap-5">
      {children} <ArrowUpRight className="h-4 w-4" />
    </Link>
  )
}

export function EditableHomeHero({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = allPosts(posts, timeSections)
  const lead = pool[0]
  const href = lead ? postHref(primaryTask, lead, primaryRoute) : primaryRoute

  return (
    <section id="top" className="relative min-h-[calc(100svh-86px)] overflow-hidden bg-[#10111f] text-[#f4f4f1]">
      <img src={imageFor(lead)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60 grayscale-[15%]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,10,16,.78),rgba(8,18,25,.22)_64%,rgba(16,17,31,.94)_64%)]" />
      <div className="absolute inset-0 bg-[#0c5960]/20 mix-blend-color" />
      <div className="pointer-events-none absolute inset-0 hidden grid-cols-4 lg:grid">
        {[0, 1, 2, 3].map((item) => <span key={item} className="border-r border-white/10" />)}
      </div>

      <div className={`relative flex min-h-[calc(100svh-86px)] flex-col justify-end py-14 sm:py-20 ${container}`}>
        <p className="mb-auto font-mono text-xs uppercase tracking-[0.2em] text-white/65">Independent business culture / 01—26</p>
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(320px,1fr)]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/70">{getEditableCategory(lead)} / Featured perspective</p>
            <h1 className="mt-7 max-w-[980px] text-[clamp(3.8rem,9.5vw,9.5rem)] font-light uppercase leading-[.78] tracking-[-.07em]">
              Free<br /><span className="ml-[12%]">thinking.</span>
            </h1>
          </div>
          <div className="relative z-10 border-l border-white/30 pl-6 lg:mb-4">
            <p className="font-mono text-sm leading-7 text-white/78">{getEditableExcerpt(lead, 190) || 'Meet the people, businesses, and visual ideas shaping a more independent way of working.'}</p>
            <div className="mt-8"><EditorialLink href={href}>Read the lead story</EditorialLink></div>
          </div>
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-white/25 pt-5 font-mono text-xs uppercase tracking-[0.14em] text-white/70">
          <span>{titleFor(lead, 'Independent ideas for modern business')}</span>
          <a href="#discover" className="inline-flex items-center gap-2">Scroll to discover <ArrowDown className="h-4 w-4" /></a>
        </div>
      </div>
    </section>
  )
}

export function EditableStoryRail({ primaryRoute }: HomeSectionProps) {
  const tasks = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile')
  return (
    <section id="discover" className="bg-[#e9e9e8]">
      <div className={`${container} py-16 sm:py-24`}>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em]">Introduction / Open index</p>
            <h2 className="mt-10 max-w-4xl text-[clamp(3.25rem,6vw,6.25rem)] font-light uppercase leading-[.9] tracking-[-.06em]">A place defined by independent movement.</h2>
          </div>
          <div className="flex flex-col justify-end lg:pb-3">
            <p className="max-w-lg font-mono text-base leading-8">A living index of founders, makers, visual thinkers, and practical ideas. Built to help business owners discover useful perspectives without the usual noise.</p>
            <div className="mt-8"><EditorialLink href={primaryRoute}>Explore the latest</EditorialLink></div>
          </div>
        </div>

        <div className="mt-16 grid border-t border-[#10111f] sm:grid-cols-2 lg:grid-cols-4">
          {tasks.slice(0, 4).map((task, index) => (
            <Link key={task.key} href={task.route} className="group flex min-h-40 flex-col justify-between border-b border-r border-[#10111f]/25 p-5 transition hover:bg-[#10111f] hover:text-white">
              <span className="font-mono text-xs">0{index + 1}</span>
              <span className="flex items-end justify-between text-xl uppercase tracking-[-.02em]">{task.label}<ArrowUpRight className="h-5 w-5 transition group-hover:rotate-45" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function HorizontalStory({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className="group grid overflow-hidden border-b border-white/20 py-6 first:border-t lg:grid-cols-[90px_230px_1fr_auto] lg:items-center lg:gap-7">
      <span className="font-mono text-xs text-white/45">0{index + 1}</span>
      <div className="mt-3 aspect-[16/9] overflow-hidden bg-white/10 lg:mt-0">
        <img src={imageFor(post)} alt="" className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
      </div>
      <div className="mt-4 lg:mt-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">{getEditableCategory(post)}</p>
        <h3 className="mt-2 text-2xl font-light uppercase leading-tight tracking-[-.035em] sm:text-3xl">{post.title}</h3>
      </div>
      <ArrowUpRight className="mt-4 h-6 w-6 transition group-hover:rotate-45 lg:mt-0" />
    </Link>
  )
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = allPosts(posts, timeSections)
  if (!pool.length) return null
  const feature = pool[1] || pool[0]
  const list = pool.slice(2, 6)
  return (
    <section className="bg-[#10111f] text-[#f4f4f1]">
      <div className="grid min-h-[840px] lg:grid-cols-2">
        <Link href={postHref(primaryTask, feature, primaryRoute)} className="group relative min-h-[620px] overflow-hidden lg:min-h-full">
          <img src={imageFor(feature)} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 sm:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.17em] text-white/65">Featured profile</p>
            <h2 className="mt-5 max-w-2xl text-4xl font-light uppercase leading-[.95] tracking-[-.05em] sm:text-6xl">{feature.title}</h2>
            <p className="mt-6 max-w-xl font-mono text-sm leading-7 text-white/72">{getEditableExcerpt(feature, 170)}</p>
          </div>
        </Link>
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-[8vw]">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">Evolving ideas</p>
          <h2 className="mt-8 text-5xl font-light uppercase leading-[.9] tracking-[-.055em] sm:text-6xl">People.<br />Practice.<br />Progress.</h2>
          <div className="mt-14">
            {list.map((post, index) => <HorizontalStory key={post.id || post.slug} post={post} index={index} href={postHref(primaryTask, post, primaryRoute)} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

function ImageFirstCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className="group block">
      <div className={`relative overflow-hidden bg-[#10111f] ${index % 3 === 0 ? 'aspect-[3/4]' : index % 3 === 1 ? 'aspect-square' : 'aspect-[4/5]'}`}>
        <img src={imageFor(post)} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]" />
        <span className="absolute left-4 top-4 bg-[#e9e9e8] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#10111f]">{getEditableCategory(post)}</span>
      </div>
      <div className="flex items-start justify-between gap-5 border-b border-[#10111f]/25 py-5">
        <div>
          <span className="font-mono text-[11px] text-[#10111f]/50">0{index + 1}</span>
          <h3 className="mt-2 text-xl font-medium uppercase leading-tight tracking-[-.03em]">{post.title}</h3>
        </div>
        <ArrowUpRight className="h-5 w-5 shrink-0 transition group-hover:rotate-45" />
      </div>
    </Link>
  )
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = allPosts(posts, timeSections).slice(6, 14)
  if (!pool.length) return null
  return (
    <section className="bg-[#e9e9e8]">
      <div className={`${container} py-16 sm:py-24`}>
        <div className="flex flex-col gap-8 border-b border-[#10111f] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em]">Selected work / Visual index</p>
            <h2 className="mt-6 text-5xl font-light uppercase leading-none tracking-[-.055em] sm:text-6xl">Faces & places</h2>
          </div>
          <EditorialLink href={primaryRoute}>View the full index</EditorialLink>
        </div>
        <div className="mt-10 grid items-start gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {pool.slice(0, 8).map((post, index) => <ImageFirstCard key={post.id || post.slug} post={post} index={index} href={postHref(primaryTask, post, primaryRoute)} />)}
        </div>
      </div>
    </section>
  )
}

export function EditableHomeCta() {
  return (
    <section className="relative overflow-hidden bg-[#075e69] text-white">
      <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_center,white_0,transparent_1px)] [background-size:6px_6px]" />
      <div className={`relative py-20 sm:py-28 ${container}`}>
        <div className="mx-auto max-w-4xl bg-[#e9e9e8] px-7 py-12 text-center text-[#10111f] sm:px-14 sm:py-16">
          <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#10111f]">
            <UserRound className="h-5 w-5" /><ImageIcon className="-ml-1 mt-4 h-4 w-4 bg-[#e9e9e8]" />
          </div>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.17em]">Your work belongs in the mix</p>
          <h2 className="mt-5 text-4xl font-light uppercase leading-[.95] tracking-[-.05em] sm:text-6xl">Share a profile.<br />Show what you do.</h2>
          <p className="mx-auto mt-7 max-w-xl font-mono text-sm leading-7 text-[#10111f]/65">Introduce your business through a clear profile and strong visual story. Keep it useful, direct, and distinctly yours.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/create" className="inline-flex items-center gap-3 bg-[#3026a8] px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[#4236c5]">Create a post <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/search" className="inline-flex items-center gap-3 border border-[#10111f] px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] transition hover:bg-[#10111f] hover:text-white"><Search className="h-4 w-4" /> Search the index</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

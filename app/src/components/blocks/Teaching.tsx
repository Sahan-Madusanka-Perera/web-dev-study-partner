import { useId, useState } from 'react'
import { ArrowRight, Check, Eye, EyeOff, PenLine, Sprout, WholeWord, X } from 'lucide-react'
import type { Lang, PracticeItem } from '../../types/content'
import { rich } from '../../lib/rich'
import { cn } from '../../lib/cn'
import { CodePanel, CodeView, CopyButton } from './CodePanel'

/* The blocks that carry a complete beginner: the idea in everyday words,
   the new vocabulary, code explained a line at a time, the mistakes
   everyone makes, and questions that climb from easy to exam style. */

export function Plain({ text, like }: { text: string; like?: string }) {
  return (
    <aside className="my-1 rounded-2xl bg-violet-tint px-4 py-4 sm:px-5">
      <p className="flex items-center gap-2 font-display text-[1.02rem] font-semibold text-violet-ink">
        <Sprout className="size-[18px]" strokeWidth={2} aria-hidden />
        In plain words
      </p>
      <p className="mt-1.5 text-[1.02rem] leading-[1.7] text-ink">{rich(text)}</p>
      {like && (
        <p className="mt-2.5 border-t border-violet/25 pt-2.5 text-[0.96rem] leading-relaxed text-ink-2">
          <strong className="font-semibold text-ink">Think of it like this: </strong>
          {rich(like)}
        </p>
      )}
    </aside>
  )
}

export function Words({ items }: { items: { w: string; m: string }[] }) {
  return (
    <section className="my-1 overflow-hidden rounded-xl border border-rule bg-surface">
      <p className="flex items-center gap-2 border-b border-rule bg-surface-sunk px-4 py-2 text-[0.86rem] font-semibold text-ink-2">
        <WholeWord className="size-4" strokeWidth={2} aria-hidden />
        New words in this lesson
      </p>
      <dl className="divide-y divide-rule">
        {items.map((item) => (
          <div key={item.w} className="grid gap-0.5 px-4 py-2.5 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-4">
            <dt className="font-semibold text-ink">{rich(item.w)}</dt>
            <dd className="text-[0.94rem] leading-relaxed text-ink-2">{rich(item.m)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function linesOf(at: number | [number, number]) {
  const [from, to] = typeof at === 'number' ? [at, at] : at
  return Array.from({ length: to - from + 1 }, (_, i) => from + i)
}

export function Walk({
  title,
  lang,
  code,
  steps,
}: {
  title?: string
  lang: Lang
  code: string
  steps: { at: number | [number, number]; text: string }[]
}) {
  const [on, setOn] = useState(0)
  return (
    <figure className="bleed my-1 overflow-hidden rounded-2xl border border-rule bg-surface">
      <figcaption className="border-b border-rule bg-surface-sunk px-4 py-2.5">
        <span className="font-semibold text-ink">{title ?? 'Line by line'}</span>
        <span className="ml-2 text-[0.86rem] text-ink-3">Choose a step to see its lines light up</span>
      </figcaption>
      <div className="grid lg:grid-cols-2">
        <CodePanel
          lang={lang}
          actions={<CopyButton text={code} />}
          className="min-w-0 rounded-none border-0 shadow-none"
        >
          <CodeView code={code} lang={lang} highlightLines={linesOf(steps[on].at)} />
        </CodePanel>
        <ol className="min-w-0 divide-y divide-rule">
          {steps.map((s, i) => {
            const lines = linesOf(s.at)
            return (
              <li key={i}>
                <button
                  onClick={() => setOn(i)}
                  aria-current={on === i ? 'step' : undefined}
                  className={cn(
                    'flex w-full gap-3 px-4 py-2.5 text-left transition-colors',
                    on === i ? 'bg-accent-tint/60' : 'hover:bg-surface-sunk',
                  )}
                >
                  <span
                    className={cn(
                      'mt-[2px] h-fit w-[4.2rem] shrink-0 rounded-md px-1.5 py-0.5 text-center font-mono text-[0.7rem] tabular-nums',
                      on === i ? 'bg-accent-bright text-accent-on' : 'bg-surface-sunk text-ink-2',
                    )}
                  >
                    {lines.length > 1 ? `line ${lines[0]}–${lines[lines.length - 1]}` : `line ${lines[0]}`}
                  </span>
                  <span className="min-w-0 text-[0.93rem] leading-relaxed text-ink-2">{rich(s.text)}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
      <div className="flex items-center gap-3 border-t border-rule px-4 py-2">
        <span className="font-mono text-[0.72rem] text-ink-3 tabular-nums">
          step {on + 1} of {steps.length}
        </span>
        <button
          onClick={() => setOn((on + 1) % steps.length)}
          className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-surface-sunk px-3 py-1.5 text-[0.86rem] font-medium text-ink transition-colors hover:bg-violet-tint"
        >
          {on === steps.length - 1 ? 'Start again' : 'Next step'}
          <ArrowRight className="size-3.5" strokeWidth={2.2} />
        </button>
      </div>
    </figure>
  )
}

export function Mistakes({ items }: { items: { lang: Lang; wrong: string; right: string; why: string }[] }) {
  return (
    <section className="bleed my-1">
      <h2
        id="mistakes"
        className="mb-3 scroll-mt-32 font-display text-[1.62rem] leading-[1.2] font-semibold text-ink sm:text-[1.85rem]"
      >
        Mistakes almost everyone makes
      </h2>
      <ul className="space-y-4">
        {items.map((m, i) => (
          <li key={i} className="overflow-hidden rounded-xl border border-rule bg-surface">
            <div className="grid md:grid-cols-2">
              <Side ok={false} code={m.wrong} lang={m.lang} />
              <Side ok code={m.right} lang={m.lang} />
            </div>
            <p className="border-t border-rule px-4 py-3 text-[0.95rem] leading-relaxed text-ink-2">
              {rich(m.why)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Side({ ok, code, lang }: { ok: boolean; code: string; lang: Lang }) {
  const Icon = ok ? Check : X
  return (
    <div className="min-w-0 bg-[var(--code-bg)]">
      <p
        className={cn(
          'flex items-center gap-2 px-4 py-1.5 text-[0.82rem] font-semibold',
          ok ? 'bg-ok-tint text-ok' : 'bg-warn-tint text-warn',
        )}
      >
        <Icon className="size-3.5" strokeWidth={3} aria-hidden />
        {ok ? 'Works' : 'Goes wrong'}
      </p>
      <CodeView code={code} lang={lang} lineNumbers={false} />
    </div>
  )
}

const LEVEL: Record<PracticeItem['level'], { label: string; tone: string }> = {
  'warm-up': { label: 'Warm-up', tone: 'bg-ok-tint text-ok' },
  'try-it': { label: 'Try it', tone: 'bg-violet-tint text-violet-ink' },
  exam: { label: 'Exam style', tone: 'bg-accent-tint text-accent' },
}

export function Practice({ items }: { items: PracticeItem[] }) {
  return (
    <section className="my-1">
      <h2
        id="practice"
        className="flex scroll-mt-32 items-center gap-2.5 font-display text-[1.62rem] leading-[1.2] font-semibold text-ink sm:text-[1.85rem]"
      >
        <PenLine className="size-6 text-accent" strokeWidth={2} aria-hidden />
        Your turn, on paper first
      </h2>
      <p className="mt-1.5 text-[0.96rem] leading-relaxed text-ink-2">
        Write your answer down before you look. Getting it wrong here costs nothing, and it is how
        the idea sticks.
      </p>
      <ol className="mt-4 divide-y divide-rule overflow-hidden rounded-xl border border-rule bg-surface">
        {items.map((item, i) => (
          <PracticeRow key={i} item={item} n={i + 1} />
        ))}
      </ol>
    </section>
  )
}

function PracticeRow({ item, n }: { item: PracticeItem; n: number }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const level = LEVEL[item.level]
  return (
    <li className="px-4 py-3.5 sm:px-5">
      <div className="flex items-center gap-2.5">
        <span className="font-mono text-[0.76rem] text-ink-3 tabular-nums">{n}</span>
        <span className={cn('rounded-full px-2.5 py-0.5 text-[0.76rem] font-semibold', level.tone)}>
          {level.label}
        </span>
      </div>
      <p className="mt-2 leading-relaxed text-ink">{rich(item.q)}</p>
      {item.code && (
        <div className="mt-2.5 overflow-hidden rounded-lg bg-[var(--code-bg)]">
          <CodeView code={item.code} lang={item.lang ?? 'html'} />
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-surface-sunk px-3 py-1.5 text-[0.86rem] font-medium text-ink transition-colors hover:bg-violet-tint"
      >
        {open ? <EyeOff className="size-3.5" strokeWidth={2} /> : <Eye className="size-3.5" strokeWidth={2} />}
        {open ? 'Hide the answer' : 'Show the answer'}
      </button>
      {open && (
        <div id={id} className="anim-rise mt-3 border-l-2 border-ok pl-3.5">
          <p className="leading-relaxed text-ink-2">{rich(item.a)}</p>
          {item.aCode && (
            <div className="mt-2.5 overflow-hidden rounded-lg bg-[var(--code-bg)]">
              <CodeView code={item.aCode} lang={item.aLang ?? item.lang ?? 'html'} />
            </div>
          )}
        </div>
      )}
    </li>
  )
}

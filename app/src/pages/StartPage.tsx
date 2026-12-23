import { useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import { Blocks } from '../components/blocks/Blocks'
import { LinkButton } from '../components/ui'
import { startBlocks } from '../data/start'
import { allLessons, lessonPath } from '../lib/course'

export function StartPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  const first = allLessons[0]

  return (
    <div className="mx-auto max-w-[66rem] px-5 pt-10 pb-24 sm:px-8">
      <header className="reading">
        <h1 className="font-display text-[2.1rem] leading-[1.12] font-semibold text-ink sm:text-[2.65rem]">
          Start here
        </h1>
        <p className="mt-3 text-[1.08rem] leading-relaxed text-ink-2">
          Ten minutes for anyone who has never built a web page. Read it once, then come back
          whenever you are stuck.
        </p>
      </header>

      <div className="lesson-grid mt-9 gap-y-5 [&>figure]:my-0 [&>h2]:mt-4 [&>h3]:mt-2">
        <Blocks blocks={startBlocks} lessonId="start" />
      </div>

      <footer className="reading mt-12 border-t border-rule pt-7">
        <LinkButton to={lessonPath(first)} variant="primary">
          Begin lesson 1: {first.lesson.title}
          <ArrowRight className="size-4" strokeWidth={2.2} />
        </LinkButton>
      </footer>
    </div>
  )
}

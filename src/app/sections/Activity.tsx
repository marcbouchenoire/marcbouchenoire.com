"use client"

import { clsx } from "clsx"
import { useComposedRefs, useInView, usePageInView } from "motion/react"
import {
  type ComponentProps,
  startTransition,
  useActionState,
  useCallback,
  useRef
} from "react"
import { LatestFilms } from "../components/LatestFilms"
import { LatestSongs } from "../components/LatestSongs"
import type { Film } from "../data/get-latest-films"
import type { Song } from "../data/get-latest-songs"

const REFRESH_INTERVAL = 10_000

interface ActivityData {
  songs: Song[]
  films: Film[]
}

interface ActivityProps extends ComponentProps<"section">, ActivityData {
  refreshAction: () => Promise<ActivityData>
}

/**
 * A section displaying my latest listens and watches.
 *
 * @param props - A set of `section` props.
 * @param props.songs - The initial songs to display.
 * @param props.films - The initial films to display.
 * @param props.refreshAction - Fetch the latest listens and watches.
 * @param [props.className] - A list of one or more classes.
 */
export function Activity({
  songs,
  films,
  refreshAction,
  className,
  ...props
}: ActivityProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isNearViewport = useInView(ref, { margin: "500px 0px" })
  const isPageInView = usePageInView()
  const nextRefresh = useRef(0)
  const [activity, refresh] = useActionState<ActivityData>(
    async (previous) => {
      try {
        const latest = await refreshAction()
        return {
          songs: latest.songs.length ? latest.songs : previous.songs,
          films: latest.films.length ? latest.films : previous.films
        }
      } catch {
        // Keep the last successful activity when offline.
        return previous
      }
    },
    { songs, films }
  )

  const onVisible = useCallback(
    (element: HTMLDivElement | null) => {
      const now = Date.now()

      if (!element || now < nextRefresh.current) {
        return
      }

      nextRefresh.current = now + REFRESH_INTERVAL
      startTransition(refresh)
    },
    [refresh]
  )

  const composedRef = useComposedRefs(
    ref,
    isNearViewport && isPageInView ? onVisible : null
  )

  return (
    <section className={clsx(className, "content")} {...props}>
      <h2 className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
        Activity
      </h2>
      <p className="dark:text-gray-350 max-w-[46ch] leading-relaxed text-gray-500">
        What I’ve recently{" "}
        <a
          className="link text-gray-800 dark:text-white"
          href="https://www.last.fm/user/marcbouchenoire"
          rel="noreferrer"
          target="_blank"
        >
          listened to
        </a>{" "}
        and{" "}
        <a
          className="link text-gray-800 dark:text-white"
          href="https://letterboxd.com/marcbouchenoire/"
          rel="noreferrer"
          target="_blank"
        >
          watched
        </a>
        .
      </p>
      <div
        className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2"
        ref={composedRef}
      >
        <LatestSongs className="max-w-full min-w-0" songs={activity.songs} />
        <LatestFilms className="max-w-full min-w-0" films={activity.films} />
      </div>
    </section>
  )
}

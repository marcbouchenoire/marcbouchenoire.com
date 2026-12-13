"use client"

import { clsx } from "clsx"
import {
  EmojiPicker,
  type EmojiPickerListEmojiProps,
  type EmojiPickerRootProps
} from "frimousse"
import { animate } from "motion"
import { useRef } from "react"
import styles from "./FrimoussePicker.module.css"

const rise = (progress: number) => 1 - (1 - progress) ** 2.5
const accelerate = (progress: number) => progress ** 2

function launchEmojiBurst(layer: HTMLDivElement | null, emoji: string) {
  if (!layer) {
    return
  }

  const bounds = layer.getBoundingClientRect()
  const center = bounds.left + bounds.width / 2
  const right = window.innerWidth - center
  const bottom = window.innerHeight - bounds.top
  const fallCoefficient = 1350
  const fadeDuration = 0.15
  const directions = [-1, -0.65, -0.35, 0.35, 0.65, 1]
  const burst = document.createDocumentFragment()

  for (const size of [0.4, 0.55, 0.7, 0.85, 1]) {
    const index = Math.floor(Math.random() * directions.length)
    const [direction] = directions.splice(index, 1)
    const space = direction < 0 ? center : right

    const height = 220 - size * 105 + Math.random() * 82
    const delay = (1 - size) * 0.12
    const riseDuration = 0.18 + height * 0.0012
    const timeToBottom = Math.sqrt((height + bottom) / fallCoefficient)
    // Leave room for Motion to interpolate between frames at the viewport edge.
    const fadeStart = riseDuration + timeToBottom + 0.03
    const duration = fadeStart + fadeDuration
    const endY = fallCoefficient * (duration - riseDuration) ** 2 - height

    const speed =
      direction * Math.min(space * 2, 750) * (0.8 + Math.random() * 0.4)
    const drag = 0.6 * duration
    const distance = (speed * duration) / (1 + drag)
    const tilt = direction * 16
    const spin = ((Math.random() - 0.5) * 315 * duration ** 2) / size

    const copy = document.createElement("span")
    copy.textContent = emoji
    copy.style.fontSize = `${size}em`
    burst.append(copy)

    animate(
      copy,
      {
        x: [0, distance],
        y: [0, -height, endY],
        rotate: [tilt, tilt + spin],
        scale: [0, 1.08, 1, 1],
        opacity: [1, 0]
      },
      {
        delay,
        x: {
          duration,
          ease: (progress) => (progress * (1 + drag)) / (1 + drag * progress)
        },
        y: {
          duration,
          times: [0, riseDuration / duration, 1],
          ease: [rise, accelerate]
        },
        rotate: { duration, ease: accelerate },
        scale: {
          duration,
          times: [0, 0.16 / duration, 0.32 / duration, 1],
          ease: "easeOut"
        },
        opacity: {
          delay: delay + fadeStart,
          duration: fadeDuration,
          ease: "easeOut"
        },
        onComplete: () => copy.remove()
      }
    )
  }

  layer.append(burst)
}

function EmojiButton({ emoji, ...props }: EmojiPickerListEmojiProps) {
  return (
    <button {...props} type="button">
      <span data-emoji={emoji.emoji}>{emoji.emoji}</span>
    </button>
  )
}

/**
 * A Frimousse emoji picker.
 *
 * @param props - A set of `EmojiPicker.Root` props.
 * @param [props.className] - A list of one or more classes.
 * @param [props.onEmojiSelect] - The callback called when an emoji is selected.
 */
export function FrimoussePicker({
  className,
  onEmojiSelect,
  ...props
}: EmojiPickerRootProps) {
  const burstRef = useRef<HTMLDivElement>(null)

  return (
    <>
      <div
        aria-hidden
        className={clsx(className, styles.burst)}
        ref={burstRef}
      />
      <EmojiPicker.Root
        aria-label="Frimousse emoji picker"
        className={clsx(
          className,
          "shadow-floaty dark:highlight-invert focusable @container flex flex-col overflow-hidden rounded-[3cqw] bg-white text-gray-950 dark:bg-gray-900 dark:text-gray-50"
        )}
        onEmojiSelect={(emoji) => {
          launchEmojiBurst(burstRef.current, emoji.emoji)
          onEmojiSelect?.(emoji)
        }}
        role="group"
        {...props}
      >
        <div className="relative z-1 mx-[3.5cqw] mt-[3.5cqw]">
          <svg
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-[3cqw] size-[5.5cqw] -translate-y-1/2 text-gray-400"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
            viewBox="0 0 16 16"
          >
            <path d="M7 12.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Zm7 1.5-3-3" />
          </svg>
          <EmojiPicker.Search
            aria-label="Search emoji"
            className="focusable block h-[12cqw] w-full appearance-none rounded-[3cqw] bg-gray-100 pr-[3cqw] pl-[11cqw] text-[max(0.5rem,5cqw)] transition placeholder:text-gray-400 dark:bg-gray-800"
          />
        </div>
        <EmojiPicker.Viewport className="relative min-h-0 flex-1 scrollbar-thin overscroll-contain outline-none">
          <EmojiPicker.Loading className={styles.message} role="status">
            <span className="sr-only">Loading…</span>
            <svg
              aria-hidden
              className="size-[8cqw] animate-spin [animation-duration:750ms]"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.5"
              viewBox="0 0 20 20"
            >
              <path d="M3 10a7 7 0 0 1 7-7" vectorEffect="non-scaling-stroke" />
            </svg>
          </EmojiPicker.Loading>
          <EmojiPicker.Empty className={styles.message}>
            No emoji found.
          </EmojiPicker.Empty>
          <EmojiPicker.List
            className={styles.list}
            components={{ Emoji: EmojiButton }}
          />
        </EmojiPicker.Viewport>
        <div className="flex h-[16cqw] items-center gap-[3.5cqw] border-t border-gray-200/65 pr-[3.5cqw] pl-[4.5cqw] text-[max(0.5rem,4.75cqw)] dark:border-gray-800">
          <EmojiPicker.ActiveEmoji>
            {({ emoji }) => {
              return emoji ? (
                <>
                  <span aria-hidden className={styles.preview}>
                    {emoji.emoji}
                  </span>
                  <span className="truncate text-gray-600 dark:text-gray-300">
                    {emoji.label}
                  </span>
                </>
              ) : (
                <span className="text-gray-450 truncate">Select an emoji…</span>
              )
            }}
          </EmojiPicker.ActiveEmoji>
          <a
            aria-label="Go to Frimousse’s website"
            className="focusable group relative ml-auto grid size-[9cqw] shrink-0 place-items-center rounded-full text-gray-400 transition before:absolute before:inset-[-1.5cqw] focus-visible:ring-[1cqw] dark:text-gray-500"
            href="https://frimousse.liveblocks.io/"
            rel="noreferrer"
            target="_blank"
            title="Go to Frimousse’s website"
          >
            <svg
              className="size-[6.25cqw] transition-opacity group-hover:opacity-60 group-focus:opacity-60"
              fill="none"
              role="presentation"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 16 16"
            >
              <circle cx="8" cy="8" r="6.75" />
              <ellipse cx="8" cy="8" rx="2.75" ry="6.75" />
              <path d="M1.25 8h13.5" />
            </svg>
          </a>
        </div>
      </EmojiPicker.Root>
    </>
  )
}

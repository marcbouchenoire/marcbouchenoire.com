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
  const directions = [-1, -0.65, -0.35, 0.35, 0.65, 1]
  const burst = document.createDocumentFragment()

  for (const size of [0.4, 0.52, 0.64, 0.76, 0.88, 1]) {
    const index = Math.floor(Math.random() * directions.length)
    const [direction] = directions.splice(index, 1)
    const space = direction < 0 ? center : right

    const height = 220 - size * 105 + Math.random() * 82
    const riseDuration = 0.18 + height * 0.0012
    const fallDuration = Math.sqrt((height + bottom) / 1350)
    const duration = riseDuration + fallDuration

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
        y: [0, -height, bottom],
        rotate: [tilt, tilt + spin],
        scale: [0, 1.08, 1, 1]
      },
      {
        delay: (1 - size) * 0.12,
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
          "shadow-floaty dark:highlight-invert @container flex rotate-x-14 -rotate-y-14 rotate-z-6 flex-col overflow-hidden rounded-[3cqw] bg-white text-neutral-950 dark:bg-neutral-900 dark:text-neutral-50"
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
            className="pointer-events-none absolute top-1/2 left-[3cqw] size-[5.5cqw] -translate-y-1/2 text-neutral-400"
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
            className="focusable block h-[12cqw] w-full appearance-none rounded-[3cqw] bg-neutral-100 pr-[3cqw] pl-[11cqw] text-[max(0.5rem,5cqw)] inset-ring inset-ring-black/4 placeholder:text-neutral-400 focus-visible:ring-[1cqw] dark:bg-neutral-800 dark:inset-ring-white/5"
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
        <div className="flex h-[16cqw] items-center gap-[3.5cqw] border-t border-neutral-200/65 px-[5cqw] text-[max(0.5rem,4.75cqw)] font-medium text-neutral-600 dark:border-neutral-800 dark:text-neutral-300">
          <EmojiPicker.ActiveEmoji>
            {({ emoji }) => {
              const preview = emoji ?? {
                emoji: "🫠",
                label: "Select an emoji…"
              }

              return (
                <>
                  <span aria-hidden className={styles.preview}>
                    {preview.emoji}
                  </span>
                  <span className="truncate">{preview.label}</span>
                </>
              )
            }}
          </EmojiPicker.ActiveEmoji>
        </div>
      </EmojiPicker.Root>
    </>
  )
}

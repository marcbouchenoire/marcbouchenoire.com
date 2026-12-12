"use client"

import { clsx } from "clsx"
import {
  type Emoji,
  EmojiPicker,
  type EmojiPickerListEmojiProps,
  type EmojiPickerRootProps
} from "frimousse"
import { useState } from "react"
import styles from "./FrimoussePicker.module.css"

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
  const [selected, setSelected] = useState<Emoji>()

  return (
    <EmojiPicker.Root
      aria-label="Frimousse emoji picker"
      className={clsx(
        className,
        "shadow-floaty dark:highlight-invert @container flex flex-col overflow-hidden rounded-[3cqw] bg-white text-neutral-950 dark:bg-neutral-900 dark:text-neutral-50"
      )}
      onEmojiSelect={(emoji) => {
        setSelected(emoji)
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
        <EmojiPicker.Loading className={styles.message}>
          Loading…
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
            const preview = emoji ??
              selected ?? { emoji: "🫠", label: "Select an emoji…" }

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
  )
}

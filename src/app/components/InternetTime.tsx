"use client"

import { clsx } from "clsx"
import {
  motion,
  useComposedRefs,
  useInView,
  useSpring,
  useTransform
} from "motion/react"
import { type ComponentProps, Fragment, memo, useEffect, useRef } from "react"
import { useInternetTime } from "src/utils/use-internet-time"
import { wrap } from "src/utils/wrap"
import styles from "./InternetTime.module.css"

const STAGGER_DELAY = 100

interface RollingDigitProps {
  value: number
  delay: number
  isInView: boolean
}

const RollingDigit = memo(({ value, delay, isInView }: RollingDigitProps) => {
  const target = useRef(0)
  const position = useSpring(0, { stiffness: 120, damping: 20 })
  const currentDigit = useTransform(position, (position) =>
    wrap(Math.floor(position), 0, 10)
  )
  const nextDigit = useTransform(currentDigit, (digit) => (digit + 1) % 10)
  const progress = useTransform(
    position,
    (position) => position - Math.floor(position)
  )
  const y = useTransform(progress, (progress) => `-${progress}lh`)
  const currentOpacity = useTransform(progress, (progress) => 1 - progress)

  useEffect(() => {
    if (!isInView) {
      target.current = value
      position.jump(value)
      return
    }

    // Keep rolling forward when the digit wraps from 9 to 0.
    const previous = target.current
    const next = previous + wrap(value - previous, 0, 10)

    if (next === previous) {
      return
    }

    function roll() {
      target.current = next
      position.set(next)
    }

    if (delay === 0) {
      roll()
      return
    }

    const timeout = window.setTimeout(roll, delay)
    return () => window.clearTimeout(timeout)
  }, [value, delay, isInView])

  return (
    <span className="relative inline-block h-[1lh] w-[1ch]">
      <motion.span
        className="absolute inline-flex flex-col will-change-transform"
        style={{ y }}
      >
        <motion.span style={{ opacity: currentOpacity }}>
          {currentDigit}
        </motion.span>
        <motion.span style={{ opacity: progress }}>{nextDigit}</motion.span>
      </motion.span>
    </span>
  )
})

/**
 * A rolling timer of the current internet time.
 *
 * @param props - A set of `a` props.
 * @param [props.className] - A list of one or more classes.
 */
export function InternetTime({
  className,
  ref: forwardedRef,
  ...props
}: ComponentProps<"a">) {
  const ref = useRef<HTMLAnchorElement>(null)
  const composedRef = useComposedRefs(ref, forwardedRef)
  const isInView = useInView(ref)
  const time = useInternetTime(isInView)
  const digits = time.replace(".", "").split("")

  return (
    <a
      className={clsx(
        className,
        "focusable inline-flex h-[1.25em] cursor-help items-center rounded-xs font-semibold transition hover:opacity-60"
      )}
      href="https://en.wikipedia.org/wiki/Swatch_Internet_Time"
      ref={composedRef}
      rel="noreferrer"
      target="_blank"
      {...props}
    >
      <span className="font-normal text-gray-400">@</span>
      <span
        className={clsx(
          styles.mask,
          "pointer-events-none relative h-[3lh] translate-y-[0.125lh] leading-none tabular-nums select-none"
        )}
      >
        <span className="absolute top-[1lh] font-medium text-transparent select-text">
          {time}
        </span>
        <span
          aria-hidden
          className="pointer-events-none inline-flex translate-y-[1lh] items-center"
        >
          {digits.map((digit, index) => (
            <Fragment key={index}>
              {index === 3 && (
                <span className="mx-[0.025ch] inline-block h-[1lh]">.</span>
              )}
              <RollingDigit
                delay={(digits.length - index - 1) * STAGGER_DELAY}
                isInView={isInView}
                value={Number(digit)}
              />
            </Fragment>
          ))}
        </span>
      </span>
    </a>
  )
}

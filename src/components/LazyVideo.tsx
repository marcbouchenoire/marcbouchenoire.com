"use client"

import { useComposedRefs, useInView } from "motion/react"
import { type ComponentProps, useEffect, useRef } from "react"

interface LazyVideoProps extends Omit<ComponentProps<"video">, "autoPlay"> {
  autoPlay?: boolean | "in-view"
}

export function LazyVideo({
  autoPlay,
  src,
  children,
  ref: forwardedRef,
  ...props
}: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const composedRef = useComposedRefs(ref, forwardedRef)
  const isNearViewport = useInView(ref, { margin: "120px 0px", once: true })
  const isInView = useInView(ref)
  const videoProps = { loading: "lazy", ...props }

  useEffect(() => {
    const video = ref.current

    if (autoPlay !== "in-view" || !video || !isNearViewport) {
      return
    }

    if (isInView) {
      video.play().catch(() => {
        // Autoplay can be blocked or interrupted by scrolling away.
      })
    } else {
      video.pause()
    }
  }, [autoPlay, isInView, isNearViewport])

  return (
    <video
      {...videoProps}
      autoPlay={autoPlay === "in-view" ? isInView : autoPlay}
      ref={composedRef}
      src={isNearViewport ? src : undefined}
    >
      {isNearViewport ? children : null}
    </video>
  )
}

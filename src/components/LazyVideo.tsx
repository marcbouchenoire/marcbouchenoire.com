"use client"

import { useInView } from "motion/react"
import { type ComponentProps, useImperativeHandle, useRef } from "react"

export function LazyVideo({
  src,
  children,
  ref: forwardedRef,
  ...props
}: ComponentProps<"video">) {
  const ref = useRef<HTMLVideoElement>(null!)
  const isNearViewport = useInView(ref, { margin: "120px 0px", once: true })

  useImperativeHandle(forwardedRef, () => ref.current, [])

  return (
    <video {...props} ref={ref} src={isNearViewport ? src : undefined}>
      {isNearViewport ? children : null}
    </video>
  )
}

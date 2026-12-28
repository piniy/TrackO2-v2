import * as React from "react"
import { cn } from "cn"
import { Progress as ProgressPrimitive } from "radix-ui"

const NativeProgressClasses = "relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted"

export function NativeProgress({ className, ...props }) {
  return <progress data-slot="progress" className={cn(NativeProgressClasses, "block accent-primary", className)} {...props} />
}

function Progress({
  className,
  value,
  ...props
}) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        NativeProgressClasses,
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="size-full flex-1 bg-primary transition-all"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-lg border px-3 py-2 text-base transition-colors outline-none placeholder:opacity-50 focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 md:text-sm",
        className
      )}
      style={{
        background: "rgba(30,41,59,0.8)",
        border: "1px solid rgba(255,255,255,0.15)",
        color: "#e2e8f0",
      }}
      {...props}
    />
  )
}

export { Input }

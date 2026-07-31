import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex w-full min-h-[80px] rounded-lg border px-3 py-2 text-base transition-colors outline-none placeholder:opacity-50 focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm resize-none",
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

export { Textarea }

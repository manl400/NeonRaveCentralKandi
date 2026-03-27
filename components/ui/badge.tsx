import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-purple-600/40 text-purple-200 border-purple-500/30",
        secondary:
          "border-transparent bg-pink-600/30 text-pink-200 border-pink-500/30",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground",
        outline: "text-foreground",
        glow: "border-purple-500/50 bg-purple-500/20 text-purple-200 shadow-[0_0_8px_rgba(168,85,247,0.4)]",
        rare: "border-pink-500/70 bg-pink-500/20 text-pink-200 shadow-[0_0_12px_rgba(236,72,153,0.5)] animate-pulse",
        legendary: "border-yellow-500/70 bg-yellow-500/20 text-yellow-200 shadow-[0_0_16px_rgba(250,204,21,0.6)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }

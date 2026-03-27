"use client"

import { motion } from "framer-motion"

interface ColorBeadsProps {
  colors: string[]
  size?: "sm" | "md" | "lg"
}

const sizeMap = {
  sm: { bead: "w-8 h-8", hex: "text-[9px]" },
  md: { bead: "w-12 h-12", hex: "text-[10px]" },
  lg: { bead: "w-16 h-16 sm:w-20 sm:h-20", hex: "text-[10px] sm:text-xs" },
}

function getGlowStyle(color: string) {
  return {
    backgroundColor: color,
    boxShadow: `0 0 16px 2px ${color}80, 0 0 32px 4px ${color}30, inset 0 30% 50% rgba(255,255,255,0.25)`,
  }
}

export function ColorBeads({ colors, size = "lg" }: ColorBeadsProps) {
  const styles = sizeMap[size]

  return (
    <div className="flex items-end justify-center gap-2 sm:gap-3 flex-wrap">
      {colors.map((color, i) => (
        <motion.div
          key={`${color}-${i}`}
          className="flex flex-col items-center gap-1.5"
          initial={{ opacity: 0, scale: 0, y: -16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            delay: i * 0.08,
            type: "spring",
            stiffness: 500,
            damping: 22,
          }}
        >
          <div
            className={`${styles.bead} rounded-full relative transition-transform duration-200 hover:scale-110 cursor-default`}
            style={getGlowStyle(color)}
          >
            {/* shine highlight */}
            <div className="absolute top-[12%] left-[15%] w-[35%] h-[35%] rounded-full bg-white/30 blur-[2px]" />
          </div>
          <span
            className={`${styles.hex} font-mono text-white/60 tracking-wide`}
          >
            {color.toUpperCase()}
          </span>
        </motion.div>
      ))}
    </div>
  )
}

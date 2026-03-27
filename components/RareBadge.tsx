"use client"

import { motion, AnimatePresence } from "framer-motion"
import type { ComboRarity } from "@/lib/combos"

interface RareBadgeProps {
  rarity: ComboRarity
}

export function RareBadge({ rarity }: RareBadgeProps) {
  if (rarity === "legendary") {
    return (
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        className="flex items-center justify-center"
      >
        <div className="relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-yellow-400/60 bg-yellow-500/10 animate-rare-flash">
          <span className="text-yellow-300 text-xs tracking-widest font-bold uppercase">
            ✦ Legendary Pull ✦
          </span>
          <span className="absolute inset-0 rounded-full bg-yellow-400/5 animate-ping" />
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className="flex items-center justify-center"
    >
      <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-pink-400/60 bg-pink-500/10">
        <span className="text-pink-300 text-xs tracking-widest font-bold uppercase animate-pulse">
          ✦ Rare Pull ✦
        </span>
      </div>
    </motion.div>
  )
}

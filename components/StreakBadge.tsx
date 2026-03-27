"use client"

import { Flame, Zap } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface StreakBadgeProps {
  generationCount: number
  streakDays: number
}

export function StreakBadge({ generationCount, streakDays }: StreakBadgeProps) {
  return (
    <div className="flex items-center justify-center gap-3 flex-wrap">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25"
      >
        <Zap className="w-3.5 h-3.5 text-purple-400" />
        <span className="text-xs text-purple-300 font-medium">
          {generationCount === 0
            ? "First pull incoming"
            : generationCount === 1
              ? "1 combo generated"
              : `${generationCount} combos generated`}
        </span>
      </motion.div>

      <AnimatePresence>
        {streakDays >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/25"
          >
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span className="text-xs text-orange-300 font-medium">
              {streakDays}-day vibe streak
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

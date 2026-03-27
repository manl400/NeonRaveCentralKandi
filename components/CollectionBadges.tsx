"use client"

import { motion } from "framer-motion"
import { familyMeta, type ComboFamily } from "@/lib/combos"

interface CollectionBadgesProps {
  unlockedFamilies: ComboFamily[]
}

const families = Object.keys(familyMeta) as ComboFamily[]

export function CollectionBadges({ unlockedFamilies }: CollectionBadgesProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-[11px] text-purple-400/70 uppercase tracking-widest font-medium">
        Vibes Unlocked
      </p>
      <div className="flex items-center gap-2 flex-wrap justify-center">
        {families.map((family, i) => {
          const meta = familyMeta[family]
          const isUnlocked = unlockedFamilies.includes(family)

          return (
            <motion.div
              key={family}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              title={meta.label}
            >
              <div
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium transition-all duration-300 ${
                  isUnlocked
                    ? "border-purple-400/50 bg-purple-500/15 text-white"
                    : "border-white/10 bg-white/5 text-white/30 grayscale"
                }`}
                style={
                  isUnlocked
                    ? {
                        borderColor: `${meta.color}50`,
                        backgroundColor: `${meta.color}15`,
                        color: meta.color,
                        boxShadow: `0 0 8px ${meta.color}30`,
                      }
                    : {}
                }
              >
                <span>{meta.emoji}</span>
                <span>{meta.label}</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

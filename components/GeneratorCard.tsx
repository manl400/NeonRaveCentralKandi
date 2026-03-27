"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { ColorBeads } from "@/components/ColorBeads"
import { RareBadge } from "@/components/RareBadge"
import { familyMeta, type Combo } from "@/lib/combos"
import { cn } from "@/lib/utils"

interface GeneratorCardProps {
  combo: Combo
  isAnimating: boolean
}

export function GeneratorCard({ combo, isAnimating }: GeneratorCardProps) {
  const meta = familyMeta[combo.family]

  const cardClass = cn(
    "relative w-full max-w-lg mx-auto rounded-3xl p-6 sm:p-8 overflow-hidden",
    "bg-gradient-to-b from-purple-950/60 to-black/80",
    "border backdrop-blur-xl",
    combo.rarity === "legendary"
      ? "border-yellow-500/40 glow-card-legendary"
      : combo.rarity === "rare"
        ? "border-pink-500/40 glow-card-rare"
        : "border-purple-500/20 glow-card"
  )

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={combo.id}
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -8 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={cardClass}
      >
        {/* Ambient glow blob inside card */}
        <div
          className="absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${combo.colors[0]}, transparent)`,
          }}
        />

        {/* Legendary shimmer border */}
        {combo.rarity === "legendary" && (
          <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                background:
                  "linear-gradient(135deg, transparent 40%, rgba(250,204,21,0.3) 50%, transparent 60%)",
                backgroundSize: "200% 200%",
                animation: "shimmer 2s linear infinite",
              }}
            />
          </div>
        )}

        <div className="relative z-10 flex flex-col items-center gap-5 sm:gap-6">
          {/* Rarity badge */}
          {combo.rarity && <RareBadge rarity={combo.rarity} />}

          {/* Combo name */}
          <div className="text-center">
            <motion.h2
              className={cn(
                "font-extrabold tracking-tight leading-none",
                "text-4xl sm:text-5xl",
                combo.rarity === "legendary"
                  ? "shimmer-gold"
                  : combo.rarity === "rare"
                    ? "text-glow-pink text-white"
                    : "text-glow-purple text-white"
              )}
            >
              {combo.name}
            </motion.h2>
          </div>

          {/* Tag pill */}
          <div className="flex items-center gap-2">
            <Badge
              variant={
                combo.rarity === "legendary"
                  ? "legendary"
                  : combo.rarity === "rare"
                    ? "rare"
                    : "glow"
              }
              className="text-xs tracking-wider"
            >
              #{combo.tag}
            </Badge>
            <div
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border"
              style={{
                borderColor: `${meta.color}40`,
                backgroundColor: `${meta.color}15`,
                color: meta.color,
              }}
            >
              <span>{meta.emoji}</span>
              <span>{meta.label}</span>
            </div>
          </div>

          {/* Color beads */}
          <div className="w-full py-2">
            <ColorBeads colors={combo.colors} size="lg" />
          </div>

          {/* Vibe */}
          <p className="text-sm sm:text-base font-semibold text-pink-300 text-center tracking-wide">
            {combo.vibe}
          </p>

          {/* Divider */}
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

          {/* Meaning */}
          <p className="text-sm sm:text-base text-white/70 text-center leading-relaxed max-w-sm">
            {combo.meaning}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

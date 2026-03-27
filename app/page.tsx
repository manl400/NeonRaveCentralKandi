"use client"

import { useState, useEffect, useCallback, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GeneratorCard } from "@/components/GeneratorCard"
import { ShareActions } from "@/components/ShareActions"
import { SavedDrawer } from "@/components/SavedDrawer"
import { CTASection } from "@/components/CTASection"
import { StreakBadge } from "@/components/StreakBadge"
import { CollectionBadges } from "@/components/CollectionBadges"
import { combos, getRandomCombo, getComboById, type Combo, type ComboFamily } from "@/lib/combos"
import { useLocalStorage } from "@/hooks/useLocalStorage"
import { useStreak } from "@/hooks/useStreak"

function KandiApp() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [currentCombo, setCurrentCombo] = useState<Combo>(() => {
    const paramId = searchParams.get("combo")
    if (paramId) {
      const found = getComboById(paramId)
      if (found) return found
    }
    return getRandomCombo()
  })

  const [isAnimating, setIsAnimating] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [savedCombos, setSavedCombos] = useLocalStorage<Combo[]>(
    "nrc_saved",
    []
  )
  const [unlockedFamilies, setUnlockedFamilies] = useLocalStorage<
    ComboFamily[]
  >("nrc_families", [])

  const { streak, recordGeneration } = useStreak()

  // Fire confetti for rare/legendary pulls
  const fireConfetti = useCallback(async (combo: Combo) => {
    if (!combo.rarity) return
    try {
      const confetti = (await import("canvas-confetti")).default
      const colors = combo.colors.filter(
        (c) => c !== "#0A0A0A" && c !== "#050505" && c !== "#111111"
      )
      if (combo.rarity === "legendary") {
        confetti({
          particleCount: 160,
          spread: 80,
          origin: { y: 0.55 },
          colors: colors.length > 0 ? colors : ["#facc15", "#fde047", "#fff"],
          scalar: 1.2,
          ticks: 300,
          gravity: 0.8,
          startVelocity: 45,
        })
        setTimeout(() => {
          confetti({
            particleCount: 80,
            spread: 100,
            origin: { x: 0.1, y: 0.6 },
            colors: ["#facc15", "#fff"],
          })
          confetti({
            particleCount: 80,
            spread: 100,
            origin: { x: 0.9, y: 0.6 },
            colors: ["#facc15", "#fff"],
          })
        }, 300)
      } else {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.55 },
          colors: colors.length > 0 ? colors : ["#ec4899", "#a855f7"],
        })
      }
    } catch {
      // canvas-confetti not available — no-op
    }
  }, [])

  const generate = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)

    setTimeout(() => {
      const next = getRandomCombo(currentCombo.id)
      setCurrentCombo(next)
      recordGeneration()

      // Update URL
      router.replace(`?combo=${next.id}`, { scroll: false })

      // Unlock family
      if (!unlockedFamilies.includes(next.family)) {
        setUnlockedFamilies((prev) => [...prev, next.family])
      }

      // Confetti for rare pulls
      if (next.rarity) {
        fireConfetti(next)
      }

      setIsAnimating(false)
    }, 120)
  }, [
    isAnimating,
    currentCombo.id,
    router,
    unlockedFamilies,
    setUnlockedFamilies,
    fireConfetti,
    recordGeneration,
  ])

  // Unlock initial combo's family on mount
  useEffect(() => {
    if (!unlockedFamilies.includes(currentCombo.family)) {
      setUnlockedFamilies((prev) => [...prev, currentCombo.family])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const isSaved = savedCombos.some((c) => c.id === currentCombo.id)

  const handleSave = () => {
    if (isSaved) {
      setSavedCombos((prev) => prev.filter((c) => c.id !== currentCombo.id))
    } else {
      setSavedCombos((prev) => [currentCombo, ...prev])
    }
  }

  const handleLoad = (combo: Combo) => {
    setCurrentCombo(combo)
    router.replace(`?combo=${combo.id}`, { scroll: false })
  }

  const handleRemoveSaved = (id: string) => {
    setSavedCombos((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <main className="min-h-screen relative overflow-x-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 bg-gradient-to-b from-black via-[#0d0021] to-black pointer-events-none" />
      <div className="fixed inset-0 bg-neon-grid pointer-events-none opacity-60" />

      {/* Ambient orbs */}
      <div className="fixed top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-purple-900/20 blur-[100px] pointer-events-none animate-glow-pulse" />
      <div
        className="fixed bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-pink-900/15 blur-[100px] pointer-events-none animate-glow-pulse"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="relative z-10 flex flex-col items-center px-4 pb-20 pt-8 gap-8 max-w-2xl mx-auto">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-2 text-center"
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="w-8 h-px bg-gradient-to-r from-transparent to-purple-500/60" />
            <span className="text-[10px] text-purple-400/70 uppercase tracking-[0.3em] font-medium">
              Neon Rave Central
            </span>
            <span className="w-8 h-px bg-gradient-to-l from-transparent to-purple-500/60" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight shimmer-text">
            Kandi Combo
            <br />
            Generator
          </h1>
          <p className="text-sm text-purple-300/70 max-w-xs">
            Find your rave vibe. One combo at a time.
          </p>
        </motion.header>

        {/* Streak */}
        <StreakBadge
          generationCount={streak.generationCount}
          streakDays={streak.days}
        />

        {/* Main Generator Card */}
        <div className="w-full">
          <GeneratorCard combo={currentCombo} isAnimating={isAnimating} />
        </div>

        {/* Actions */}
        <ShareActions
          combo={currentCombo}
          isSaved={isSaved}
          onGenerate={generate}
          onSave={handleSave}
          isAnimating={isAnimating}
        />

        {/* Collection Badges */}
        <CollectionBadges unlockedFamilies={unlockedFamilies} />

        {/* Saved combos trigger */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-2 text-purple-400/70 hover:text-purple-200"
          >
            <BookOpen className="w-4 h-4" />
            View saved combos
            {savedCombos.length > 0 && (
              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-pink-500/20 border border-pink-500/30 text-pink-300 text-[10px] font-bold">
                {savedCombos.length}
              </span>
            )}
          </Button>
        </motion.div>

        {/* Divider */}
        <div className="w-full flex items-center gap-3">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
          <span className="text-purple-500/40 text-xs">✦</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
        </div>

        {/* CTA Section */}
        <CTASection />

        {/* Footer */}
        <footer className="text-center text-xs text-purple-500/40 space-y-1 pt-4">
          <p>Made with 💜 for the rave community</p>
          <p>© {new Date().getFullYear()} Neon Rave Central</p>
        </footer>
      </div>

      {/* Saved Drawer */}
      <SavedDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        savedCombos={savedCombos}
        onLoad={handleLoad}
        onRemove={handleRemoveSaved}
      />
    </main>
  )
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="text-purple-400/60 text-sm animate-pulse">
            Loading your vibe...
          </div>
        </div>
      }
    >
      <KandiApp />
    </Suspense>
  )
}

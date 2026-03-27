"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Sparkles,
  Copy,
  Download,
  Link2,
  Heart,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { buildCaption, buildChallenge, buildComboText, downloadShareCard } from "@/lib/utils"
import type { Combo } from "@/lib/combos"

interface ShareActionsProps {
  combo: Combo
  isSaved: boolean
  onGenerate: () => void
  onSave: () => void
  isAnimating: boolean
}

export function ShareActions({
  combo,
  isSaved,
  onGenerate,
  onSave,
  isAnimating,
}: ShareActionsProps) {
  const { toast } = useToast()
  const [isDownloading, setIsDownloading] = useState(false)

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast({
        title: label,
        description: "Copied to clipboard ✓",
      })
    } catch {
      toast({
        title: "Copy failed",
        description: "Please try again",
        variant: "destructive",
      })
    }
  }

  const handleCopyCombo = () => {
    copyToClipboard(buildComboText(combo), "Combo copied!")
  }

  const handleDownload = async () => {
    setIsDownloading(true)
    try {
      await downloadShareCard(combo)
      toast({
        title: "Image downloaded!",
        description: "Ready to share on IG 📸",
      })
    } catch {
      toast({
        title: "Download failed",
        description: "Please try again",
        variant: "destructive",
      })
    } finally {
      setIsDownloading(false)
    }
  }

  const handleCopyLink = () => {
    const url = `${window.location.origin}?combo=${combo.id}`
    copyToClipboard(url, "Link copied!")
  }

  const handleChallenge = () => {
    const url = `${window.location.origin}?combo=${combo.id}`
    const text = buildChallenge(combo, url)
    copyToClipboard(text, "Challenge copied! Send it 💫")
  }

  const handleCopyCaption = () => {
    copyToClipboard(buildCaption(combo), "Caption copied!")
  }

  return (
    <div className="flex flex-col gap-3 w-full max-w-lg mx-auto">
      {/* Primary CTA */}
      <motion.div whileTap={{ scale: 0.97 }}>
        <Button
          onClick={onGenerate}
          disabled={isAnimating}
          variant="default"
          size="xl"
          className="w-full text-base font-bold bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 hover:from-purple-500 hover:via-fuchsia-500 hover:to-pink-500 shadow-[0_4px_30px_rgba(168,85,247,0.4)] hover:shadow-[0_4px_40px_rgba(168,85,247,0.6)] transition-all duration-300"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          {isAnimating ? "Generating..." : "Generate Combo"}
        </Button>
      </motion.div>

      {/* Save + Copy row */}
      <div className="grid grid-cols-2 gap-2.5">
        <motion.div whileTap={{ scale: 0.95 }}>
          <Button
            onClick={onSave}
            variant="outline"
            className={`w-full gap-2 transition-all duration-300 ${
              isSaved
                ? "border-pink-500/50 bg-pink-500/15 text-pink-300 hover:bg-pink-500/20"
                : "border-purple-500/30 hover:border-pink-500/40"
            }`}
          >
            <Heart
              className={`w-4 h-4 transition-all duration-200 ${isSaved ? "fill-pink-400 text-pink-400 scale-110" : ""}`}
            />
            {isSaved ? "Saved" : "Save"}
          </Button>
        </motion.div>
        <motion.div whileTap={{ scale: 0.95 }}>
          <Button
            onClick={handleCopyCombo}
            variant="secondary"
            className="w-full gap-2"
          >
            <Copy className="w-4 h-4" />
            Copy Combo
          </Button>
        </motion.div>
      </div>

      {/* Download + Link row */}
      <div className="grid grid-cols-2 gap-2.5">
        <motion.div whileTap={{ scale: 0.95 }}>
          <Button
            onClick={handleDownload}
            disabled={isDownloading}
            variant="secondary"
            className="w-full gap-2"
          >
            <Download className="w-4 h-4" />
            {isDownloading ? "Saving..." : "Download Image"}
          </Button>
        </motion.div>
        <motion.div whileTap={{ scale: 0.95 }}>
          <Button
            onClick={handleCopyLink}
            variant="secondary"
            className="w-full gap-2"
          >
            <Link2 className="w-4 h-4" />
            Copy Link
          </Button>
        </motion.div>
      </div>

      {/* Friend Challenge */}
      <motion.div whileTap={{ scale: 0.97 }}>
        <Button
          onClick={handleChallenge}
          variant="outline"
          className="w-full gap-2 border-purple-500/25 hover:border-pink-400/40 text-purple-300 hover:text-pink-300"
        >
          <Users className="w-4 h-4" />
          Challenge a Friend 💫
        </Button>
      </motion.div>

      {/* IG Caption copy */}
      <button
        onClick={handleCopyCaption}
        className="text-xs text-purple-400/60 hover:text-purple-300 transition-colors duration-200 underline underline-offset-4 text-center"
      >
        Copy IG caption →
      </button>
    </div>
  )
}

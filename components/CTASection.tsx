"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Instagram, Mail, CheckCircle2, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/components/ui/use-toast"
import { useLocalStorage } from "@/hooks/useLocalStorage"

export function CTASection() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useLocalStorage("nrc_subscribed", false)
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !email.includes("@")) return

    setSubmitting(true)
    // Simulate async (no backend yet)
    setTimeout(() => {
      setSubscribed(true)
      setSubmitting(false)
      toast({
        title: "You're on the list! 🎉",
        description: "First dibs on drops, kandi inspo, and events. Welcome.",
      })
    }, 600)
  }

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col gap-4">
      {/* Instagram */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl border border-purple-500/20 bg-gradient-to-r from-purple-950/40 to-pink-950/30 p-5"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shrink-0">
              <Instagram className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white leading-tight">
                Love this vibe?
              </p>
              <p className="text-xs text-purple-300/80 mt-0.5">
                Follow @neonravecentral for kandi inspo, rave fits, and drops.
              </p>
            </div>
          </div>
          <Button
            asChild
            variant="default"
            size="sm"
            className="shrink-0 bg-gradient-to-r from-purple-600 to-pink-600 text-xs"
          >
            <a
              href="https://www.instagram.com/neonravecentral"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5"
            >
              Follow
              <ExternalLink className="w-3 h-3" />
            </a>
          </Button>
        </div>
      </motion.div>

      {/* Newsletter */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl border border-purple-500/20 bg-purple-950/20 p-5"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-purple-600/30 border border-purple-500/30 flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5 text-purple-300" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white leading-tight">
              Join the NRC newsletter
            </p>
            <p className="text-xs text-purple-300/80 mt-0.5">
              First dibs on drops, kandi inspo, and events.
            </p>
          </div>
        </div>

        {subscribed ? (
          <div className="flex items-center gap-2 py-2 px-3 rounded-xl bg-green-500/10 border border-green-500/25">
            <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
            <span className="text-sm text-green-300">
              You&apos;re on the list. Welcome to the vibe.
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 text-sm"
            />
            <Button
              type="submit"
              size="sm"
              disabled={submitting || !email.trim()}
              className="shrink-0 bg-gradient-to-r from-purple-600 to-pink-600"
            >
              {submitting ? "..." : "Join"}
            </Button>
          </form>
        )}
      </motion.div>
    </div>
  )
}

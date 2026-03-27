"use client"

import { Heart, Trash2, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ColorBeads } from "@/components/ColorBeads"
import { Badge } from "@/components/ui/badge"
import type { Combo } from "@/lib/combos"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface SavedDrawerProps {
  open: boolean
  onClose: () => void
  savedCombos: Combo[]
  onLoad: (combo: Combo) => void
  onRemove: (id: string) => void
}

export function SavedDrawer({
  open,
  onClose,
  savedCombos,
  onLoad,
  onRemove,
}: SavedDrawerProps) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-md max-h-[85vh] overflow-hidden flex flex-col p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-purple-500/20">
          <DialogTitle className="flex items-center gap-2 text-white">
            <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
            Saved Combos
            {savedCombos.length > 0 && (
              <span className="ml-auto text-sm font-normal text-purple-400">
                {savedCombos.length} saved
              </span>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4">
          {savedCombos.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
              <div className="w-14 h-14 rounded-full bg-purple-500/10 flex items-center justify-center">
                <Heart className="w-7 h-7 text-purple-400/50" />
              </div>
              <p className="text-purple-300/70 text-sm">No saved combos yet.</p>
              <p className="text-purple-400/40 text-xs">
                Hit the heart button to save your favorites.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <AnimatePresence initial={false}>
                {savedCombos.map((combo) => (
                  <motion.div
                    key={combo.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="rounded-2xl border border-purple-500/20 bg-purple-950/30 p-4 flex flex-col gap-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-bold text-white text-base leading-tight">
                            {combo.name}
                          </p>
                          <p className="text-xs text-purple-300/70 mt-0.5">
                            {combo.vibe}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {combo.rarity && (
                            <Badge
                              variant={
                                combo.rarity === "legendary"
                                  ? "legendary"
                                  : "rare"
                              }
                              className="text-[10px] py-0"
                            >
                              {combo.rarity}
                            </Badge>
                          )}
                          <button
                            onClick={() => onRemove(combo.id)}
                            className="p-1.5 rounded-lg hover:bg-red-500/15 text-red-400/60 hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <ColorBeads colors={combo.colors} size="sm" />

                      <Button
                        onClick={() => {
                          onLoad(combo)
                          onClose()
                        }}
                        variant="outline"
                        size="sm"
                        className="w-full text-xs"
                      >
                        Load this combo
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

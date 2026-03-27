"use client"

import { useState, useEffect, useCallback } from "react"

interface StreakData {
  days: number
  lastDate: string
  generationCount: number
  sessionCount: number
  lastSessionDate: string
}

const DEFAULT_STREAK: StreakData = {
  days: 0,
  lastDate: "",
  generationCount: 0,
  sessionCount: 0,
  lastSessionDate: "",
}

function todayStr(): string {
  return new Date().toISOString().split("T")[0]
}

function yesterdayStr(): string {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().split("T")[0]
}

export function useStreak() {
  const [streak, setStreak] = useState<StreakData>(DEFAULT_STREAK)

  useEffect(() => {
    try {
      const raw = localStorage.getItem("nrc_streak")
      if (raw) {
        const parsed: StreakData = JSON.parse(raw)

        // Check if we need to reset streak (more than 1 day gap)
        const today = todayStr()
        const yesterday = yesterdayStr()
        let days = parsed.days

        if (parsed.lastDate === today) {
          // same day, keep streak
        } else if (parsed.lastDate === yesterday) {
          // streak continues — will be incremented on next generation
        } else if (parsed.lastDate && parsed.lastDate < yesterday) {
          // streak broken
          days = 0
        }

        // Track session
        let sessionCount = parsed.sessionCount
        let lastSessionDate = parsed.lastSessionDate
        if (lastSessionDate !== today) {
          sessionCount += 1
          lastSessionDate = today
        }

        const updated = { ...parsed, days, sessionCount, lastSessionDate }
        setStreak(updated)
        localStorage.setItem("nrc_streak", JSON.stringify(updated))
      } else {
        const today = todayStr()
        const initial: StreakData = {
          ...DEFAULT_STREAK,
          sessionCount: 1,
          lastSessionDate: today,
        }
        setStreak(initial)
        localStorage.setItem("nrc_streak", JSON.stringify(initial))
      }
    } catch {
      // ignore
    }
  }, [])

  const recordGeneration = useCallback(() => {
    const today = todayStr()
    const yesterday = yesterdayStr()

    setStreak((prev) => {
      let days = prev.days

      if (prev.lastDate === "") {
        days = 1
      } else if (prev.lastDate === yesterday) {
        days = prev.days + 1
      } else if (prev.lastDate === today) {
        days = prev.days // already counted today
      } else {
        days = 1 // streak broken, restart
      }

      const updated: StreakData = {
        ...prev,
        days,
        lastDate: today,
        generationCount: prev.generationCount + 1,
      }

      try {
        localStorage.setItem("nrc_streak", JSON.stringify(updated))
      } catch {
        // ignore
      }

      return updated
    })
  }, [])

  return { streak, recordGeneration }
}

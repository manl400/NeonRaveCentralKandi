import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Combo } from "./combos"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ── Canvas Share Card ────────────────────────────────────────────────────────

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(" ")
  let line = ""
  let currentY = y

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " "
    const metrics = ctx.measureText(testLine)
    const testWidth = metrics.width

    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY)
      line = words[n] + " "
      currentY += lineHeight
    } else {
      line = testLine
    }
  }
  ctx.fillText(line.trim(), x, currentY)
  return currentY
}

export async function downloadShareCard(combo: Combo): Promise<void> {
  const size = 1080
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")
  if (!ctx) return

  // ── Background ─────────────────────────────────────────
  const bg = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size * 0.8)
  bg.addColorStop(0, "#0d0021")
  bg.addColorStop(0.5, "#050010")
  bg.addColorStop(1, "#000000")
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, size, size)

  // ── Glow orbs ──────────────────────────────────────────
  const orb1 = ctx.createRadialGradient(200, 200, 0, 200, 200, 300)
  orb1.addColorStop(0, "rgba(168,85,247,0.15)")
  orb1.addColorStop(1, "transparent")
  ctx.fillStyle = orb1
  ctx.fillRect(0, 0, size, size)

  const orb2 = ctx.createRadialGradient(900, 900, 0, 900, 900, 300)
  orb2.addColorStop(0, "rgba(236,72,153,0.12)")
  orb2.addColorStop(1, "transparent")
  ctx.fillStyle = orb2
  ctx.fillRect(0, 0, size, size)

  // ── Border ─────────────────────────────────────────────
  ctx.beginPath()
  ctx.roundRect(30, 30, size - 60, size - 60, 40)
  const borderColor =
    combo.rarity === "legendary"
      ? "rgba(250,204,21,0.6)"
      : combo.rarity === "rare"
        ? "rgba(236,72,153,0.6)"
        : "rgba(168,85,247,0.4)"
  ctx.strokeStyle = borderColor
  ctx.lineWidth = 2
  ctx.stroke()

  // ── Brand ──────────────────────────────────────────────
  ctx.textAlign = "center"
  ctx.font = "600 28px Arial, sans-serif"
  ctx.fillStyle = "rgba(168,85,247,0.9)"
  ctx.letterSpacing = "4px"
  ctx.fillText("NEON RAVE CENTRAL", size / 2, 110)

  // divider line
  ctx.beginPath()
  ctx.moveTo(size / 2 - 120, 130)
  ctx.lineTo(size / 2 + 120, 130)
  ctx.strokeStyle = "rgba(168,85,247,0.3)"
  ctx.lineWidth = 1
  ctx.stroke()

  // ── Rarity badge ───────────────────────────────────────
  if (combo.rarity) {
    const badgeText = combo.rarity === "legendary" ? "✦ LEGENDARY ✦" : "✦ RARE PULL ✦"
    ctx.font = "700 22px Arial, sans-serif"
    ctx.fillStyle =
      combo.rarity === "legendary" ? "#facc15" : "#ec4899"
    ctx.shadowColor = combo.rarity === "legendary" ? "#facc15" : "#ec4899"
    ctx.shadowBlur = 20
    ctx.fillText(badgeText, size / 2, 175)
    ctx.shadowBlur = 0
  }

  // ── Combo name ─────────────────────────────────────────
  const nameY = combo.rarity ? 280 : 240
  ctx.font = `700 ${combo.name.length > 14 ? "64" : "76"}px Arial, sans-serif`
  ctx.fillStyle = "#ffffff"
  ctx.shadowColor = "rgba(168,85,247,0.5)"
  ctx.shadowBlur = 30
  ctx.fillText(combo.name, size / 2, nameY)
  ctx.shadowBlur = 0

  // ── Beads ──────────────────────────────────────────────
  const beadCount = combo.colors.length
  const beadRadius = 68
  const gapBetween = 24
  const totalWidth = beadCount * (beadRadius * 2) + (beadCount - 1) * gapBetween
  const startX = (size - totalWidth) / 2 + beadRadius
  const beadY = nameY + 160

  combo.colors.forEach((color, i) => {
    const cx = startX + i * (beadRadius * 2 + gapBetween)

    // outer glow
    const rgb = hexToRgb(color)
    if (rgb) {
      const glowGrad = ctx.createRadialGradient(cx, beadY, 0, cx, beadY, beadRadius + 30)
      glowGrad.addColorStop(0, `rgba(${rgb.r},${rgb.g},${rgb.b},0.4)`)
      glowGrad.addColorStop(1, "transparent")
      ctx.fillStyle = glowGrad
      ctx.beginPath()
      ctx.arc(cx, beadY, beadRadius + 30, 0, Math.PI * 2)
      ctx.fill()
    }

    // bead fill
    ctx.beginPath()
    ctx.arc(cx, beadY, beadRadius, 0, Math.PI * 2)
    ctx.fillStyle = color
    ctx.fill()

    // bead shine
    const shine = ctx.createRadialGradient(
      cx - beadRadius * 0.3,
      beadY - beadRadius * 0.3,
      0,
      cx,
      beadY,
      beadRadius
    )
    shine.addColorStop(0, "rgba(255,255,255,0.3)")
    shine.addColorStop(0.5, "rgba(255,255,255,0.05)")
    shine.addColorStop(1, "rgba(0,0,0,0.2)")
    ctx.beginPath()
    ctx.arc(cx, beadY, beadRadius, 0, Math.PI * 2)
    ctx.fillStyle = shine
    ctx.fill()

    // hex label
    ctx.font = "500 17px 'Courier New', monospace"
    ctx.fillStyle = "rgba(255,255,255,0.7)"
    ctx.shadowBlur = 0
    ctx.fillText(color.toUpperCase(), cx, beadY + beadRadius + 28)
  })

  // ── Vibe ───────────────────────────────────────────────
  const vibeY = beadY + beadRadius + 80
  ctx.font = "600 26px Arial, sans-serif"
  ctx.fillStyle = "rgba(236,72,153,0.95)"
  ctx.fillText(combo.vibe, size / 2, vibeY)

  // ── Tag ────────────────────────────────────────────────
  ctx.font = "500 22px Arial, sans-serif"
  ctx.fillStyle = "rgba(168,85,247,0.8)"
  ctx.fillText(`#${combo.tag}`, size / 2, vibeY + 42)

  // ── Meaning ────────────────────────────────────────────
  ctx.font = "400 23px Arial, sans-serif"
  ctx.fillStyle = "rgba(255,255,255,0.75)"
  wrapText(ctx, `"${combo.meaning}"`, size / 2, vibeY + 102, 820, 38)

  // ── Bottom divider + watermark ─────────────────────────
  ctx.beginPath()
  ctx.moveTo(size / 2 - 80, size - 120)
  ctx.lineTo(size / 2 + 80, size - 120)
  ctx.strokeStyle = "rgba(168,85,247,0.3)"
  ctx.lineWidth = 1
  ctx.stroke()

  ctx.font = "600 24px Arial, sans-serif"
  ctx.fillStyle = "rgba(168,85,247,0.7)"
  ctx.fillText("@neonravecentral", size / 2, size - 80)

  // ── Trigger download ───────────────────────────────────
  const link = document.createElement("a")
  link.download = `${combo.name.toLowerCase().replace(/\s+/g, "-")}-kandi.png`
  link.href = canvas.toDataURL("image/png", 1.0)
  link.click()
}

// ── Caption helpers ──────────────────────────────────────────────────────────

export function buildCaption(combo: Combo): string {
  return `I got "${combo.name}" from Neon Rave Central ✨💖\n\n${combo.vibe}\n\n#kandi #rave #${combo.tag} #neonravecentral #plur #festivalfashion`
}

export function buildChallenge(combo: Combo, url: string): string {
  return `I got "${combo.name}" — go generate yours 💫\n${url}`
}

export function buildComboText(combo: Combo): string {
  return `${combo.name} | ${combo.vibe}\nColors: ${combo.colors.join(", ")}\n"${combo.meaning}"\n\nvia Neon Rave Central`
}

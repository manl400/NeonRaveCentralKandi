export type ComboRarity = "common" | "rare" | "legendary"
export type ComboFamily = "cyber" | "forest" | "bass" | "dreamy" | "flirty" | "desi"

export interface Combo {
  id: string
  name: string
  colors: string[]
  vibe: string
  meaning: string
  tag: string
  rarity?: ComboRarity
  family: ComboFamily
}

export const combos: Combo[] = [
  // ── CYBER ──────────────────────────────────────────────────────────────────
  {
    id: "circuit-crush",
    name: "Circuit Crush",
    colors: ["#00F5FF", "#0066FF", "#39FF14", "#FFFFFF", "#0D0D0D"],
    vibe: "Electric · Fast · Unapologetic",
    meaning: "You live for the drop. This combo belongs to the ones who chase the beat all night.",
    tag: "CyberRave",
    family: "cyber",
  },
  {
    id: "glitch-queen",
    name: "Glitch Queen",
    colors: ["#FF0090", "#9D00FF", "#00FFFF", "#0A0A0A", "#F0F0F0"],
    vibe: "Chaotic · Magnetic · Fierce",
    meaning: "The matrix can't contain you. Equal parts beautiful and unstoppable.",
    tag: "GlitchCore",
    family: "cyber",
  },
  {
    id: "chrome-hearts",
    name: "Chrome Hearts",
    colors: ["#C0C0C0", "#F5F5F5", "#0066FF", "#111111", "#7F7F7F"],
    vibe: "Cool · Minimal · Futuristic",
    meaning: "Silver and silence. You don't need color to be the loudest in the room.",
    tag: "ChromePunk",
    family: "cyber",
  },
  {
    id: "neon-pulse",
    name: "Neon Pulse",
    colors: ["#39FF14", "#0D0D0D", "#00BFFF", "#FFFFFF", "#FFFF00"],
    vibe: "High-energy · Sharp · Alive",
    meaning: "The kind of kandi that glows so hard it shows up on security cameras.",
    tag: "NeonCore",
    family: "cyber",
  },
  {
    id: "digital-rave",
    name: "Digital Rave",
    colors: ["#8B00FF", "#0044FF", "#00FFFF", "#FF00FF", "#FFFFFF"],
    vibe: "Trippy · Immersive · Connected",
    meaning: "You blur the line between the virtual and the real. Born to be seen on the dance floor.",
    tag: "DigitalVibes",
    family: "cyber",
  },

  // ── FOREST ─────────────────────────────────────────────────────────────────
  {
    id: "moss-witch",
    name: "Moss Witch",
    colors: ["#2D5A27", "#8B4513", "#FFD700", "#F5F0E8", "#1B4332"],
    vibe: "Ancient · Grounded · Mystical",
    meaning: "Deep roots, wild magic. You draw power from the earth and give it back as art.",
    tag: "ForestMagic",
    family: "forest",
  },
  {
    id: "fern-magic",
    name: "Fern Magic",
    colors: ["#98FF98", "#7D9B76", "#1B4332", "#FFF8F0", "#FFD700"],
    vibe: "Fresh · Healing · Radiant",
    meaning: "Morning dew and mountain air. This combo heals everyone you trade with.",
    tag: "FernCore",
    family: "forest",
  },
  {
    id: "mushroom-trip",
    name: "Mushroom Trip",
    colors: ["#8B6BB1", "#8B6914", "#F5F5DC", "#9DC183", "#FFB6C1"],
    vibe: "Soft · Psychedelic · Wandering",
    meaning: "A gentle journey through forest floors and dream fields. Trust the vibe.",
    tag: "ShroomVibes",
    family: "forest",
  },
  {
    id: "wild-bloom",
    name: "Wild Bloom",
    colors: ["#FF69B4", "#3CB371", "#FFD700", "#FFF8F0", "#E6E6FA"],
    vibe: "Free · Blooming · Untamed",
    meaning: "Wildflowers growing through concrete. Beauty that no one planted and no one can stop.",
    tag: "WildFlower",
    family: "forest",
  },

  // ── BASS ───────────────────────────────────────────────────────────────────
  {
    id: "bass-drop",
    name: "Bass Drop",
    colors: ["#0A0A0A", "#CC0000", "#FF6B00", "#2D0066", "#FFD700"],
    vibe: "Raw · Intense · Underground",
    meaning: "Named after that moment when the music stops and your whole body waits. Then ignites.",
    tag: "BassHead",
    family: "bass",
  },
  {
    id: "dark-rave",
    name: "Dark Rave",
    colors: ["#0A0A0A", "#4B0082", "#00BFFF", "#FFFFFF", "#00FFFF"],
    vibe: "Deep · Hypnotic · Limitless",
    meaning: "The back room. The real heads. Where the music doesn't stop until sunrise.",
    tag: "DarkRoom",
    family: "bass",
  },
  {
    id: "subwoofer",
    name: "Subwoofer",
    colors: ["#0A0A0A", "#FF6B00", "#CC0000", "#3D1C00", "#FFD700"],
    vibe: "Heavy · Unstoppable · Low",
    meaning: "You feel it before you hear it. The kind of bass that rearranges your molecules.",
    tag: "SubFreq",
    family: "bass",
  },
  {
    id: "underground",
    name: "Underground",
    colors: ["#0A0A0A", "#8B0000", "#4B0082", "#C0C0C0", "#F5F5F5"],
    vibe: "Secret · Raw · Authentic",
    meaning: "No Instagram, no influencers. Just the music, the people, and the kandi on your wrist.",
    tag: "NoFlash",
    family: "bass",
  },

  // ── DREAMY ─────────────────────────────────────────────────────────────────
  {
    id: "cloud-nine",
    name: "Cloud Nine",
    colors: ["#E6E0FF", "#FFB6C1", "#FFFFFF", "#87CEEB", "#DDA0DD"],
    vibe: "Soft · Blissful · Floating",
    meaning: "Weightless and warm. This one goes to the girl who closes her eyes and just drifts.",
    tag: "CloudCore",
    family: "dreamy",
  },
  {
    id: "sugar-rush",
    name: "Sugar Rush",
    colors: ["#FF69B4", "#98FF98", "#E6E0FF", "#FFFFFF", "#FFFACD"],
    vibe: "Sweet · Bubbly · Unstoppable",
    meaning: "Cotton candy dreams and neon carousels. Pure serotonin in bead form.",
    tag: "SugarHigh",
    family: "dreamy",
  },
  {
    id: "stardust",
    name: "Stardust",
    colors: ["#9B4DCA", "#FF69B4", "#FFD700", "#FFFFFF", "#E6E0FF"],
    vibe: "Celestial · Rare · Glowing",
    meaning: "You were made from supernovas. Wear this and remind everyone else of it.",
    tag: "StarBorn",
    family: "dreamy",
  },
  {
    id: "bubble-pop",
    name: "Bubble Pop",
    colors: ["#FF69B4", "#87CEEB", "#98FF98", "#FFD700", "#FFFFFF"],
    vibe: "Playful · Bright · Joyful",
    meaning: "Life is too short for boring kandi. Pop off, make noise, collect everything.",
    tag: "BubbleVibes",
    family: "dreamy",
  },
  {
    id: "angel-core",
    name: "Angel Core",
    colors: ["#FFFFFF", "#FFB6C1", "#FFD700", "#E6E0FF", "#FFF8F0"],
    vibe: "Pure · Luminous · Sacred",
    meaning: "Not innocent. Just divine. The kind of energy that makes people feel safe.",
    tag: "AngelDust",
    family: "dreamy",
  },

  // ── FLIRTY ─────────────────────────────────────────────────────────────────
  {
    id: "heartbreaker",
    name: "Heartbreaker",
    colors: ["#FF1493", "#CC0000", "#FFD700", "#0A0A0A", "#FFFFFF"],
    vibe: "Bold · Magnetic · Unafraid",
    meaning: "You didn't come to make friends. You came to make memories. Different thing.",
    tag: "Heartbreaker",
    family: "flirty",
  },
  {
    id: "cherry-bomb",
    name: "Cherry Bomb",
    colors: ["#CC0000", "#FF69B4", "#FFFFFF", "#FFD700", "#0A0A0A"],
    vibe: "Explosive · Sweet · Dangerous",
    meaning: "Sweet at first glance. Detonates on contact. You've been warned.",
    tag: "CherryBomb",
    family: "flirty",
  },
  {
    id: "lip-gloss",
    name: "Lip Gloss",
    colors: ["#FF69B4", "#FF7F50", "#FFD700", "#FFF8F0", "#C0392B"],
    vibe: "Glossy · Warm · Irresistible",
    meaning: "You wake up like this. The vibe isn't a mood — it's a lifestyle.",
    tag: "GlossVibes",
    family: "flirty",
  },
  {
    id: "xoxo",
    name: "XOXO",
    colors: ["#CC0000", "#FF69B4", "#FFFFFF", "#0A0A0A", "#FFD700"],
    vibe: "Romantic · Playful · Iconic",
    meaning: "Trade this one with someone you want to see again at the next show.",
    tag: "XOXO",
    family: "flirty",
  },
  {
    id: "flame-babe",
    name: "Flame Babe",
    colors: ["#FF6B00", "#CC0000", "#FF1493", "#FFD700", "#FFFFFF"],
    vibe: "Fiery · Sensual · On Fire",
    meaning: "You don't follow the heat — you are the heat. Entire rooms rotate around you.",
    tag: "FlameBabe",
    family: "flirty",
  },

  // ── DESI ───────────────────────────────────────────────────────────────────
  {
    id: "bollywood-nights",
    name: "Bollywood Nights",
    colors: ["#FFD700", "#4B0082", "#CC0000", "#228B22", "#FF8C00"],
    vibe: "Rich · Cinematic · Electric",
    meaning: "From the dance floor to the world stage. Every bead tells a story that spans generations.",
    tag: "BollywoodVibes",
    family: "desi",
  },
  {
    id: "mehndi-magic",
    name: "Mehndi Magic",
    colors: ["#FFD700", "#8B4513", "#8B0000", "#228B22", "#FFF8F0"],
    vibe: "Earthy · Intentional · Rooted",
    meaning: "Applied with love, worn with pride. This combo carries blessings in every bead.",
    tag: "MehndiArt",
    family: "desi",
  },
  {
    id: "devi-vibes",
    name: "Devi Vibes",
    colors: ["#CC0000", "#FFD700", "#4B0082", "#FF8C00", "#FFF8F0"],
    vibe: "Divine · Powerful · Untouchable",
    meaning: "Named for the goddess energy that walks into a room and changes its frequency.",
    tag: "DeviEnergy",
    family: "desi",
  },
  {
    id: "festival-glow",
    name: "Festival Glow",
    colors: ["#FFD700", "#CC0000", "#228B22", "#FF8C00", "#FF69B4"],
    vibe: "Joyful · Loud · Celebratory",
    meaning: "Holi, Navratri, Diwali — every festival that taught you joy is stitched into this combo.",
    tag: "FestivalMode",
    family: "desi",
  },
  {
    id: "rangoli-dreams",
    name: "Rangoli Dreams",
    colors: ["#FF1493", "#4169E1", "#FFD700", "#FF8C00", "#9ACD32"],
    vibe: "Artful · Vibrant · Soulful",
    meaning: "Patterns drawn from memory, colors chosen by heart. Art that lives on your wrist.",
    tag: "RangoliCore",
    family: "desi",
  },

  // ── RARE ───────────────────────────────────────────────────────────────────
  {
    id: "cosmic-drift",
    name: "Cosmic Drift",
    colors: ["#1A1A3E", "#6B2D8B", "#FFD700", "#FF6EB4", "#F8F8FF"],
    vibe: "Ethereal · Infinite · Transcendent",
    meaning: "You've drifted past the edge of the galaxy. This combo chooses its wearer — not the other way around.",
    tag: "CosmicPull",
    rarity: "rare",
    family: "dreamy",
  },
  {
    id: "phoenix-fire",
    name: "Phoenix Fire",
    colors: ["#FF4500", "#8B0000", "#FFD700", "#0A0A0A", "#FFA500"],
    vibe: "Reborn · Unstoppable · Rising",
    meaning: "Every time you've been knocked down, you came back brighter. This combo remembers that.",
    tag: "PhoenixRising",
    rarity: "rare",
    family: "bass",
  },
  {
    id: "aurora-code",
    name: "Aurora Code",
    colors: ["#00FF87", "#0D98BA", "#FF6EB4", "#E6E0FF", "#FFFFFF"],
    vibe: "Shifting · Alive · Otherworldly",
    meaning: "Northern lights in kandi form. A rare alignment of colors that only happens for the lucky few.",
    tag: "AuroraRave",
    rarity: "rare",
    family: "cyber",
  },

  // ── LEGENDARY ──────────────────────────────────────────────────────────────
  {
    id: "moonbeam",
    name: "Moonbeam",
    colors: ["#F8F8FF", "#C0C0C0", "#ADD8E6", "#FFB6C1", "#FFD700"],
    vibe: "Luminous · Sacred · Once in a lifetime",
    meaning: "The rarest pull. Moonbeam only finds the ones who were born to glow. You are that person.",
    tag: "LunarRare",
    rarity: "legendary",
    family: "dreamy",
  },
  {
    id: "void-walker",
    name: "Void Walker",
    colors: ["#050505", "#2D0066", "#F0F0F0", "#00BFFF", "#4A4A4A"],
    vibe: "Dark · Sovereign · Inevitable",
    meaning: "You move through the crowd and the crowd parts. Legendary status doesn't ask for permission.",
    tag: "VoidCore",
    rarity: "legendary",
    family: "bass",
  },
]

export function getRandomCombo(currentId?: string): Combo {
  const legendary = combos.filter((c) => c.rarity === "legendary")
  const rare = combos.filter((c) => c.rarity === "rare")
  const common = combos.filter((c) => !c.rarity || c.rarity === "common")

  const roll = Math.random() * 100
  let pool: Combo[]

  if (roll < 3 && legendary.length > 0) {
    pool = legendary
  } else if (roll < 13 && rare.length > 0) {
    pool = rare
  } else {
    pool = common
  }

  const filtered = currentId ? pool.filter((c) => c.id !== currentId) : pool
  const candidates = filtered.length > 0 ? filtered : pool

  return candidates[Math.floor(Math.random() * candidates.length)]
}

export function getComboById(id: string): Combo | undefined {
  return combos.find((c) => c.id === id)
}

export const familyMeta: Record<
  ComboFamily,
  { label: string; emoji: string; color: string }
> = {
  cyber: { label: "Cyber", emoji: "⚡", color: "#00F5FF" },
  forest: { label: "Forest", emoji: "🌿", color: "#39FF14" },
  bass: { label: "Bass", emoji: "🔊", color: "#FF6B00" },
  dreamy: { label: "Dreamy", emoji: "☁️", color: "#E6E0FF" },
  flirty: { label: "Flirty", emoji: "💋", color: "#FF1493" },
  desi: { label: "Desi", emoji: "✨", color: "#FFD700" },
}

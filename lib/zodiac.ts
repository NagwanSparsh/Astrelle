export type ZodiacElement = "Fire" | "Earth" | "Air" | "Water"
export type ZodiacModality = "Cardinal" | "Fixed" | "Mutable"

export type ZodiacSign = {
  name: string
  slug: string
  symbol: string
  dates: string
  element: ZodiacElement
  modality: ZodiacModality
  rulingPlanet: string
  tagline: string
  overview: string
  strengths: string[]
  growthEdges: string[]
  compatibleSigns: string[]
}

export const ZODIAC_SIGNS: ZodiacSign[] = [
  {
    name: "Aries",
    slug: "aries",
    symbol: "♈",
    dates: "Mar 21 – Apr 19",
    element: "Fire",
    modality: "Cardinal",
    rulingPlanet: "Mars",
    tagline: "The pioneer who leads with courage and fire.",
    overview:
      "Aries opens the zodiac wheel with raw momentum. Ruled by Mars, this sign moves first, speaks plainly, and meets life head-on. Aries energy is brave, competitive, and refreshingly direct — always ready to start something new.",
    strengths: ["Bold initiative", "Honest conviction", "Infectious enthusiasm"],
    growthEdges: ["Patience under pressure", "Listening before acting", "Sustaining long projects"],
    compatibleSigns: ["leo", "sagittarius", "gemini", "aquarius"],
  },
  {
    name: "Taurus",
    slug: "taurus",
    symbol: "♉",
    dates: "Apr 20 – May 20",
    element: "Earth",
    modality: "Fixed",
    rulingPlanet: "Venus",
    tagline: "The builder who roots life in beauty and stability.",
    overview:
      "Taurus seeks what lasts. Venus lends a love of comfort, craft, and sensory pleasure, while earthy fixed energy keeps Taurus loyal and unhurried. This sign creates security through consistency and appreciates the tangible rewards of steady effort.",
    strengths: ["Reliability", "Sensory appreciation", "Quiet determination"],
    growthEdges: ["Flexibility when plans shift", "Letting go of control", "Embracing necessary change"],
    compatibleSigns: ["virgo", "capricorn", "cancer", "pisces"],
  },
  {
    name: "Gemini",
    slug: "gemini",
    symbol: "♊",
    dates: "May 21 – Jun 20",
    element: "Air",
    modality: "Mutable",
    rulingPlanet: "Mercury",
    tagline: "The messenger who connects ideas, people, and possibilities.",
    overview:
      "Gemini thrives on curiosity. Mercury sharpens the mind, making this sign witty, adaptable, and endlessly interested in what's next. Gemini energy gathers information, asks questions, and weaves connections others might miss.",
    strengths: ["Quick wit", "Social agility", "Mental versatility"],
    growthEdges: ["Following through", "Depth over breadth", "Staying present in one moment"],
    compatibleSigns: ["libra", "aquarius", "aries", "leo"],
  },
  {
    name: "Cancer",
    slug: "cancer",
    symbol: "♋",
    dates: "Jun 21 – Jul 22",
    element: "Water",
    modality: "Cardinal",
    rulingPlanet: "Moon",
    tagline: "The nurturer who protects what matters most.",
    overview:
      "Cancer feels deeply and remembers faithfully. Ruled by the Moon, this sign moves with the tides of emotion, instinct, and memory. Cancer energy builds sanctuary — for themselves and for the people they love.",
    strengths: ["Emotional intelligence", "Fierce loyalty", "Intuitive care"],
    growthEdges: ["Setting healthy boundaries", "Sharing needs openly", "Releasing old hurts"],
    compatibleSigns: ["scorpio", "pisces", "taurus", "virgo"],
  },
  {
    name: "Leo",
    slug: "leo",
    symbol: "♌",
    dates: "Jul 23 – Aug 22",
    element: "Fire",
    modality: "Fixed",
    rulingPlanet: "Sun",
    tagline: "The radiant heart who inspires through warmth and presence.",
    overview:
      "Leo shines by nature. The Sun at the center lends confidence, creativity, and a generous spirit. Leo energy wants to express authentically, celebrate life boldly, and lift others with genuine warmth.",
    strengths: ["Creative confidence", "Generous leadership", "Magnetic charisma"],
    growthEdges: ["Sharing the spotlight", "Receiving feedback gracefully", "Leading with humility"],
    compatibleSigns: ["aries", "sagittarius", "gemini", "libra"],
  },
  {
    name: "Virgo",
    slug: "virgo",
    symbol: "♍",
    dates: "Aug 23 – Sep 22",
    element: "Earth",
    modality: "Mutable",
    rulingPlanet: "Mercury",
    tagline: "The craftsperson who refines life through care and precision.",
    overview:
      "Virgo sees what can be improved and knows how to make it better. Mercury brings analytical clarity, while mutable earth grounds that insight in practical service. Virgo energy heals through attention, order, and thoughtful detail.",
    strengths: ["Discerning mind", "Helpful precision", "Devoted service"],
    growthEdges: ["Self-compassion", "Trusting imperfection", "Rest without guilt"],
    compatibleSigns: ["taurus", "capricorn", "cancer", "scorpio"],
  },
  {
    name: "Libra",
    slug: "libra",
    symbol: "♎",
    dates: "Sep 23 – Oct 22",
    element: "Air",
    modality: "Cardinal",
    rulingPlanet: "Venus",
    tagline: "The diplomat who seeks harmony, beauty, and fair exchange.",
    overview:
      "Libra weighs every side before choosing balance. Venus adds grace, aesthetics, and a longing for connection. Libra energy brings people together, softens conflict, and designs relationships with care.",
    strengths: ["Social grace", "Fair-mindedness", "Aesthetic sensitivity"],
    growthEdges: ["Deciding without overthinking", "Honoring personal needs", "Facing conflict directly"],
    compatibleSigns: ["gemini", "aquarius", "leo", "sagittarius"],
  },
  {
    name: "Scorpio",
    slug: "scorpio",
    symbol: "♏",
    dates: "Oct 23 – Nov 21",
    element: "Water",
    modality: "Fixed",
    rulingPlanet: "Pluto",
    tagline: "The alchemist who transforms through depth and truth.",
    overview:
      "Scorpio does not skim the surface. Pluto intensifies this sign's focus on power, mystery, and rebirth. Scorpio energy commits fully, senses what is hidden, and emerges stronger from every transformation.",
    strengths: ["Emotional depth", "Strategic focus", "Resilient loyalty"],
    growthEdges: ["Letting trust unfold gradually", "Releasing control", "Softening guardedness"],
    compatibleSigns: ["cancer", "pisces", "virgo", "capricorn"],
  },
  {
    name: "Sagittarius",
    slug: "sagittarius",
    symbol: "♐",
    dates: "Nov 22 – Dec 21",
    element: "Fire",
    modality: "Mutable",
    rulingPlanet: "Jupiter",
    tagline: "The explorer who expands life through faith and adventure.",
    overview:
      "Sagittarius looks toward the horizon. Jupiter magnifies optimism, philosophy, and the hunger for meaning. Sagittarius energy seeks freedom, truth, and experiences that widen the map of the world.",
    strengths: ["Visionary optimism", "Honest perspective", "Adventurous spirit"],
    growthEdges: ["Staying with details", "Considering others' pace", "Grounding big promises"],
    compatibleSigns: ["aries", "leo", "libra", "aquarius"],
  },
  {
    name: "Capricorn",
    slug: "capricorn",
    symbol: "♑",
    dates: "Dec 22 – Jan 19",
    element: "Earth",
    modality: "Cardinal",
    rulingPlanet: "Saturn",
    tagline: "The strategist who climbs with discipline and long vision.",
    overview:
      "Capricorn builds for the long run. Saturn instills structure, responsibility, and respect for time. Capricorn energy turns ambition into legacy through patience, mastery, and unwavering standards.",
    strengths: ["Strategic discipline", "Enduring ambition", "Practical wisdom"],
    growthEdges: ["Allowing rest and play", "Asking for support", "Valuing progress over perfection"],
    compatibleSigns: ["taurus", "virgo", "scorpio", "pisces"],
  },
  {
    name: "Aquarius",
    slug: "aquarius",
    symbol: "♒",
    dates: "Jan 20 – Feb 18",
    element: "Air",
    modality: "Fixed",
    rulingPlanet: "Uranus",
    tagline: "The visionary who reimagines the future for everyone.",
    overview:
      "Aquarius thinks beyond the present moment. Uranus sparks originality, rebellion, and humanitarian ideals. Aquarius energy innovates with purpose, values community, and refuses to accept limits that no longer serve.",
    strengths: ["Original thinking", "Humanitarian vision", "Independent spirit"],
    growthEdges: ["Emotional availability", "Staying connected in intimacy", "Honoring tradition when useful"],
    compatibleSigns: ["gemini", "libra", "aries", "sagittarius"],
  },
  {
    name: "Pisces",
    slug: "pisces",
    symbol: "♓",
    dates: "Feb 19 – Mar 20",
    element: "Water",
    modality: "Mutable",
    rulingPlanet: "Neptune",
    tagline: "The dreamer who dissolves boundaries through compassion and imagination.",
    overview:
      "Pisces feels the whole ocean at once. Neptune softens edges between self and other, reality and dream. Pisces energy heals through empathy, art, and spiritual sensitivity — always sensing what words cannot say.",
    strengths: ["Deep empathy", "Creative imagination", "Spiritual openness"],
    growthEdges: ["Grounding in daily life", "Protecting personal energy", "Clear communication of limits"],
    compatibleSigns: ["cancer", "scorpio", "taurus", "capricorn"],
  },
]

export function getAllSignSlugs(): string[] {
  return ZODIAC_SIGNS.map((sign) => sign.slug)
}

export function getSignBySlug(slug: string): ZodiacSign | undefined {
  return ZODIAC_SIGNS.find((sign) => sign.slug === slug.toLowerCase())
}

export function getAdjacentSigns(slug: string): {
  previous: ZodiacSign
  next: ZodiacSign
} {
  const index = ZODIAC_SIGNS.findIndex((sign) => sign.slug === slug.toLowerCase())
  const total = ZODIAC_SIGNS.length
  const previous = ZODIAC_SIGNS[(index - 1 + total) % total]
  const next = ZODIAC_SIGNS[(index + 1) % total]
  return { previous, next }
}

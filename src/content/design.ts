import ironwood from "./tokens/ironwood.json";

const { color, modes } = ironwood;

export const colourways = [
  { id: "ironwood", name: "Ironwood", description: "Charcoal · silver", finish: "Vertical pinstripe with a hairline inset." },
  { id: "verdure", name: "Verdure", description: "Forest · gold", finish: "A crossweave with a piped edge." },
  { id: "prairie", name: "Prairie Skink", description: "Twill · Brass", finish: "A diagonal weave with a brass inset." },
] as const;

export const colourRoles = [
  { name: "Ground", purpose: "Page background", ironwood: ["Ink", modes.dark.background], verdure: ["Parchment", "#F2EDDF", "--parchment"], prairie: ["Stripe cream", "#F4E9CF"] },
  { name: "Reading surface", purpose: "Flat panels and cards", ironwood: ["Graphite", modes.dark.surface], verdure: ["Linen", "#FAF7EF", "--linen"], prairie: ["Natural muslin", "#FAF5EB"] },
  { name: "Emblem cloth", purpose: "Badge ground", ironwood: ["Graphite", color.graphite], verdure: ["Forest", "#304E41", "--forest"], prairie: ["Umber", "#2B1D14"] },
  { name: "Subject", purpose: "Emblems and illustration", ironwood: ["Silver", color.silver], verdure: ["Sage", "#A7B298", "--sage"], prairie: ["Stripe cream", "#F4E9CF"] },
  { name: "Rule", purpose: "Quiet divisions", ironwood: ["Iron", modes.dark.border], verdure: ["Parchment edge", "#CEC5B2", "--rule"], prairie: ["Sand seam", "#D7C5A1"] },
  { name: "Text", purpose: "Working copy", ironwood: ["Platinum", modes.dark.text], verdure: ["Ink", "#263E35", "--ink"], prairie: ["Umber", "#2B1D14"] },
  { name: "Muted text", purpose: "Labels and captions", ironwood: ["Pewter", modes.dark.textMuted], verdure: ["Muted ink", "#5B685C", "--ink-muted"], prairie: ["Bark", "#6E4C2E"] },
  { name: "Hardware", purpose: "Insets and fine details", ironwood: ["Pewter", color.pewter], verdure: ["Antique gold", "#AD915B", "--gold"], prairie: ["Aged brass", "#B99658"] },
  { name: "On state", purpose: "Active indicators", ironwood: ["Gold", color.gold], verdure: ["Antique gold", "#AD915B", "--gold"], prairie: ["Prairie gold", "#F0BC4E"] },
  { name: "Lining", purpose: "Links, focus and selection", ironwood: ["Rose", modes.dark.accent], verdure: ["Madder", "#8A5149", "--madder"], prairie: ["Ember", "#C57A60"] },
  { name: "Lining on light", purpose: "Accent for light surfaces", ironwood: ["Deep rose", modes.light.accent], verdure: ["Madder", "#8A5149", "--madder"], prairie: ["Fired clay", "#9D4332"] },
  { name: "Secondary art", purpose: "Illustration detail", ironwood: ["Sand", color.sand], verdure: ["Slate blue", "#536C73", "--slate"], prairie: ["Juvenile blue", "#3B8EE0"] },
] as const;

export const principles = [
  ["Material", "A fine weave, felt at the edges. Reading surfaces stay flat."],
  ["Finishing", "Piping, a seam or a hairline inset gives each piece a finished edge."],
  ["Accents", "A little metal for detail. A warm lining for moments of emphasis."],
  ["Restraint", "Two to four muted colors, one subject and room around it."],
  ["Motifs", "Drawn as though woven or engraved."],
  ["Expression", "Follow the system platform standards above all else. Implementations should feel native."],
] as const;

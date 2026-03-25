export type Character = {
  id: string;
  name: string;
  type: string;
  species: string;
  color: string;
  glowColor: string;
  emoji: string;
  image: string;
  personality: string;
  ability: string;
  traits: string[];
  backstory: string;
};

export const characters: Character[] = [
  {
    id: "lumie",
    name: "Lumie",
    type: "Glowling",
    species: "Dragon-Firefly",
    color: "#f5c842",
    glowColor: "rgba(245,200,66,0.4)",
    emoji: "🐉✨",
    image: "/images/lumie.png",
    personality:
      "Curious and brave, Lumie is always the first to explore a new feeling. When excited, Lumie glows golden from snout to tail — lighting up the whole Glowwood.",
    ability:
      "Emotion Glow: Lumie's scales shimmer in different hues depending on feelings — gold for joy, amber for curiosity, and soft white for wonder.",
    traits: [
      "Loves asking questions",
      "Never gives up on a friend",
      "Gets wiggly when excited",
      "Collects feelings like treasures",
      "Always shares the last glow-berry",
    ],
    backstory:
      "Lumie was hatched from a lantern-shell egg on the Night of a Thousand Sparks. From the very first breath, Lumie could feel everyone's feelings like warm sunbeams — and knew that helping others understand their emotions was the greatest adventure of all.",
  },
  {
    id: "nixie",
    name: "Nixie",
    type: "Tidesprite",
    species: "Aquatic Sprite",
    color: "#d4b8e0",
    glowColor: "rgba(212,184,224,0.4)",
    emoji: "🧚‍♀️💧",
    image: "/images/nixie.png",
    personality:
      "Calm and gentle, Nixie moves like water — always finding the smoothest path. When peaceful, Nixie shimmers with opal iridescence, turning still ponds into dancing rainbows.",
    ability:
      "Ripple Calm: Nixie can sense when the waters of someone's heart are stormy, and with a gentle touch, helps them find their still, quiet center.",
    traits: [
      "Speaks in soft, flowing words",
      "Loves rainy days and puddle-jumping",
      "Collects smooth stones for worry-holding",
      "Can breathe underwater for hours",
      "Makes the best calming teas from moonflowers",
    ],
    backstory:
      "Nixie was born in the Tidepools of the Hush, where the ocean meets the forest in a magical meeting place. The other sprites say Nixie carries a piece of the deep ocean's patience — enough to share with any child who feels overwhelmed by the world's big waves.",
  },
  {
    id: "bramble",
    name: "Bramble",
    type: "Thornling",
    species: "Hedgehog-Tree Spirit",
    color: "#4ecdc4",
    glowColor: "rgba(78,205,196,0.4)",
    emoji: "🦔🌿",
    image: "/images/bramble.png",
    personality:
      "Cozy and grounded, Bramble is the friend who always knows the right thing to say when you need comfort. Rustles softly when feeling warm and safe, like leaves in a gentle breeze.",
    ability:
      "Root & Rest: Bramble's tree-spirit roots can reach deep into the earth to find calm and courage, sharing it through a warm, steadying embrace.",
    traits: [
      "Gives the coziest hugs",
      "Knows every hiding spot in the Glowwood",
      "Keeps a gratitude journal made of pressed leaves",
      "Braver than they look",
      "Makes blanket forts out of giant mushrooms",
    ],
    backstory:
      "Bramble grew from an acorn that fell during the Great Storm, taking root in the heart of the Glowwood where ancient trees remember everything. Half hedgehog, half tree spirit, Bramble learned early that being small doesn't mean being timid — and that the bravest thing you can do is let yourself be comforted.",
  },
];

export function getCharacterById(id: string): Character | undefined {
  return characters.find((c) => c.id === id);
}

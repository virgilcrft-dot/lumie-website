import Image from "next/image";
import Link from "next/link";
import { type Character } from "@/lib/characters";

interface CharacterCardProps {
  character: Character;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  return (
    <div
      className="rounded-2xl p-8 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1"
      style={{
        backgroundColor: "rgba(255,255,255,0.03)",
        border: `1px solid ${character.color}33`,
        boxShadow: `0 0 40px ${character.glowColor}, inset 0 1px 0 rgba(255,255,255,0.05)`,
      }}
    >
      {/* Character art */}
      <div
        className="w-36 h-36 rounded-full flex items-center justify-center mb-6 overflow-hidden relative"
        style={{
          backgroundColor: `${character.color}15`,
          border: `2px solid ${character.color}40`,
          boxShadow: `0 0 30px ${character.glowColor}`,
        }}
      >
        <Image
          src={character.image}
          alt={character.name}
          width={144}
          height={144}
          className="object-cover w-full h-full"
          style={{ objectPosition: "top center" }}
        />
      </div>

      {/* Type badge */}
      <span
        className="text-xs font-medium px-3 py-1 rounded-full mb-3 uppercase tracking-widest"
        style={{
          backgroundColor: `${character.color}20`,
          color: character.color,
          fontFamily: "var(--font-inter)",
          border: `1px solid ${character.color}40`,
        }}
      >
        {character.type}
      </span>

      {/* Name */}
      <h3
        className="text-2xl mb-1"
        style={{
          fontFamily: "var(--font-nunito)",
          fontWeight: 800,
          color: character.color,
        }}
      >
        {character.name}
      </h3>

      {/* Species */}
      <p
        className="text-xs mb-4"
        style={{
          color: "rgba(240,240,240,0.4)",
          fontFamily: "var(--font-inter)",
        }}
      >
        {character.species}
      </p>

      {/* Personality */}
      <p
        className="text-sm leading-relaxed"
        style={{
          color: "rgba(240,240,240,0.7)",
          fontFamily: "var(--font-inter)",
        }}
      >
        {character.personality.length > 120
          ? character.personality.slice(0, 120) + "…"
          : character.personality}
      </p>

      <Link
        href="/characters"
        className="mt-6 px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200"
        style={{
          backgroundColor: `${character.color}20`,
          color: character.color,
          border: `1px solid ${character.color}40`,
          fontFamily: "var(--font-nunito)",
          fontWeight: 700,
        }}
      >
        Meet {character.name}
      </Link>
    </div>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { characters } from "@/lib/characters";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function CharactersPage() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ backgroundColor: "#0d1117", minHeight: "100vh" }}>
      {/* Hero */}
      <section
        className="py-24 px-6 text-center relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0d1117 0%, #1a1f2e 60%, #0d1117 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(180,142,232,0.1), transparent 70%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto">
          {/* Character trio thumbnails */}
          <div className="flex items-end justify-center gap-4 mb-6">
            {characters.map((char) => (
              <div
                key={char.id}
                className="rounded-full overflow-hidden relative"
                style={{
                  width: 72,
                  height: 72,
                  border: `2px solid ${char.color}50`,
                  boxShadow: `0 0 20px ${char.glowColor}`,
                }}
              >
                <Image src={char.image} alt={char.name} width={72} height={72} className="object-cover w-full h-full" style={{ objectPosition: "top center" }} />
              </div>
            ))}
          </div>
          <h1
            className="text-5xl sm:text-6xl mt-2 mb-4"
            style={{
              fontFamily: "var(--font-nunito)",
              fontWeight: 800,
              color: "#f0f0f0",
            }}
          >
            Meet the Glowwood
          </h1>
          <p
            className="text-xl max-w-2xl mx-auto"
            style={{
              color: "rgba(240,240,240,0.6)",
              fontFamily: "var(--font-inter)",
            }}
          >
            Deep in the magical Glowwood forest, three extraordinary friends help children understand the language of feelings.
          </p>
        </div>
      </section>

      {/* Characters */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        {characters.map((char, idx) => (
          <div
            key={char.id}
            className="mb-12 rounded-2xl overflow-hidden"
            style={{
              backgroundColor: "rgba(255,255,255,0.02)",
              border: `1px solid ${char.color}30`,
              boxShadow: `0 0 40px ${char.glowColor}`,
            }}
          >
            {/* Character header */}
            <div
              className={`flex flex-col ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-0`}
            >
              {/* Art area */}
              <div
                className="md:w-72 flex-shrink-0 h-72 flex items-center justify-center relative"
                style={{
                  background:
                    idx === 0
                      ? "linear-gradient(135deg, #1a1500, #3d2f00)"
                      : idx === 1
                      ? "linear-gradient(135deg, #0a1a1f, #0f2d38)"
                      : "linear-gradient(135deg, #0a1a0a, #1a3a1a)",
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: `radial-gradient(ellipse at center, ${char.color}20, transparent 70%)`,
                  }}
                />
                <Image
                  src={char.image}
                  alt={char.name}
                  width={288}
                  height={288}
                  className="relative z-10 w-full h-full object-cover"
                  style={{
                    objectPosition: "top center",
                    filter: `drop-shadow(0 0 20px ${char.color}60)`,
                  }}
                />
              </div>

              {/* Info area */}
              <div className="flex-1 p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div>
                    <span
                      className="text-xs font-medium px-3 py-1 rounded-full uppercase tracking-widest"
                      style={{
                        backgroundColor: `${char.color}20`,
                        color: char.color,
                        border: `1px solid ${char.color}40`,
                        fontFamily: "var(--font-inter)",
                      }}
                    >
                      {char.type}
                    </span>
                    <h2
                      className="text-4xl mt-2"
                      style={{
                        fontFamily: "var(--font-nunito)",
                        fontWeight: 800,
                        color: char.color,
                      }}
                    >
                      {char.name}
                    </h2>
                    <p
                      className="text-sm mt-1"
                      style={{
                        color: "rgba(240,240,240,0.4)",
                        fontFamily: "var(--font-inter)",
                      }}
                    >
                      {char.species}
                    </p>
                  </div>
                </div>

                <p
                  className="text-base leading-relaxed mb-5"
                  style={{
                    color: "rgba(240,240,240,0.75)",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  {char.personality}
                </p>

                {/* Special ability box */}
                <div
                  className="rounded-xl p-4 mb-5"
                  style={{
                    backgroundColor: `${char.color}10`,
                    border: `1px solid ${char.color}30`,
                  }}
                >
                  <p
                    className="text-xs uppercase tracking-widest mb-2"
                    style={{ color: char.color, fontFamily: "var(--font-inter)" }}
                  >
                    ✦ Special Ability
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: "rgba(240,240,240,0.7)",
                      fontFamily: "var(--font-inter)",
                    }}
                  >
                    {char.ability}
                  </p>
                </div>

                {/* Expandable section */}
                <button
                  onClick={() => toggle(char.id)}
                  className="flex items-center gap-2 text-sm font-medium transition-colors duration-200"
                  style={{
                    color: char.color,
                    fontFamily: "var(--font-nunito)",
                    fontWeight: 700,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  {expanded[char.id] ? (
                    <>
                      <ChevronUp size={16} />
                      Hide {char.name}&apos;s story
                    </>
                  ) : (
                    <>
                      <ChevronDown size={16} />
                      Get to know {char.name}
                    </>
                  )}
                </button>

                {expanded[char.id] && (
                  <div className="mt-5 space-y-4">
                    {/* Backstory */}
                    <div
                      className="rounded-xl p-4"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <p
                        className="text-xs uppercase tracking-widest mb-2"
                        style={{
                          color: "rgba(240,240,240,0.4)",
                          fontFamily: "var(--font-inter)",
                        }}
                      >
                        Origin Story
                      </p>
                      <p
                        className="text-sm leading-relaxed"
                        style={{
                          color: "rgba(240,240,240,0.65)",
                          fontFamily: "var(--font-inter)",
                        }}
                      >
                        {char.backstory}
                      </p>
                    </div>

                    {/* Traits */}
                    <div>
                      <p
                        className="text-xs uppercase tracking-widest mb-3"
                        style={{
                          color: "rgba(240,240,240,0.4)",
                          fontFamily: "var(--font-inter)",
                        }}
                      >
                        Personality Traits
                      </p>
                      <ul className="space-y-2">
                        {char.traits.map((trait) => (
                          <li
                            key={trait}
                            className="text-sm flex items-center gap-2"
                            style={{
                              color: "rgba(240,240,240,0.65)",
                              fontFamily: "var(--font-inter)",
                            }}
                          >
                            <span style={{ color: char.color }}>✦</span>
                            {trait}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="py-16 px-6 text-center">
        <div className="max-w-lg mx-auto">
          <h3
            className="text-3xl mb-4"
            style={{
              fontFamily: "var(--font-nunito)",
              fontWeight: 800,
              color: "#f0f0f0",
            }}
          >
            Ready to explore feelings?
          </h3>
          <p
            className="mb-8"
            style={{ color: "rgba(240,240,240,0.55)", fontFamily: "var(--font-inter)" }}
          >
            Each character has their own activity bundle, designed to help kids connect with their emotions in a magical way.
          </p>
          <Link
            href="/shop"
            className="px-8 py-4 rounded-2xl text-base font-medium inline-block transition-all duration-200"
            style={{
              backgroundColor: "#f5c842",
              color: "#0d1117",
              fontFamily: "var(--font-nunito)",
              fontWeight: 800,
              boxShadow: "0 0 30px rgba(245,200,66,0.3)",
            }}
          >
            Shop Activity Bundles →
          </Link>
        </div>
      </section>
    </div>
  );
}

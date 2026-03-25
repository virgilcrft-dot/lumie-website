"use client";

import { useState } from "react";
import { Send } from "lucide-react";

interface EmailSignupProps {
  source?: string;
}

export default function EmailSignup({ source = "website" }: EmailSignupProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/email-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });

      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-6">
        <div className="text-5xl mb-4">✨</div>
        <h3
          className="text-2xl mb-2"
          style={{
            fontFamily: "var(--font-nunito)",
            fontWeight: 800,
            color: "#f5c842",
          }}
        >
          You&apos;re on the list!
        </h3>
        <p style={{ color: "rgba(240,240,240,0.65)", fontFamily: "var(--font-inter)" }}>
          Look for a little sparkle in your inbox soon. 🌟
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        required
        className="flex-1 px-5 py-3 rounded-2xl text-sm outline-none transition-all duration-200"
        style={{
          backgroundColor: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          color: "#f0f0f0",
          fontFamily: "var(--font-inter)",
        }}
        onFocus={(e) =>
          (e.currentTarget.style.borderColor = "rgba(78,205,196,0.5)")
        }
        onBlur={(e) =>
          (e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)")
        }
        disabled={status === "loading"}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="px-6 py-3 rounded-2xl text-sm font-medium flex items-center gap-2 transition-all duration-200"
        style={{
          backgroundColor: "#f5c842",
          color: "#0d1117",
          fontFamily: "var(--font-nunito)",
          fontWeight: 700,
          opacity: status === "loading" ? 0.7 : 1,
        }}
      >
        <Send size={16} />
        {status === "loading" ? "Sending…" : "Join the Glowwood"}
      </button>

      {status === "error" && (
        <p
          className="text-xs mt-2 text-center sm:col-span-2"
          style={{ color: "#f87171", fontFamily: "var(--font-inter)" }}
        >
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}

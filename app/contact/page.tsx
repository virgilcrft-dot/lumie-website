"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 18px",
    borderRadius: "16px",
    backgroundColor: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.12)",
    color: "#f0f0f0",
    fontSize: "14px",
    fontFamily: "var(--font-inter)",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <div style={{ backgroundColor: "#0d1117", minHeight: "100vh" }}>
      {/* Header */}
      <section
        className="py-20 px-6 text-center relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0d1117 0%, #1a1f2e 60%, #0d1117 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, rgba(78,205,196,0.08), transparent 70%)",
          }}
        />
        <div className="relative max-w-2xl mx-auto">
          <div className="text-5xl mb-4">💌</div>
          <h1
            className="text-5xl sm:text-6xl mt-2 mb-4"
            style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#f0f0f0" }}
          >
            Say hello
          </h1>
          <p
            className="text-lg"
            style={{ color: "rgba(240,240,240,0.6)", fontFamily: "var(--font-inter)" }}
          >
            Have a question about our bundles, want to collaborate, or just want to share how your little one is doing with their feelings? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 px-6 max-w-2xl mx-auto">
        {status === "success" ? (
          <div
            className="rounded-2xl p-12 text-center"
            style={{
              backgroundColor: "rgba(78,205,196,0.08)",
              border: "1px solid rgba(78,205,196,0.25)",
            }}
          >
            <div className="text-6xl mb-4">✨</div>
            <h2
              className="text-3xl mb-3"
              style={{ fontFamily: "var(--font-nunito)", fontWeight: 800, color: "#4ecdc4" }}
            >
              Message received!
            </h2>
            <p style={{ color: "rgba(240,240,240,0.65)", fontFamily: "var(--font-inter)" }}>
              Thank you for reaching out. We&apos;ll get back to you as soon as we can — with sparkles, of course. 🌟
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-6 px-6 py-3 rounded-xl text-sm font-medium"
              style={{
                backgroundColor: "rgba(78,205,196,0.15)",
                color: "#4ecdc4",
                border: "1px solid rgba(78,205,196,0.3)",
                fontFamily: "var(--font-nunito)",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div
              className="rounded-2xl p-8"
              style={{
                backgroundColor: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {/* Name field */}
              <div className="mb-5">
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "rgba(240,240,240,0.7)", fontFamily: "var(--font-inter)" }}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="E.g. Luna or Dad or Ms. Maple"
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(78,205,196,0.5)")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")
                  }
                />
              </div>

              {/* Email field */}
              <div className="mb-5">
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "rgba(240,240,240,0.7)", fontFamily: "var(--font-inter)" }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(78,205,196,0.5)")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")
                  }
                />
              </div>

              {/* Message field */}
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "rgba(240,240,240,0.7)", fontFamily: "var(--font-inter)" }}
                >
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us what&apos;s on your mind..."
                  style={{ ...inputStyle, resize: "vertical", minHeight: "140px" }}
                  onFocus={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(78,205,196,0.5)")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")
                  }
                />
              </div>
            </div>

            {status === "error" && (
              <p
                className="text-sm"
                style={{ color: "#f87171", fontFamily: "var(--font-inter)" }}
              >
                Oops! Something went wrong. Please try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-4 rounded-2xl text-base font-medium flex items-center justify-center gap-3 transition-all duration-200"
              style={{
                backgroundColor: status === "loading" ? "rgba(245,200,66,0.6)" : "#f5c842",
                color: "#0d1117",
                fontFamily: "var(--font-nunito)",
                fontWeight: 800,
                cursor: status === "loading" ? "not-allowed" : "pointer",
                boxShadow: status === "loading" ? "none" : "0 0 25px rgba(245,200,66,0.25)",
              }}
            >
              <Send size={18} />
              {status === "loading" ? "Sending…" : "Send Message ✨"}
            </button>
          </form>
        )}
      </section>

      {/* Additional contact info */}
      <section className="pb-20 px-6 max-w-2xl mx-auto">
        <div className="text-center">
          <p
            className="text-sm"
            style={{ color: "rgba(240,240,240,0.4)", fontFamily: "var(--font-inter)" }}
          >
            You can also find us on{" "}
            <a
              href="https://instagram.com/heylumie"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#4ecdc4" }}
            >
              Instagram
            </a>{" "}
            or{" "}
            <a
              href="https://tiktok.com/@heylumie"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#4ecdc4" }}
            >
              TikTok
            </a>
            . We love seeing your kids use the activities!
          </p>
        </div>
      </section>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  Send,
  AlertCircle,
  Phone,
  MapPin,
  Radio,
} from "lucide-react";
import { useState } from "react";
import { PROFILE_DATA } from "@/data/portfolioData";
import { useGame } from "@/components/game/GameContext";

export function Contact() {
  const { mode, awardXp } = useGame();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setErrorMessage("");

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const formspreeUrl = process.env.NEXT_PUBLIC_FORMSPREE_URL;

    if (!formspreeUrl || formspreeUrl.includes("your_id_here")) {
      // Fallback to direct mailto so visitors are never blocked
      const subject = encodeURIComponent(String(data.subject || "Portfolio Inquiry"));
      const body = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
      );
      window.location.href = `mailto:${PROFILE_DATA.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      awardXp("comms:sent", 30, "Transmission Dispatched!");
      return;
    }

    try {
      const response = await fetch(formspreeUrl, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        setStatus("sent");
        form.reset();
        awardXp("comms:sent", 30, "Transmission Dispatched!");
      } else {
        const result = await response.json();
        setStatus("error");
        setErrorMessage(
          result.error || "Failed to send message. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error. Feel free to email jevontcg@gmail.com directly."
      );
    }
  };

  return (
    <section id="contact" className="py-24 bg-background border-t border-border/50">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Contact &amp; Inquiries
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2 mb-3">
            Let&apos;s Build Scalable Systems Together
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Open to roles and consulting engagements in Digital Project Management, Systems Analysis, Business Analysis, and Operational Platform Delivery.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="space-y-6"
          >
            <div className="rounded-2xl border border-white/10 bg-[#101634]/85 p-6 space-y-5">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Radio className="h-4 w-4 text-cyan-400" />
                Direct Channels
              </h3>

              <a
                href={`mailto:${PROFILE_DATA.email}`}
                onClick={() => awardXp("comms:email", 15, "Opened Direct Email")}
                className="flex items-center group"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center mr-4 group-hover:bg-cyan-500 transition-colors">
                  <Mail className="h-4 w-4 text-cyan-300 group-hover:text-slate-950" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Email</div>
                  <span className="text-sm font-medium text-slate-200 group-hover:text-cyan-300 transition-colors">
                    {PROFILE_DATA.email}
                  </span>
                </div>
              </a>

              <a
                href={PROFILE_DATA.phoneHref}
                onClick={() => awardXp("comms:phone", 15, "Checked Direct Phone")}
                className="flex items-center group"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center mr-4 group-hover:bg-cyan-500 transition-colors">
                  <Phone className="h-4 w-4 text-cyan-300 group-hover:text-slate-950" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Phone / WhatsApp</div>
                  <span className="text-sm font-medium text-slate-200 group-hover:text-cyan-300 transition-colors">
                    {PROFILE_DATA.phone}
                  </span>
                </div>
              </a>

              <a
                href={PROFILE_DATA.linkedin}
                target="_blank"
                onClick={() => awardXp("comms:linkedin", 15, "Visited LinkedIn Profile")}
                className="flex items-center group"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center mr-4 group-hover:bg-cyan-500 transition-colors">
                  <Linkedin className="h-4 w-4 text-cyan-300 group-hover:text-slate-950" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">LinkedIn</div>
                  <span className="text-sm font-medium text-slate-200 group-hover:text-cyan-300 transition-colors">
                    {PROFILE_DATA.linkedinDisplay}
                  </span>
                </div>
              </a>

              <a
                href={PROFILE_DATA.github}
                target="_blank"
                onClick={() => awardXp("comms:github", 15, "Visited GitHub Profile")}
                className="flex items-center group"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center mr-4 group-hover:bg-cyan-500 transition-colors">
                  <Github className="h-4 w-4 text-cyan-300 group-hover:text-slate-950" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">GitHub</div>
                  <span className="text-sm font-medium text-slate-200 group-hover:text-cyan-300 transition-colors">
                    {PROFILE_DATA.githubDisplay}
                  </span>
                </div>
              </a>

              <div className="flex items-center pt-1">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mr-4">
                  <MapPin className="h-4 w-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Base Location</div>
                  <span className="text-sm font-medium text-slate-200">
                    {PROFILE_DATA.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-500/15 via-violet-500/10 to-transparent border border-cyan-400/30">
              <h4 className="text-base font-bold text-white mb-1.5">
                Target Roles &amp; Consulting Scope
              </h4>
              <p className="text-sm text-slate-300/90 leading-relaxed">
                Project Manager • System Analyst • Business Analyst • ERP &amp; Operational Workflow Consultant (Indonesia, Malaysia &amp; Remote).
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <form
              onSubmit={handleSubmit}
              className="p-7 sm:p-8 rounded-2xl border border-white/10 bg-[#101634]/90 space-y-4 shadow-xl"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Name
                  </label>
                  <input
                    required
                    name="name"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#090d20] border border-white/15 focus:border-cyan-400 outline-none transition-all text-sm"
                    placeholder="Alex Tan"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Email
                  </label>
                  <input
                    required
                    name="email"
                    type="email"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#090d20] border border-white/15 focus:border-cyan-400 outline-none transition-all text-sm"
                    placeholder="alex@company.com"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Subject
                </label>
                <input
                  required
                  name="subject"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#090d20] border border-white/15 focus:border-cyan-400 outline-none transition-all text-sm"
                  placeholder="Project Manager Role / Systems Consulting Inquiry"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Message
                </label>
                <textarea
                  required
                  name="message"
                  className="w-full h-32 p-3.5 rounded-xl bg-[#090d20] border border-white/15 focus:border-cyan-400 outline-none transition-all resize-none text-sm"
                  placeholder="Tell me about the team, operational challenge, or system you're building..."
                />
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 text-rose-300 text-xs bg-rose-500/15 border border-rose-400/30 p-3 rounded-xl">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <p>{errorMessage}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                className="w-full h-12 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-bold flex items-center justify-center transition-all hover:from-cyan-400 hover:to-blue-500 disabled:opacity-70 cursor-pointer shadow-lg shadow-cyan-500/20"
              >
                {status === "sent" ? (
                  "Transmission Sent! (+30 XP)"
                ) : status === "sending" ? (
                  "Transmitting..."
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE_DATA } from "@/data/portfolioData";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-[#070a1c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/headshot.png"
                alt={PROFILE_DATA.name}
                width={34}
                height={34}
                className="h-8 w-8 rounded-full object-cover border border-cyan-400/50 shadow-sm shadow-cyan-500/20"
              />
              <span className="text-lg font-bold">{PROFILE_DATA.name}</span>
            </Link>
            <p className="text-sm text-cyan-300/90 font-medium">
              {PROFILE_DATA.cleanHeadline}
            </p>
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {PROFILE_DATA.location}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-300">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              <li>
                <Link
                  href="/#about"
                  className="text-muted-foreground hover:text-cyan-300 transition-colors"
                >
                  Character / Bio
                </Link>
              </li>
              <li>
                <Link
                  href="/#journey"
                  className="text-muted-foreground hover:text-cyan-300 transition-colors"
                >
                  Career Campaign
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-muted-foreground hover:text-cyan-300 transition-colors"
                >
                  All Quests
                </Link>
              </li>
              <li>
                <Link
                  href="/achievements"
                  className="text-muted-foreground hover:text-cyan-300 transition-colors"
                >
                  Trophy Room
                </Link>
              </li>
              <li>
                <Link
                  href="/resume"
                  className="text-muted-foreground hover:text-cyan-300 transition-colors"
                >
                  Resume PDF
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-muted-foreground hover:text-cyan-300 transition-colors"
                >
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-300">
              Direct Channels
            </h3>
            <div className="space-y-2.5 text-sm text-muted-foreground mb-4">
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="flex items-center gap-2 hover:text-cyan-300 transition-colors"
              >
                <Mail className="h-4 w-4 text-cyan-400" />
                {PROFILE_DATA.email}
              </a>
              <a
                href={PROFILE_DATA.phoneHref}
                className="flex items-center gap-2 hover:text-cyan-300 transition-colors"
              >
                <Phone className="h-4 w-4 text-cyan-400" />
                {PROFILE_DATA.phone}
              </a>
            </div>
            <div className="flex items-center space-x-5">
              <Link
                href={PROFILE_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-cyan-300 transition-colors"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link
                href={PROFILE_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-cyan-300 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/50 text-center text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE_DATA.name}. Built with Next.js, TypeScript, Tailwind CSS &amp; Supabase.
          </p>
        </div>
      </div>
    </footer>
  );
}

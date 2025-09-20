"use client";

import React, { useState } from "react";

// Next.js 15 single-page Home (page.tsx)
// Features:
// - One file for the home page
// - 5 visually distinct theme sections
// - Top heading: "Welcome to Library of @shoaibhassan"
// - Big subheading: "Shoaib Hassan Specialist in \"ANI\""
// - No external packages beyond Next.js + Tailwind CSS
// - Interactive small theme toggles and sample buttons
// - Professional comments and organized sections

// Notes for use:
// - Make sure Tailwind CSS is configured in your Next.js 15 project.
// - Paste this file as app/page.tsx (or adjust path for your project structure).
// - All images/icons are inline SVGs or CSS shapes so no external assets are required.

// --------------------------
// Helper small components
// --------------------------

const IconArrow = ({ className = "w-4 h-4 inline-block ml-2" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <path d="M5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block bg-white/10 backdrop-blur-sm text-xs px-3 py-1 rounded-full">{children}</span>
);

// Small sample card used in multiple themes
const SampleCard = ({ title, desc }: { title: string; desc: string }) => (
  <article className="rounded-xl shadow-md p-6 bg-gradient-to-br from-white/40 to-white/10 backdrop-blur-sm">
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-sm text-muted-foreground">{desc}</p>
    <div className="mt-4">
      <button className="px-4 py-2 rounded-md border border-white/20 hover:bg-white/5">Open</button>
    </div>
  </article>
);

// --------------------------
// Main Page Component
// --------------------------

export default function Page() {
  // local theme state used for small interactions
  const [activeTheme, setActiveTheme] = useState<number>(1);
  const [query, setQuery] = useState("");

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-black text-white antialiased">
      {/* SAFETY / SPACING */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* TOP HEADER */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10">
          <div className="flex-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
              Welcome to Library of <span className="text-indigo-400">@shoaibhassan</span>
            </h1>
            <p className="mt-3 text-lg md:text-xl font-semibold text-slate-200">
              Shoaib Hassan <span className="text-amber-300">Specialist in "ANI"</span>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <nav className="flex gap-3">
                <button onClick={() => scrollToSection("theme1")} className="px-4 py-2 rounded-md bg-white/6 hover:bg-white/10">
                  Theme 1
                </button>
                <button onClick={() => scrollToSection("theme2")} className="px-4 py-2 rounded-md bg-white/6 hover:bg-white/10">
                  Theme 2
                </button>
                <button onClick={() => scrollToSection("theme3")} className="px-4 py-2 rounded-md bg-white/6 hover:bg-white/10">
                  Theme 3
                </button>
                <button onClick={() => scrollToSection("theme4")} className="px-4 py-2 rounded-md bg-white/6 hover:bg-white/10">
                  Theme 4
                </button>
                <button onClick={() => scrollToSection("theme5")} className="px-4 py-2 rounded-md bg-white/6 hover:bg-white/10">
                  Theme 5
                </button>
              </nav>
            </div>

            <div className="flex items-center gap-2 bg-white/5 rounded-md px-3 py-2">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search library..."
                className="bg-transparent outline-none placeholder:text-slate-300 text-sm"
                aria-label="Search library"
              />
              <button className="text-sm px-3 py-1 rounded-md bg-emerald-500/90 hover:brightness-110">Search</button>
            </div>
          </div>
        </header>

        {/* THEME SELECTOR - small interactive chips */}
        <div className="flex gap-3 items-center mb-10">
          {[1, 2, 3, 4, 5].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTheme(t)}
              className={`px-3 py-1 rounded-full text-sm transition-all ${
                activeTheme === t ? "bg-gradient-to-r from-indigo-500 to-pink-500 shadow-lg" : "bg-white/6"
              }`}
            >
              Theme {t}
            </button>
          ))}

          <div className="ml-4 text-sm text-slate-300">Active: <strong>Theme {activeTheme}</strong></div>
        </div>

        {/* SECTION: THEME 1 - Hero / Minimal */}
        <section id="theme1" className="mb-16">
          <div className="rounded-2xl p-8 md:p-12 bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-white/6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-2">
                <h2 className="text-2xl md:text-3xl font-bold">Library Overview — Modern Minimal</h2>
                <p className="mt-3 text-slate-300 max-w-2xl">
                  A clean, minimal hero to present your library: organized collections, quick search and featured
                  resources. This theme uses subtle glassmorphism, strong typography and whitespace to focus the
                  visitor's attention on the content.
                </p>

                <div className="mt-6 flex gap-3">
                  <button className="px-5 py-3 rounded-lg bg-indigo-600 hover:opacity-95 font-semibold">Explore Library</button>
                  <button className="px-5 py-3 rounded-lg border border-white/10">View Collections</button>
                </div>

                <div className="mt-6 flex gap-3 items-center">
                  <Badge>Curated</Badge>
                  <Badge>100+ Items</Badge>
                  <Badge>Updated Weekly</Badge>
                </div>
              </div>

              <div className="flex items-center justify-center">
                {/* simple illustrative SVG block */}
                <div className="w-56 h-40 rounded-lg bg-gradient-to-br from-emerald-500/20 to-indigo-500/10 border border-white/5 flex items-center justify-center">
                  <svg width="120" height="80" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="6" y="10" width="96" height="60" rx="8" stroke="white" strokeOpacity="0.08" />
                    <path d="M12 20h60" stroke="white" strokeOpacity="0.06" strokeWidth="2" />
                    <path d="M12 30h54" stroke="white" strokeOpacity="0.06" strokeWidth="2" />
                    <circle cx="96" cy="26" r="6" fill="white" fillOpacity="0.06" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THEME 2 - Grid Library Cards */}
        <section id="theme2" className="mb-16">
          <div className="rounded-2xl p-8 bg-gradient-to-br from-rose-900/40 to-amber-900/10 border border-white/5">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold">Theme 2 — Grid Library</h3>
                <p className="text-sm text-slate-300/80">Organize items into collections and cards. Great for browsing.</p>
              </div>

              <div className="flex gap-3">
                <button className="px-3 py-2 rounded-md bg-white/6">All</button>
                <button className="px-3 py-2 rounded-md bg-white/6">Featured</button>
                <button className="px-3 py-2 rounded-md bg-white/6">New</button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/3 border border-white/6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">Collection {i + 1}</h4>
                      <p className="text-xs text-slate-300 mt-1">A short description about this collection and its focus.</p>
                    </div>
                    <div className="text-sm text-slate-200">{Math.floor(Math.random() * 200) + 20} items</div>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="h-20 bg-white/5 rounded-md" />
                    <div className="h-20 bg-white/5 rounded-md" />
                    <div className="h-20 bg-white/5 rounded-md" />
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-xs text-slate-300">Updated 2 days ago</div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1 rounded-md bg-emerald-600">Open</button>
                      <button className="px-3 py-1 rounded-md border border-white/10">Share</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* THEME 3 - Card Carousel / List (vertical) */}
        <section id="theme3" className="mb-16">
          <div className="rounded-2xl p-8 bg-gradient-to-br from-sky-900/30 to-sky-800/10 border border-white/6">
            <h3 className="text-xl font-bold mb-4">Theme 3 — Spotlight Cards</h3>
            <p className="text-slate-300 mb-6">Showcase featured books, articles or components with large cards.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <div className="rounded-xl p-6 bg-gradient-to-br from-white/5 to-white/2 border border-white/6 shadow-lg">
                  <div className="flex items-start gap-6">
                    <div className="w-36 h-44 bg-white/5 rounded-lg flex items-center justify-center">Cover</div>
                    <div className="flex-1">
                      <h4 className="font-bold text-2xl">Featured Resource: Building ANI Models</h4>
                      <p className="mt-2 text-slate-300">A comprehensive walkthrough of techniques, tooling and practical
                        tips for building robust ANI systems.</p>

                      <div className="mt-4 flex gap-3">
                        <button className="px-4 py-2 rounded-md bg-indigo-600">Read</button>
                        <button className="px-4 py-2 rounded-md border border-white/10">Download</button>
                        <button className="px-4 py-2 rounded-md bg-white/6">Details</button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <SampleCard title="Mini Guide" desc="Quick guide for rapid prototyping in ANI." />
                  <SampleCard title="Best Practices" desc="Engineering standards and checklists for quality." />
                </div>
              </div>

              <aside className="rounded-xl p-4 bg-white/4 border border-white/6">
                <h5 className="font-semibold">Quick Links</h5>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  <li>Documentation</li>
                  <li>Tutorials</li>
                  <li>Community</li>
                  <li>Contact</li>
                </ul>
              </aside>
            </div>
          </div>
        </section>

        {/* THEME 4 - Image + Text with colorful accents */}
        <section id="theme4" className="mb-16">
          <div className="rounded-2xl p-8 bg-gradient-to-br from-purple-900/30 to-pink-900/10 border border-white/6">
            <div className="md:flex md:items-center md:justify-between gap-6">
              <div className="md:flex-1 md:pr-6">
                <h3 className="text-xl font-bold">Theme 4 — Visual Showcase</h3>
                <p className="text-slate-300 mt-2">High contrast visual area for posters, imagery and big titles.</p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-lg p-4 bg-white/5">
                    <h4 className="font-semibold">Poster: ANI Ethics</h4>
                    <p className="text-sm text-slate-300 mt-2">An overview poster emphasizing safety & responsible design.</p>
                  </div>

                  <div className="rounded-lg p-4 bg-white/5">
                    <h4 className="font-semibold">Poster: Data Pipeline</h4>
                    <p className="text-sm text-slate-300 mt-2">Schematic and tools for robust data workflows.</p>
                  </div>
                </div>

                <div className="mt-4">
                  <button className="px-4 py-2 rounded-md bg-rose-500">Get Poster</button>
                </div>
              </div>

              <div className="md:w-1/3 mt-6 md:mt-0">
                <div className="rounded-lg overflow-hidden border border-white/8 bg-gradient-to-br from-white/5 to-white/3">
                  <div className="p-6">
                    <div className="w-full h-44 bg-clip-border" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))' }}>
                      <div className="flex items-center justify-center h-full">Image / Poster</div>
                    </div>

                    <div className="mt-4 text-sm text-slate-300">A colorful, image-first block great for promotions and featured works.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THEME 5 - Footer / Contact / Compact */}
        <section id="theme5" className="mb-24">
          <div className="rounded-2xl p-8 bg-gradient-to-br from-emerald-900/10 to-emerald-900/5 border border-white/4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-bold text-lg">About This Library</h4>
                <p className="text-sm text-slate-300 mt-2">A curated set of resources focusing on ANI — adaptable for
                  developers, researchers and enthusiasts. The library is structured so you can quickly find and
                  deploy knowledge.
                </p>

                <div className="mt-4 flex gap-2">
                  <button className="px-4 py-2 rounded-md bg-indigo-600">Subscribe</button>
                  <button className="px-4 py-2 rounded-md border border-white/10">Contact</button>
                </div>
              </div>

              <div>
                <h5 className="font-semibold">Quick Resources</h5>
                <ul className="mt-3 text-sm text-slate-300 space-y-2">
                  <li>Installation Guide</li>
                  <li>API Reference</li>
                  <li>FAQ</li>
                  <li>Troubleshooting</li>
                </ul>
              </div>

              <div>
                <h5 className="font-semibold">Connect</h5>
                <p className="text-sm text-slate-300 mt-2">Follow @shoaibhassan for updates and new releases.</p>
                <div className="mt-3 flex gap-2">
                  <button className="px-3 py-2 rounded-md bg-white/6">Twitter</button>
                  <button className="px-3 py-2 rounded-md bg-white/6">LinkedIn</button>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/6 pt-6 text-sm text-slate-400 flex flex-col md:flex-row md:justify-between gap-4">
              <div>© {new Date().getFullYear()} Shoaib Hassan — Library of ANI</div>
              <div>Made with care • Built with Next.js 15 & Tailwind CSS</div>
            </div>
          </div>
        </section>

        {/* Small utilities and credits */}
        <footer className="text-center text-xs text-slate-500">Built and styled for you, Shoaib. Edit freely.</footer>
      </div>
    </main>
  );
}

// --------------------------
// Utility functions (outside component to avoid re-creation)
// --------------------------

function scrollToSection(id: string) {
  try {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  } catch (e) {
    // gracefully fail silently
  }
}

// End of file — page.tsx

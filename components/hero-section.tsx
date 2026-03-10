import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-secondary/10 blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-accent/5 blur-3xl animate-pulse-glow" style={{ animationDelay: "3s" }} />
      </div>

      {/* Bodygraph Illustration */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <svg
          viewBox="0 0 200 300"
          className="h-full max-h-[600px] w-auto"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        >
          {/* Head Center */}
          <polygon points="100,20 120,50 80,50" className="fill-primary/20 stroke-primary" />
          {/* Ajna Center */}
          <polygon points="100,55 118,80 82,80" className="fill-secondary/20 stroke-secondary" />
          {/* Throat Center */}
          <rect x="85" y="90" width="30" height="25" rx="2" className="fill-accent/20 stroke-accent" />
          {/* G Center */}
          <polygon points="100,125 118,155 82,155" className="fill-primary/20 stroke-primary" transform="rotate(180 100 140)" />
          {/* Heart Center */}
          <polygon points="130,140 148,160 130,180 112,160" className="fill-secondary/20 stroke-secondary" />
          {/* Splenic Center */}
          <polygon points="70,140 88,160 70,180 52,160" className="fill-accent/20 stroke-accent" />
          {/* Solar Plexus */}
          <polygon points="130,185 148,210 130,235 112,210" className="fill-primary/20 stroke-primary" />
          {/* Sacral Center */}
          <rect x="82" y="175" width="36" height="30" rx="2" className="fill-secondary/20 stroke-secondary" />
          {/* Root Center */}
          <rect x="80" y="240" width="40" height="30" rx="2" className="fill-accent/20 stroke-accent" />
          
          {/* Connecting Lines */}
          <line x1="100" y1="50" x2="100" y2="55" className="stroke-muted-foreground" />
          <line x1="100" y1="80" x2="100" y2="90" className="stroke-muted-foreground" />
          <line x1="100" y1="115" x2="100" y2="125" className="stroke-muted-foreground" />
          <line x1="100" y1="155" x2="100" y2="175" className="stroke-muted-foreground" />
          <line x1="100" y1="205" x2="100" y2="240" className="stroke-muted-foreground" />
          <line x1="112" y1="160" x2="118" y2="155" className="stroke-muted-foreground" />
          <line x1="88" y1="160" x2="82" y2="155" className="stroke-muted-foreground" />
          <line x1="112" y1="210" x2="118" y2="195" className="stroke-muted-foreground" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">
          Discover Your Energetic Blueprint
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight text-balance mb-6">
          Unlock the Wisdom of{" "}
          <span className="text-primary">Human Design</span>
        </h1>
        <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
          Explore your unique combination of type, strategy, authority, and
          energy centers. Learn how you are designed to make decisions, interact
          with others, and live in alignment with your true self.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/types"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-all"
          >
            Explore Types
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="https://mybodygraph.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 text-base font-medium text-foreground hover:bg-card transition-all"
          >
            Get Your Free Chart
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="h-12 w-px bg-gradient-to-b from-muted-foreground to-transparent" />
      </div>
    </section>
  );
}

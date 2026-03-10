import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { humanDesignTypes } from "@/lib/human-design-data";

const typeColors: Record<string, string> = {
  Manifestor: "bg-accent/20 text-accent border-accent/30",
  Generator: "bg-primary/20 text-primary border-primary/30",
  "Manifesting Generator": "bg-secondary/20 text-secondary border-secondary/30",
  Projector: "bg-accent/20 text-accent border-accent/30",
  Reflector: "bg-muted text-muted-foreground border-border",
};

export function TypePreview() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">
            The Five Types
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold mb-4 text-balance">
            Which Energy Type Are You?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Your Human Design type is the foundation of your energetic blueprint,
            determining how you best interact with the world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {humanDesignTypes.map((type) => (
            <Link
              key={type.id}
              href={`/types#${type.name.toLowerCase().replace(" ", "-")}`}
              className="group relative rounded-2xl border border-border bg-card p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border ${
                    typeColors[type.name]
                  }`}
                >
                  {type.percentage}
                </span>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded ${
                    type.energyType === "energy"
                      ? "bg-primary/10 text-primary"
                      : "bg-secondary/10 text-secondary"
                  }`}
                >
                  {type.energyType === "energy" ? "Energy Type" : "Non-Energy"}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                {type.name}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                {type.description}
              </p>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="rounded-lg bg-muted/50 p-3">
                  <p className="text-xs text-muted-foreground mb-1">Strategy</p>
                  <p className="text-sm font-medium text-foreground">
                    {type.strategy}
                  </p>
                </div>
                <div className="rounded-lg bg-muted/50 p-3">
                  <p className="text-xs text-muted-foreground mb-1">Signature</p>
                  <p className="text-sm font-medium text-foreground">
                    {type.signature}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-primary text-sm font-medium">
                Learn more
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/types"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            View all types in detail
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

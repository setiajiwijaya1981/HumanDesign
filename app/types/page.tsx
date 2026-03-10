import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { humanDesignTypes } from "@/lib/human-design-data";
import { Zap, Users, Target, Moon, Sparkles } from "lucide-react";

const typeIcons: Record<string, React.ReactNode> = {
  Manifestor: <Zap className="h-6 w-6" />,
  Generator: <Sparkles className="h-6 w-6" />,
  "Manifesting Generator": <Sparkles className="h-6 w-6" />,
  Projector: <Target className="h-6 w-6" />,
  Reflector: <Moon className="h-6 w-6" />,
};

const typeGradients: Record<string, string> = {
  Manifestor: "from-accent/20 to-transparent",
  Generator: "from-primary/20 to-transparent",
  "Manifesting Generator": "from-secondary/20 to-transparent",
  Projector: "from-accent/20 to-transparent",
  Reflector: "from-muted to-transparent",
};

export default function TypesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">
            Understanding Your Blueprint
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold mb-6 text-balance">
            The Five Human Design Types
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed text-pretty">
            Your type is the foundation of your Human Design, determining your
            aura, your strategy for making decisions, and how you are designed to
            interact with the world around you.
          </p>
        </div>
      </section>

      {/* Types Overview */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {humanDesignTypes.map((type) => (
              <a
                key={type.id}
                href={`#${type.name.toLowerCase().replace(" ", "-")}`}
                className="group flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 hover:border-primary/50 transition-all"
              >
                <span className="text-primary">{typeIcons[type.name]}</span>
                <span className="font-medium text-foreground">{type.name}</span>
                <span className="text-xs text-muted-foreground">
                  {type.percentage}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Type Sections */}
      {humanDesignTypes.map((type, index) => (
        <section
          key={type.id}
          id={type.name.toLowerCase().replace(" ", "-")}
          className={`py-20 px-4 sm:px-6 lg:px-8 ${
            index % 2 === 0 ? "bg-card/30" : ""
          }`}
        >
          <div className="mx-auto max-w-6xl">
            <div
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${typeGradients[type.name]} flex items-center justify-center text-primary`}
                  >
                    {typeIcons[type.name]}
                  </div>
                  <div>
                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground">
                      {type.name}
                    </h2>
                    <p className="text-muted-foreground">
                      {type.percentage} of the population
                    </p>
                  </div>
                </div>

                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  {type.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border bg-card p-5">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                      Strategy
                    </p>
                    <p className="text-lg font-semibold text-foreground">
                      {type.strategy}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-5">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                      Signature
                    </p>
                    <p className="text-lg font-semibold text-primary">
                      {type.signature}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-5">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                      Not-Self Theme
                    </p>
                    <p className="text-lg font-semibold text-secondary">
                      {type.notSelf}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-5">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                      Energy Type
                    </p>
                    <p className="text-lg font-semibold text-foreground capitalize">
                      {type.energyType}
                    </p>
                  </div>
                </div>
              </div>

              <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                <div
                  className={`relative aspect-square max-w-sm mx-auto rounded-3xl bg-gradient-to-br ${typeGradients[type.name]} p-8 flex items-center justify-center`}
                >
                  <div className="absolute inset-0 rounded-3xl border border-border" />
                  <div className="relative text-center">
                    <div className="h-24 w-24 mx-auto rounded-full bg-card border border-border flex items-center justify-center mb-6">
                      <div className="text-primary scale-150">
                        {typeIcons[type.name]}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        <span className="text-sm text-foreground">
                          Strategy: {type.strategy}
                        </span>
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        <span className="text-sm text-foreground">
                          Aligned: {type.signature}
                        </span>
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-secondary" />
                        <span className="text-sm text-foreground">
                          Misaligned: {type.notSelf}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-6">
            Discover Your Type
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Get your free Human Design chart to find out your type, strategy,
            and so much more about your unique energetic blueprint.
          </p>
          <a
            href="https://mybodygraph.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-all"
          >
            Get Your Free Chart
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}

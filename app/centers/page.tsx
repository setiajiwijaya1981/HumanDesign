import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { energyCenters } from "@/lib/human-design-data";

export default function CentersPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">
            Your Energy Architecture
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold mb-6 text-balance">
            The Nine Energy Centers
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed text-pretty">
            The nine centers in Human Design represent different aspects of your
            being. Each center can be defined (consistent energy) or undefined
            (receptive to outside energy), shaping how you experience life.
          </p>
        </div>
      </section>

      {/* Bodygraph Overview */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square max-w-md mx-auto">
              <svg viewBox="0 0 200 250" className="w-full h-full">
                {/* Head */}
                <a href="#head">
                  <polygon
                    points="100,15 120,40 80,40"
                    fill="#eab308"
                    fillOpacity="0.4"
                    stroke="#eab308"
                    strokeWidth="2"
                    className="cursor-pointer hover:fill-opacity-60 transition-all"
                  />
                </a>

                {/* Ajna */}
                <a href="#ajna">
                  <polygon
                    points="100,47 116,68 84,68"
                    fill="#22c55e"
                    fillOpacity="0.4"
                    stroke="#22c55e"
                    strokeWidth="2"
                    className="cursor-pointer hover:fill-opacity-60 transition-all"
                  />
                </a>

                {/* Throat */}
                <a href="#throat">
                  <rect
                    x="82"
                    y="75"
                    width="36"
                    height="22"
                    rx="3"
                    fill="#3b82f6"
                    fillOpacity="0.4"
                    stroke="#3b82f6"
                    strokeWidth="2"
                    className="cursor-pointer hover:fill-opacity-60 transition-all"
                  />
                </a>

                {/* G Center */}
                <a href="#g-center">
                  <polygon
                    points="100,105 118,130 82,130"
                    fill="#14b8a6"
                    fillOpacity="0.4"
                    stroke="#14b8a6"
                    strokeWidth="2"
                    className="cursor-pointer hover:fill-opacity-60 transition-all"
                    transform="rotate(180 100 117.5)"
                  />
                </a>

                {/* Splenic */}
                <a href="#splenic">
                  <polygon
                    points="62,115 78,135 62,155 46,135"
                    fill="#a855f7"
                    fillOpacity="0.4"
                    stroke="#a855f7"
                    strokeWidth="2"
                    className="cursor-pointer hover:fill-opacity-60 transition-all"
                  />
                </a>

                {/* Heart */}
                <a href="#heart---ego">
                  <polygon
                    points="138,115 154,135 138,155 122,135"
                    fill="#ec4899"
                    fillOpacity="0.4"
                    stroke="#ec4899"
                    strokeWidth="2"
                    className="cursor-pointer hover:fill-opacity-60 transition-all"
                  />
                </a>

                {/* Solar Plexus */}
                <a href="#solar-plexus">
                  <polygon
                    points="138,160 154,183 138,206 122,183"
                    fill="#f97316"
                    fillOpacity="0.4"
                    stroke="#f97316"
                    strokeWidth="2"
                    className="cursor-pointer hover:fill-opacity-60 transition-all"
                  />
                </a>

                {/* Sacral */}
                <a href="#sacral">
                  <rect
                    x="78"
                    y="145"
                    width="44"
                    height="28"
                    rx="3"
                    fill="#06b6d4"
                    fillOpacity="0.4"
                    stroke="#06b6d4"
                    strokeWidth="2"
                    className="cursor-pointer hover:fill-opacity-60 transition-all"
                  />
                </a>

                {/* Root */}
                <a href="#root">
                  <rect
                    x="75"
                    y="200"
                    width="50"
                    height="28"
                    rx="3"
                    fill="#ef4444"
                    fillOpacity="0.4"
                    stroke="#ef4444"
                    strokeWidth="2"
                    className="cursor-pointer hover:fill-opacity-60 transition-all"
                  />
                </a>

                {/* Connecting lines */}
                <line
                  x1="100"
                  y1="40"
                  x2="100"
                  y2="47"
                  stroke="#666"
                  strokeWidth="1.5"
                />
                <line
                  x1="100"
                  y1="68"
                  x2="100"
                  y2="75"
                  stroke="#666"
                  strokeWidth="1.5"
                />
                <line
                  x1="100"
                  y1="97"
                  x2="100"
                  y2="105"
                  stroke="#666"
                  strokeWidth="1.5"
                />
                <line
                  x1="100"
                  y1="130"
                  x2="100"
                  y2="145"
                  stroke="#666"
                  strokeWidth="1.5"
                />
                <line
                  x1="100"
                  y1="173"
                  x2="100"
                  y2="200"
                  stroke="#666"
                  strokeWidth="1.5"
                />
                <line
                  x1="78"
                  y1="135"
                  x2="82"
                  y2="130"
                  stroke="#666"
                  strokeWidth="1.5"
                />
                <line
                  x1="122"
                  y1="135"
                  x2="118"
                  y2="130"
                  stroke="#666"
                  strokeWidth="1.5"
                />
                <line
                  x1="122"
                  y1="183"
                  x2="122"
                  y2="165"
                  stroke="#666"
                  strokeWidth="1.5"
                />
                <line
                  x1="78"
                  y1="155"
                  x2="78"
                  y2="165"
                  stroke="#666"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-6">
                Defined vs. Undefined Centers
              </h2>
              <div className="space-y-4">
                <div className="rounded-xl border border-border bg-card p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-4 w-4 rounded-full bg-primary" />
                    <h3 className="font-semibold text-foreground">
                      Defined (Colored)
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Consistent, reliable energy you can depend on. This is where
                    you broadcast energy and influence others. You have a fixed
                    way of expressing this energy.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-4 w-4 rounded-full border-2 border-muted-foreground" />
                    <h3 className="font-semibold text-foreground">
                      Undefined (White)
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Receptive and amplifying energy. You receive and magnify
                    energy from others and your environment. This is where you
                    have wisdom through experiencing many perspectives.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-4 w-4 rounded-full border-2 border-dashed border-muted-foreground" />
                    <h3 className="font-semibold text-foreground">
                      Completely Open
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    No gates activated. You are most open to conditioning here
                    and can experience the full spectrum of that center's energy
                    from others.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Center Quick Nav */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-3">
            {energyCenters.map((center) => (
              <a
                key={center.id}
                href={`#${center.name.toLowerCase().replace(" / ", "-").replace(" ", "-")}`}
                className="group flex flex-col items-center p-3 rounded-xl bg-card hover:bg-muted/50 border border-border hover:border-primary/30 transition-all"
              >
                <div
                  className="h-10 w-10 rounded-full mb-2 transition-transform group-hover:scale-110 flex items-center justify-center"
                  style={{ backgroundColor: center.color + "40" }}
                >
                  <div
                    className="h-5 w-5 rounded-full"
                    style={{ backgroundColor: center.color }}
                  />
                </div>
                <span className="text-xs font-medium text-center text-foreground">
                  {center.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Center Sections */}
      {energyCenters.map((center, index) => (
        <section
          key={center.id}
          id={center.name.toLowerCase().replace(" / ", "-").replace(" ", "-")}
          className={`py-20 px-4 sm:px-6 lg:px-8 ${
            index % 2 === 1 ? "bg-card/30" : ""
          }`}
        >
          <div className="mx-auto max-w-5xl">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="h-16 w-16 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: center.color + "30" }}
                  >
                    <div
                      className="h-8 w-8 rounded-full"
                      style={{ backgroundColor: center.color }}
                    />
                  </div>
                  <div>
                    <h2 className="font-serif text-3xl font-semibold text-foreground">
                      {center.name} Center
                    </h2>
                    <p className="text-muted-foreground text-sm">
                      Pages {center.pages} in The Definitive Book
                    </p>
                  </div>
                </div>

                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  {center.description}
                </p>

                <div className="mb-6">
                  <h3 className="font-semibold text-foreground mb-3">
                    Functions
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {center.functions.map((func, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center rounded-full px-3 py-1 text-sm border border-border bg-card text-foreground"
                      >
                        {func}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">Gates</h3>
                  <div className="flex flex-wrap gap-2">
                    {center.gates.map((gate) => (
                      <span
                        key={gate}
                        className="inline-flex items-center justify-center h-8 w-8 rounded-full text-sm font-medium border border-border bg-card text-foreground"
                      >
                        {gate}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-4">
                  <div className="rounded-xl border border-border bg-card p-5">
                    <h3 className="font-semibold text-foreground mb-4">
                      Population Stats
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Defined</span>
                          <span className="text-foreground font-medium">
                            {center.definedPercent}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${center.definedPercent}%`,
                              backgroundColor: center.color,
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">
                            Undefined
                          </span>
                          <span className="text-foreground font-medium">
                            {center.undefinedPercent}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-full bg-border transition-all"
                            style={{
                              width: `${center.undefinedPercent}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-5">
                    <h3 className="font-semibold text-foreground mb-2">
                      When Defined
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Consistent expression of {center.name.toLowerCase()} energy.
                      You influence others with this energy.
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-5">
                    <h3 className="font-semibold text-foreground mb-2">
                      When Undefined
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Wisdom through experiencing many expressions. Be aware of
                      conditioning from others.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <Footer />
    </main>
  );
}

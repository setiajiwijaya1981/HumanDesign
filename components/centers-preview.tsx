import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { energyCenters } from "@/lib/human-design-data";

export function CentersPreview() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">
              The Nine Centers
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold mb-6 text-balance">
              Your Energy Centers
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed text-pretty">
              The nine energy centers in Human Design are similar to the chakra
              system but are specific to your individual blueprint. Each center
              governs different aspects of your life, from communication to
              willpower to intuition.
            </p>
            <p className="text-muted-foreground mb-8 text-pretty">
              Centers can be defined (colored), undefined (white), or completely
              open. Defined centers represent consistent energy you can rely on,
              while undefined centers are where you receive and amplify energy
              from others.
            </p>
            <Link
              href="/centers"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-all"
            >
              Explore All Centers
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="relative">
            {/* Bodygraph visualization */}
            <div className="relative aspect-square max-w-md mx-auto">
              <svg viewBox="0 0 200 250" className="w-full h-full">
                {/* Head */}
                <g className="group/head cursor-pointer">
                  <polygon
                    points="100,15 120,40 80,40"
                    fill="#eab308"
                    fillOpacity="0.3"
                    stroke="#eab308"
                    strokeWidth="1.5"
                    className="transition-all group-hover/head:fill-opacity-50"
                  />
                  <text
                    x="100"
                    y="32"
                    textAnchor="middle"
                    className="fill-foreground text-[6px] font-medium"
                  >
                    Head
                  </text>
                </g>

                {/* Ajna */}
                <g className="group/ajna cursor-pointer">
                  <polygon
                    points="100,47 116,68 84,68"
                    fill="#22c55e"
                    fillOpacity="0.3"
                    stroke="#22c55e"
                    strokeWidth="1.5"
                    className="transition-all group-hover/ajna:fill-opacity-50"
                  />
                  <text
                    x="100"
                    y="60"
                    textAnchor="middle"
                    className="fill-foreground text-[6px] font-medium"
                  >
                    Ajna
                  </text>
                </g>

                {/* Throat */}
                <g className="group/throat cursor-pointer">
                  <rect
                    x="82"
                    y="75"
                    width="36"
                    height="22"
                    rx="3"
                    fill="#3b82f6"
                    fillOpacity="0.3"
                    stroke="#3b82f6"
                    strokeWidth="1.5"
                    className="transition-all group-hover/throat:fill-opacity-50"
                  />
                  <text
                    x="100"
                    y="89"
                    textAnchor="middle"
                    className="fill-foreground text-[6px] font-medium"
                  >
                    Throat
                  </text>
                </g>

                {/* G Center */}
                <g className="group/g cursor-pointer">
                  <polygon
                    points="100,105 118,130 82,130"
                    fill="#14b8a6"
                    fillOpacity="0.3"
                    stroke="#14b8a6"
                    strokeWidth="1.5"
                    className="transition-all group-hover/g:fill-opacity-50"
                    transform="rotate(180 100 117.5)"
                  />
                  <text
                    x="100"
                    y="120"
                    textAnchor="middle"
                    className="fill-foreground text-[6px] font-medium"
                  >
                    G
                  </text>
                </g>

                {/* Splenic */}
                <g className="group/splenic cursor-pointer">
                  <polygon
                    points="62,115 78,135 62,155 46,135"
                    fill="#a855f7"
                    fillOpacity="0.3"
                    stroke="#a855f7"
                    strokeWidth="1.5"
                    className="transition-all group-hover/splenic:fill-opacity-50"
                  />
                  <text
                    x="62"
                    y="138"
                    textAnchor="middle"
                    className="fill-foreground text-[5px] font-medium"
                  >
                    Splenic
                  </text>
                </g>

                {/* Heart */}
                <g className="group/heart cursor-pointer">
                  <polygon
                    points="138,115 154,135 138,155 122,135"
                    fill="#ec4899"
                    fillOpacity="0.3"
                    stroke="#ec4899"
                    strokeWidth="1.5"
                    className="transition-all group-hover/heart:fill-opacity-50"
                  />
                  <text
                    x="138"
                    y="138"
                    textAnchor="middle"
                    className="fill-foreground text-[5px] font-medium"
                  >
                    Heart
                  </text>
                </g>

                {/* Solar Plexus */}
                <g className="group/solar cursor-pointer">
                  <polygon
                    points="138,160 154,183 138,206 122,183"
                    fill="#f97316"
                    fillOpacity="0.3"
                    stroke="#f97316"
                    strokeWidth="1.5"
                    className="transition-all group-hover/solar:fill-opacity-50"
                  />
                  <text
                    x="138"
                    y="186"
                    textAnchor="middle"
                    className="fill-foreground text-[4px] font-medium"
                  >
                    Solar Plexus
                  </text>
                </g>

                {/* Sacral */}
                <g className="group/sacral cursor-pointer">
                  <rect
                    x="78"
                    y="145"
                    width="44"
                    height="28"
                    rx="3"
                    fill="#06b6d4"
                    fillOpacity="0.3"
                    stroke="#06b6d4"
                    strokeWidth="1.5"
                    className="transition-all group-hover/sacral:fill-opacity-50"
                  />
                  <text
                    x="100"
                    y="162"
                    textAnchor="middle"
                    className="fill-foreground text-[6px] font-medium"
                  >
                    Sacral
                  </text>
                </g>

                {/* Root */}
                <g className="group/root cursor-pointer">
                  <rect
                    x="75"
                    y="200"
                    width="50"
                    height="28"
                    rx="3"
                    fill="#ef4444"
                    fillOpacity="0.3"
                    stroke="#ef4444"
                    strokeWidth="1.5"
                    className="transition-all group-hover/root:fill-opacity-50"
                  />
                  <text
                    x="100"
                    y="217"
                    textAnchor="middle"
                    className="fill-foreground text-[6px] font-medium"
                  >
                    Root
                  </text>
                </g>

                {/* Connecting lines */}
                <line x1="100" y1="40" x2="100" y2="47" stroke="#444" strokeWidth="1" />
                <line x1="100" y1="68" x2="100" y2="75" stroke="#444" strokeWidth="1" />
                <line x1="100" y1="97" x2="100" y2="105" stroke="#444" strokeWidth="1" />
                <line x1="100" y1="130" x2="100" y2="145" stroke="#444" strokeWidth="1" />
                <line x1="100" y1="173" x2="100" y2="200" stroke="#444" strokeWidth="1" />
                <line x1="78" y1="135" x2="82" y2="130" stroke="#444" strokeWidth="1" />
                <line x1="122" y1="135" x2="118" y2="130" stroke="#444" strokeWidth="1" />
                <line x1="122" y1="183" x2="122" y2="165" stroke="#444" strokeWidth="1" />
                <line x1="78" y1="155" x2="78" y2="165" stroke="#444" strokeWidth="1" />
              </svg>
            </div>
          </div>
        </div>

        {/* Centers Grid */}
        <div className="mt-16 grid grid-cols-3 md:grid-cols-9 gap-3">
          {energyCenters.map((center) => (
            <Link
              key={center.id}
              href={`/centers#${center.name.toLowerCase().replace(" ", "-")}`}
              className="group flex flex-col items-center p-3 rounded-xl bg-card hover:bg-muted/50 border border-border hover:border-primary/30 transition-all"
            >
              <div
                className="h-8 w-8 rounded-full mb-2 transition-transform group-hover:scale-110"
                style={{ backgroundColor: center.color + "40" }}
              />
              <span className="text-xs font-medium text-center text-foreground">
                {center.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

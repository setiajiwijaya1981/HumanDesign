import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { authorities } from "@/lib/human-design-data";
import { Compass, Heart, Zap, Shield, User, MapPin, Moon } from "lucide-react";

const authorityIcons: Record<string, React.ReactNode> = {
  "Emotional Authority": <Heart className="h-6 w-6" />,
  "Sacral Authority": <Zap className="h-6 w-6" />,
  "Splenic Authority": <Shield className="h-6 w-6" />,
  "Ego Authority": <Compass className="h-6 w-6" />,
  "Self Authority": <User className="h-6 w-6" />,
  "No Inner Authority (Mental Projectors)": <MapPin className="h-6 w-6" />,
  "Lunar Cycle Authority": <Moon className="h-6 w-6" />,
};

const authorityColors: Record<string, string> = {
  "Emotional Authority": "#f97316",
  "Sacral Authority": "#06b6d4",
  "Splenic Authority": "#a855f7",
  "Ego Authority": "#ec4899",
  "Self Authority": "#14b8a6",
  "No Inner Authority (Mental Projectors)": "#3b82f6",
  "Lunar Cycle Authority": "#eab308",
};

export default function AuthorityPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">
            Your Decision-Making Compass
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold mb-6 text-balance">
            Understanding Authority
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed text-pretty">
            Your Authority is your personal decision-making process - the
            reliable inner guidance system that helps you make choices aligned
            with your true self. It tells you how to make decisions, not what to
            decide.
          </p>
        </div>
      </section>

      {/* Authority Overview */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-border bg-card p-8">
              <h2 className="font-serif text-2xl font-semibold mb-4 text-foreground">
                Why Authority Matters
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                In Human Design, the mind is not meant to be the decision-maker.
                The mind is excellent for processing information, analyzing, and
                communicating - but not for making life decisions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Your Authority provides a consistent, reliable way to make
                decisions that are correct for you, bypassing the mental
                conditioning that can lead you astray.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-8">
              <h2 className="font-serif text-2xl font-semibold mb-4 text-foreground">
                The Authority Hierarchy
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Your Authority is determined by the defined centers in your
                chart, following a specific hierarchy. The Solar Plexus always
                takes precedence if defined, followed by the Sacral, then
                Splenic, and so on.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Only one Authority operates at a time - the highest in the
                hierarchy based on your defined centers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Authority Quick Nav */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap justify-center gap-3">
            {authorities.map((auth) => (
              <a
                key={auth.id}
                href={`#${auth.name.toLowerCase().replace(/ /g, "-").replace(/[()]/g, "")}`}
                className="group flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 hover:border-primary/50 transition-all"
              >
                <span style={{ color: authorityColors[auth.name] }}>
                  {authorityIcons[auth.name]}
                </span>
                <span className="font-medium text-foreground text-sm">
                  {auth.name.replace(" (Mental Projectors)", "")}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Authority Sections */}
      {authorities.map((auth, index) => (
        <section
          key={auth.id}
          id={auth.name.toLowerCase().replace(/ /g, "-").replace(/[()]/g, "")}
          className={`py-20 px-4 sm:px-6 lg:px-8 ${
            index % 2 === 0 ? "bg-card/30" : ""
          }`}
        >
          <div className="mx-auto max-w-4xl">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className="h-14 w-14 rounded-2xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: authorityColors[auth.name] + "20",
                    }}
                  >
                    <span style={{ color: authorityColors[auth.name] }}>
                      {authorityIcons[auth.name]}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                      {auth.name}
                    </h2>
                    {auth.center && (
                      <p className="text-muted-foreground">
                        Based on the {auth.center} Center
                      </p>
                    )}
                  </div>
                </div>

                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  {auth.description}
                </p>

                <div className="rounded-xl border border-border bg-card p-6">
                  <h3 className="font-semibold text-foreground mb-4">
                    How to Use This Authority
                  </h3>
                  <ul className="space-y-3">
                    {auth.name === "Emotional Authority" && (
                      <>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            1
                          </span>
                          <span>
                            Wait through your emotional wave - never make major
                            decisions in the high or low of your wave.
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            2
                          </span>
                          <span>
                            Sleep on important decisions. Time is your friend.
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            3
                          </span>
                          <span>
                            Notice how you feel about the decision over time.
                            Clarity comes gradually.
                          </span>
                        </li>
                      </>
                    )}
                    {auth.name === "Sacral Authority" && (
                      <>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            1
                          </span>
                          <span>
                            Listen for your gut sounds - "uh-huh" (yes) or
                            "uh-uh" (no).
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            2
                          </span>
                          <span>
                            Ask yes/no questions to get clear sacral responses.
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            3
                          </span>
                          <span>
                            Trust your body's response in the moment rather than
                            mental analysis.
                          </span>
                        </li>
                      </>
                    )}
                    {auth.name === "Splenic Authority" && (
                      <>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            1
                          </span>
                          <span>
                            Pay attention to subtle, spontaneous intuitive hits.
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            2
                          </span>
                          <span>
                            The spleen speaks once and quietly - listen
                            carefully in the moment.
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            3
                          </span>
                          <span>
                            Trust immediate instincts about health, safety, and
                            wellbeing.
                          </span>
                        </li>
                      </>
                    )}
                    {auth.name === "Ego Authority" && (
                      <>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            1
                          </span>
                          <span>
                            Ask yourself: "What do I really want?" and "What's
                            in it for me?"
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            2
                          </span>
                          <span>
                            Check if you have the willpower and energy to commit
                            to the decision.
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            3
                          </span>
                          <span>
                            Honor your desires - they guide you to correct
                            decisions.
                          </span>
                        </li>
                      </>
                    )}
                    {auth.name === "Self Authority" && (
                      <>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            1
                          </span>
                          <span>
                            Talk through decisions with trusted friends - not
                            for advice, but to hear yourself.
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            2
                          </span>
                          <span>
                            Notice what you say when you speak - your truth
                            emerges in conversation.
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            3
                          </span>
                          <span>
                            Listen for the direction your identity is pointing
                            you toward.
                          </span>
                        </li>
                      </>
                    )}
                    {auth.name === "No Inner Authority (Mental Projectors)" && (
                      <>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            1
                          </span>
                          <span>
                            Surround yourself with the right people and
                            environments for decisions.
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            2
                          </span>
                          <span>
                            Use trusted sounding boards to discuss options
                            (without needing their advice).
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            3
                          </span>
                          <span>
                            Pay attention to how different environments feel to
                            you.
                          </span>
                        </li>
                      </>
                    )}
                    {auth.name === "Lunar Cycle Authority" && (
                      <>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            1
                          </span>
                          <span>
                            Wait a full lunar cycle (28 days) before major
                            decisions.
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            2
                          </span>
                          <span>
                            Track how you feel about decisions throughout the
                            moon's phases.
                          </span>
                        </li>
                        <li className="flex gap-3 text-muted-foreground">
                          <span className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm shrink-0">
                            3
                          </span>
                          <span>
                            Talk with many different people about decisions to
                            gain clarity.
                          </span>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-4">
                  <div
                    className="rounded-xl p-6"
                    style={{
                      backgroundColor: authorityColors[auth.name] + "10",
                      borderWidth: "1px",
                      borderColor: authorityColors[auth.name] + "30",
                    }}
                  >
                    <h3 className="font-semibold text-foreground mb-2">
                      Key Phrase
                    </h3>
                    <p
                      className="text-lg font-serif"
                      style={{ color: authorityColors[auth.name] }}
                    >
                      {auth.name === "Emotional Authority" &&
                        '"There is no truth in the now"'}
                      {auth.name === "Sacral Authority" && '"Trust your gut"'}
                      {auth.name === "Splenic Authority" &&
                        '"Trust your instincts"'}
                      {auth.name === "Ego Authority" && '"What do I want?"'}
                      {auth.name === "Self Authority" && '"Speak your truth"'}
                      {auth.name ===
                        "No Inner Authority (Mental Projectors)" &&
                        '"Environment is everything"'}
                      {auth.name === "Lunar Cycle Authority" &&
                        '"Give it a moon"'}
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-5">
                    <h3 className="font-semibold text-foreground mb-2">
                      Book Reference
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Pages {auth.pages} in The Definitive Book of Human Design
                    </p>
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
            Discover Your Authority
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Get your free Human Design chart to learn your unique Authority and
            how to make decisions that are correct for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://mybodygraph.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-all"
            >
              Get Your Free Chart
            </a>
            <a
              href="https://amzn.to/3rdomd4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-8 py-4 text-base font-medium text-foreground hover:bg-muted transition-all"
            >
              Read The Book
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

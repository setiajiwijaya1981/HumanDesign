import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                <div className="h-4 w-4 rounded-full bg-primary" />
              </div>
              <span className="font-serif text-xl font-semibold text-foreground">
                Human Design
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm mb-4">
              Explore your energetic blueprint and learn how you are uniquely
              designed to interact with the world. Human Design combines
              astrology, I Ching, Kabbalah, and the chakra system.
            </p>
            <a
              href="https://mybodygraph.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary text-sm hover:underline"
            >
              Get your free chart at MyBodyGraph
            </a>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Explore</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/types"
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  Energy Types
                </Link>
              </li>
              <li>
                <Link
                  href="/centers"
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  Energy Centers
                </Link>
              </li>
              <li>
                <Link
                  href="/authority"
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  Authority
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://mybodygraph.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  Free Chart
                </a>
              </li>
              <li>
                <a
                  href="https://amzn.to/3rdomd4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  The Definitive Book
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            For educational purposes. Human Design is a synthesis of ancient and
            modern sciences.
          </p>
          <p className="text-muted-foreground text-sm">
            Built with care for seekers of self-knowledge.
          </p>
        </div>
      </div>
    </footer>
  );
}

import { Wifi, HardDrive, Clock, Globe, Shield, Zap } from "lucide-react"

const features = [
  {
    icon: Wifi,
    title: "100% Offline",
    description: "No internet required. Access knowledge when connectivity fails — during disasters, outages, or off-grid living.",
  },
  {
    icon: HardDrive,
    title: "M-Disc Archive",
    description: "Military-grade storage rated for 1,000+ years. Unlike HDDs or SSDs, M-Discs don't degrade over time.",
  },
  {
    icon: Clock,
    title: "Updated Regularly",
    description: "Fresh dumps released quarterly. Stay current with the latest Wikipedia articles and WikiHow guides.",
  },
  {
    icon: Globe,
    title: "Multiple Languages",
    description: "Archives available in English, Spanish, French, German, Chinese, and 20+ other languages.",
  },
  {
    icon: Shield,
    title: "Verified Integrity",
    description: "SHA-256 checksums for every archive. Verify your download is complete and uncorrupted.",
  },
  {
    icon: Zap,
    title: "Fast Local Search",
    description: "Built-in Kiwix reader with full-text search. Find any article in milliseconds, offline.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 bg-secondary/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Why preserve knowledge offline?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            The internet isn't guaranteed. Prepare for the unexpected with offline access to humanity's collective knowledge.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

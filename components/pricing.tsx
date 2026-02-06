import { Button } from "@/components/ui/button"
import { Check, Download, Disc, Package } from "lucide-react"

const plans = [
  {
    name: "Digital Download",
    price: "Free",
    description: "Download via torrent and store on your own media",
    icon: Download,
    features: [
      "All archives available",
      "Quarterly updates",
      "Community seeding",
      "SHA-256 verification",
      "Kiwix reader included",
    ],
    cta: "Download Now",
    variant: "outline" as const,
    popular: false,
  },
  {
    name: "M-Disc Single",
    price: "$149",
    description: "One complete archive on archival-grade M-Disc",
    icon: Disc,
    features: [
      "1,000+ year lifespan",
      "Choose one archive",
      "Laser-etched data",
      "Protective case included",
      "Verification certificate",
    ],
    cta: "Order M-Disc",
    variant: "default" as const,
    popular: true,
  },
  {
    name: "M-Disc Bundle",
    price: "$499",
    description: "Complete collection on multiple M-Discs",
    icon: Package,
    features: [
      "All archives included",
      "Multiple M-Discs",
      "Archival storage box",
      "Free shipping worldwide",
      "Lifetime replacement guarantee",
    ],
    cta: "Order Bundle",
    variant: "outline" as const,
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-secondary/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Choose your format
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Download free torrents or order archival M-Discs rated to last over 1,000 years.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative p-6 rounded-lg border transition-all ${
                plan.popular
                  ? "bg-card border-primary shadow-lg shadow-primary/10"
                  : "bg-card border-border hover:border-primary/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                  Most Popular
                </div>
              )}

              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4">
                <plan.icon className="h-6 w-6 text-primary" />
              </div>

              <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                {plan.price !== "Free" && <span className="text-muted-foreground">/order</span>}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>

              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full mt-6 ${
                  plan.variant === "default"
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border-border text-foreground hover:border-primary hover:bg-primary/10"
                }`}
                variant={plan.variant}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

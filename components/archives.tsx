import { Button } from "@/components/ui/button"
import { Download, BookOpen, Wrench, Stethoscope, Leaf, Map } from "lucide-react"

const archives = [
  {
    icon: BookOpen,
    title: "Wikipedia Complete",
    description: "Full English Wikipedia with all text and images",
    size: "95 GB",
    articles: "6.7M articles",
    updated: "Jan 2026",
  },
  {
    icon: Wrench,
    title: "WikiHow Guides",
    description: "Complete how-to guide collection for practical skills",
    size: "18 GB",
    articles: "200K+ guides",
    updated: "Jan 2026",
  },
  {
    icon: Stethoscope,
    title: "Medical Archive",
    description: "First aid, medical guides, and health information",
    size: "8 GB",
    articles: "50K+ articles",
    updated: "Dec 2025",
  },
  {
    icon: Leaf,
    title: "Survival Library",
    description: "Homesteading, farming, emergency prep guides",
    size: "12 GB",
    articles: "30K+ guides",
    updated: "Jan 2026",
  },
  {
    icon: Map,
    title: "OpenStreetMap",
    description: "Offline maps for navigation without internet",
    size: "75 GB",
    articles: "Global coverage",
    updated: "Jan 2026",
  },
  {
    icon: BookOpen,
    title: "Project Gutenberg",
    description: "60,000+ free classic books and literature",
    size: "65 GB",
    articles: "60K+ books",
    updated: "Dec 2025",
  },
]

export function Archives() {
  return (
    <section id="archives" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Available Archives
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Choose the knowledge collections that matter most to you. Download individual archives or get everything in one bundle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {archives.map((archive) => (
            <div
              key={archive.title}
              className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                  <archive.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                  {archive.updated}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-foreground mb-2">{archive.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{archive.description}</p>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="font-mono">{archive.size}</span>
                <span className="text-border">•</span>
                <span>{archive.articles}</span>
              </div>

              <Button variant="outline" size="sm" className="w-full gap-2 border-border hover:border-primary hover:bg-primary/10 text-foreground bg-transparent">
                <Download className="h-4 w-4" />
                Download Torrent
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-lg bg-secondary/30 border border-border">
            <div className="text-center sm:text-left">
              <h3 className="font-semibold text-foreground">Complete Bundle</h3>
              <p className="text-sm text-muted-foreground">All archives in one download — 270+ GB of knowledge</p>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              <Download className="h-4 w-4" />
              Download All
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

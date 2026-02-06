import { Button } from "@/components/ui/button"
import { Download, Disc, ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="py-24 bg-secondary/20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
          Ready to secure humanity's knowledge?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
          Don't wait for an emergency. Download now or order M-Discs that will outlast any storage medium you own.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 w-full sm:w-auto">
            <Download className="h-5 w-5" />
            Download Free Torrents
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto border-border text-foreground hover:bg-secondary bg-transparent">
            <Disc className="h-5 w-5" />
            Order M-Disc Archive
          </Button>
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          Join 50,000+ preppers, educators, and knowledge preservationists worldwide.
        </p>
      </div>
    </section>
  )
}

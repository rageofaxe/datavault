import Link from "next/link"
import { Database, Github, Twitter } from "lucide-react"

const footerLinks = {
  product: [
    { name: "Downloads", href: "#archives" },
    { name: "M-Disc Orders", href: "#pricing" },
    { name: "Archive List", href: "#archives" },
    { name: "FAQ", href: "#faq" },
  ],
  resources: [
    { name: "Kiwix Reader", href: "#" },
    { name: "Installation Guide", href: "#" },
    { name: "Torrent Setup", href: "#" },
    { name: "M-Disc FAQ", href: "#" },
  ],
  community: [
    { name: "Discord", href: "#" },
    { name: "Reddit", href: "#" },
    { name: "Forum", href: "#" },
    { name: "Contribute", href: "#" },
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "/terms-of-service" },
    { name: "Licensing", href: "#" },
    { name: "Contact", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <Database className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">DataVault</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Preserving humanity's knowledge for offline access. Because the internet isn't guaranteed.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Product</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Resources</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Community</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.community.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Legal</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 DataVault. All archives contain freely licensed content.
          </p>
          <p className="text-sm text-muted-foreground">
            Made for humanity's future.
          </p>
        </div>
      </div>
    </footer>
  )
}

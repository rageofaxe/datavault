import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-background flex flex-col justify-between">
      <Header />
      <section className="mx-auto max-w-3xl px-6 py-16 my-16">
        <h1 className="text-3xl font-semibold tracking-tight">Terms of Service</h1>
        <p className="mt-6 text-muted-foreground">
          This Terms of Service page is a placeholder. Replace this content with
          your official terms, including usage rules, payment details, and
          contact information.
        </p>
        <div className="mt-10 space-y-6 text-sm text-muted-foreground">
          <p>Last updated: February 6, 2026</p>
          <p>
            By accessing or using this site, you agree to the terms described
            here. If you do not agree, please discontinue use of the service.
          </p>
          <p>
            We may update these terms from time to time. Continued use after an
            update means you accept the revised terms.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  )
}

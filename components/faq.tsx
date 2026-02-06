"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What is an M-Disc and why does it last so long?",
    answer: "M-Disc (Millennial Disc) is an archival-grade optical storage medium. Unlike standard DVDs or Blu-rays that use organic dyes, M-Discs write data by creating physical pits in an inorganic, rock-like layer. This makes them resistant to light, temperature, and humidity degradation. Independent testing by the US Department of Defense showed M-Discs can preserve data for over 1,000 years.",
  },
  {
    question: "How do I read the downloaded archives offline?",
    answer: "All archives come in ZIM format, readable with the free Kiwix reader (included with every download). Kiwix runs on Windows, Mac, Linux, Android, and iOS. It provides full-text search and a familiar Wikipedia-like reading experience, all completely offline.",
  },
  {
    question: "How often are the archives updated?",
    answer: "We release new archive versions quarterly, typically in January, April, July, and October. Each update includes the latest Wikipedia dumps, new WikiHow articles, and updated survival/medical guides. M-Disc customers receive free download access to updates.",
  },
  {
    question: "What's the total size of all archives combined?",
    answer: "The complete bundle is approximately 270+ GB compressed. Wikipedia alone is about 95 GB (with images). You can choose individual archives based on your storage capacity and priorities. The Survival Library and Medical Archive together are only 20 GB — perfect for emergency preparedness.",
  },
  {
    question: "Can I seed/share the torrent files?",
    answer: "Absolutely! We encourage seeding to keep the archives available. The more seeders we have, the faster downloads become for everyone. This is a community effort to preserve human knowledge — your bandwidth helps make that possible.",
  },
  {
    question: "Do you ship M-Discs internationally?",
    answer: "Yes, we ship worldwide. Standard shipping takes 7-14 business days. Express shipping (3-5 days) is available for most countries. All orders include tracking, and M-Disc bundles come with free shipping.",
  },
  {
    question: "What devices can read M-Discs?",
    answer: "M-Discs are compatible with any standard DVD or Blu-ray drive. To write new M-Discs yourself, you need an M-Disc certified burner, but reading only requires a regular optical drive. We recommend keeping an external USB optical drive in your preparedness kit.",
  },
  {
    question: "Is this legal? What about copyright?",
    answer: "All our archives contain content that is freely licensed or in the public domain. Wikipedia uses Creative Commons licensing, WikiHow content is available under similar terms, and Project Gutenberg books are public domain. We do not distribute copyrighted materials.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Everything you need to know about preserving knowledge offline.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-border rounded-lg px-6 bg-card"
            >
              <AccordionTrigger className="text-left text-foreground hover:no-underline py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What services does EpiqU provide?",
    answer: "We are a full-service digital agency. We provide custom web development, complex software solutions, high-end cinematic video production, performance marketing (paid ads), and comprehensive SEO services.",
  },
  {
    question: "Do you build custom websites or use templates?",
    answer: "We specialize in custom, high-performance web development using modern frameworks like Next.js and React. We do not rely on pre-built WordPress templates, ensuring your site is blazing fast, secure, and uniquely tailored to your brand.",
  },
  {
    question: "How do your paid advertising campaigns work?",
    answer: "Our paid ad campaigns are data-driven. We start with a thorough audit, define your target audience, create compelling ad creatives, and continuously A/B test on platforms like Meta and Google Ads to lower your Customer Acquisition Cost (CAC) and maximize ROI.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary by scope. A custom landing page or small website might take 2-4 weeks, while a complex e-commerce platform or SaaS web app can take 8-12 weeks. We provide clear, milestone-driven timelines before starting any project.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer: "Yes! We offer flexible monthly retainers for ongoing maintenance, SEO optimization, and feature additions so your digital presence continues to evolve and perform at its best.",
  }
];

export default function FAQ() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-24 bg-background relative z-10" id="faq">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            Got Questions?
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Everything you need to know about partnering with EpiqU for your digital transformation.
          </p>
        </div>

        <div className="animate-fade-up delay-200">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-white/10">
                <AccordionTrigger className="text-left text-lg font-medium text-white hover:text-primary transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-white/70 text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Navbar } from "@/components/public-site/Navbar";
import { Footer } from "@/components/public-site/Footer";

export default function FAQ() {
  const faqs = [
    {
      question: "What is LightTest?",
      answer: "LightTest is a professional online testing platform designed for education and recruitment. It allows organizations to create, manage, and analyze tests with advanced features like certificate generation, anti-fraud controls, and detailed analytics."
    },
    {
      question: "How does the free trial work?",
      answer: "All plans include a 14-day free trial with full access to all features. No credit card required to start. You can cancel anytime during the trial period."
    },
    {
      question: "Can I upgrade or downgrade my plan?",
      answer: "Yes, you can change your plan at any time. Upgrades are effective immediately, and downgrades take effect at the end of your current billing cycle."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use bank-level encryption and are fully GDPR compliant. All data is isolated per workspace with enterprise-grade security measures."
    },
    {
      question: "Can participants access tests from multiple organizations?",
      answer: "Yes! Participants register once in the global registry and can then access tests from any organization that invites them."
    },
    {
      question: "What types of tests can I create?",
      answer: "Currently, we support QCM (Multiple Choice Questions) with 4 options. Each test can be categorized by domain, subdomain, topics, and difficulty levels."
    },
    {
      question: "Do you offer custom integrations?",
      answer: "Yes, Enterprise plans include custom integrations via our RESTful API. We can also discuss specific integration needs with your team."
    },
    {
      question: "What kind of analytics do you provide?",
      answer: "We provide comprehensive analytics including real-time monitoring, domain-based performance, time analysis, group comparisons, and exportable reports in CSV and PDF formats."
    },
    {
      question: "How does certificate generation work?",
      answer: "You can enable automatic certificate generation per session. When participants pass the test (based on your passing score), they receive a customizable certificate instantly."
    },
    {
      question: "What anti-fraud features do you have?",
      answer: "We offer IP locking, device locking, maximum sessions per user, retake limits, and detailed activity logs to prevent cheating and ensure test integrity."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about LightTest
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="border rounded-lg px-6">
                  <AccordionTrigger className="text-left font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { HelpCircle, Mail, MessageCircle, FileText } from "lucide-react";
import { toast } from "sonner";

const faqs = [
  {
    question: "How do I start a test?",
    answer:
      "To start a test, navigate to 'My Test Sessions' and click on the 'Start' button next to any new test. Make sure you have a stable internet connection and enough time to complete the test without interruption.",
  },
  {
    question: "Can I pause a test and continue later?",
    answer:
      "Yes, you can pause most tests by simply closing the test window. Your progress will be saved automatically. Navigate back to 'My Test Sessions' and click 'Continue' to resume where you left off. However, timed tests may have restrictions.",
  },
  {
    question: "How do I download my certificates?",
    answer:
      "Go to 'My Certificates' section and click the 'Download PDF' button on any certificate you've earned. The certificate will be downloaded to your device in PDF format, which you can print or share as needed.",
  },
  {
    question: "What if I experience technical issues during a test?",
    answer:
      "If you encounter technical issues, first try refreshing your browser. If the problem persists, contact support immediately using the form below. Make sure to include your test name and a description of the issue. Your test progress should be saved automatically.",
  },
];

export default function ParticipantHelp() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Your message has been sent! We'll get back to you soon.");
    setIsContactOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold">Help Center</h1>
        <p className="text-muted-foreground mt-2">Find answers to common questions or contact support</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <HelpCircle className="h-8 w-8 text-primary mb-2" />
            <CardTitle className="text-lg">FAQs</CardTitle>
            <CardDescription>Quick answers to common questions</CardDescription>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <FileText className="h-8 w-8 text-primary mb-2" />
            <CardTitle className="text-lg">Documentation</CardTitle>
            <CardDescription>Detailed guides and tutorials</CardDescription>
          </CardHeader>
        </Card>

        <Dialog open={isContactOpen} onOpenChange={setIsContactOpen}>
          <DialogTrigger asChild>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <MessageCircle className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Contact Support</CardTitle>
                <CardDescription>Get help from our team</CardDescription>
              </CardHeader>
            </Card>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Contact Support</DialogTitle>
              <DialogDescription>
                Fill out the form below and we'll get back to you as soon as possible.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmitContact} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Your name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="your.email@example.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Brief description of your issue" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Describe your issue in detail..."
                  rows={5}
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-gradient-to-r from-primary to-purple-600">
                <Mail className="h-4 w-4 mr-2" />
                Send Message
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
          <CardDescription>Browse through common questions and answers</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Need More Help?</CardTitle>
          <CardDescription>Our support team is here to assist you</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium">Email Support</p>
              <p className="text-sm text-muted-foreground">support@lighttest.com</p>
              <p className="text-xs text-muted-foreground mt-1">We typically respond within 24 hours</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MessageCircle className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium">Live Chat</p>
              <p className="text-sm text-muted-foreground">Available Monday - Friday, 9 AM - 6 PM</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

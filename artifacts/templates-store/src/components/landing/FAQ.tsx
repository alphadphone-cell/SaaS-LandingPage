import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Do I need a paid Notion account?",
    answer: "No! All of our Notion templates work perfectly on the free personal plan. You won't hit any block limits using our systems."
  },
  {
    question: "How do I get access to the templates?",
    answer: "Immediately after purchase, you'll receive an email with a secure link to a dashboard containing all your templates, instructional videos, and duplicate links."
  },
  {
    question: "Are the Google Sheets templates compatible with Excel?",
    answer: "No. The Habit Tracker uses specific Google Sheets formulas and App Script automations that do not translate to Excel. You must use Google Sheets."
  },
  {
    question: "Do you offer refunds?",
    answer: "Because these are digital products that can be duplicated instantly, we generally do not offer refunds. However, if you are truly unsatisfied and reach out within 7 days, we will try to make it right."
  },
  {
    question: "Can I share these with my team?",
    answer: "The Individual and Bundle licenses are for single users only. If you want to use these templates for your team or agency, please contact us for a team license."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="glass-panel px-6 rounded-xl border-border/50">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
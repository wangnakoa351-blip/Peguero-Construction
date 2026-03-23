import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What types of construction services do you offer?",
      answer: "We offer a comprehensive range of services including kitchen and bathroom remodeling, roofing, siding, masonry, custom carpentry, and full home renovations. Whether it's a small update or a major addition, we have the expertise to handle it."
    },
    {
      question: "Do you provide free estimates?",
      answer: "Yes, we provide free, no-obligation estimates for all projects. We'll visit your property, discuss your vision, assess the scope of work, and provide a detailed, transparent quote."
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary depending on the scope and complexity. A bathroom remodel might take 2-3 weeks, while a full kitchen renovation could take 4-8 weeks. We provide a clear timeline before starting and work diligently to meet our deadlines."
    },
    {
      question: "Are you licensed and insured?",
      answer: "Absolutely. Peguero Construction is fully licensed, bonded, and insured. We adhere to all local building codes and regulations to ensure your project is completed safely and legally."
    },
    {
      question: "Do you work on both small and large projects?",
      answer: "Yes, we handle projects of all sizes. From minor repairs and single-room updates to complete home additions and exterior makeovers, our team is equipped to deliver high-quality results."
    },
    {
      question: "How do I get started?",
      answer: "Getting started is easy! Simply fill out the contact form on our website or give us a call. We'll schedule a consultation to discuss your needs and provide your free estimate."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Find answers to common questions about our services, process, and what you can expect when working with Peguero Construction.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
              >
                <span className="font-bold text-lg text-primary">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-accent transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <a
            href="tel:+17748473022"
            className="inline-flex justify-center items-center px-6 py-3 text-base font-bold rounded-sm bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all"
          >
            Call Us: (774) 847-3022
          </a>
        </div>
      </div>
    </section>
  );
}

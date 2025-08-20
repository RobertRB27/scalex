"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { FAQS } from "@/lib/constants";
import { HelpCircle, MessageCircle } from "lucide-react";

export default function FAQ() {
  const handleContact = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <HelpCircle className="w-8 h-8 text-blue-600" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get answers to the most common questions about our services, processes, 
            and how we can help transform your business.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* FAQ Accordion */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((faq) => (
                <AccordionItem 
                  key={faq.id} 
                  value={faq.id}
                  className="border-b border-gray-200 last:border-b-0"
                >
                  <AccordionTrigger className="text-left py-6 hover:text-blue-600 transition-colors duration-200">
                    <span className="text-lg font-semibold pr-4">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pt-2">
                    <p className="text-gray-600 leading-relaxed text-base">
                      {faq.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Additional Help Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Still Have Questions */}
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Still Have Questions?
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our team is here to help! Get personalized answers to your specific 
                questions and learn how we can address your unique business challenges.
              </p>
              <Button
                onClick={handleContact}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-all duration-300"
              >
                Contact Our Experts
              </Button>
            </div>

            {/* Schedule Consultation */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 text-center border">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <HelpCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Schedule a Free Consultation
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Get a complimentary 30-minute consultation to discuss your business 
                needs and discover how our solutions can drive your success.
              </p>
              <Button
                onClick={handleContact}
                variant="outline"
                className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white py-3 rounded-xl font-semibold transition-all duration-300"
              >
                Book Free Consultation
              </Button>
            </div>
          </div>

          {/* Knowledge Base Section */}
          <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Explore Our Knowledge Base
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Access comprehensive guides, best practices, and insights to help you 
                understand how our solutions can benefit your business.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Implementation Guide",
                  description: "Step-by-step process of how we implement our solutions",
                  link: "#"
                },
                {
                  title: "ROI Calculator",
                  description: "Calculate potential savings and returns for your business",
                  link: "#"
                },
                {
                  title: "Best Practices",
                  description: "Industry best practices and optimization strategies",
                  link: "#"
                }
              ].map((resource, index) => (
                <div 
                  key={index}
                  className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors duration-200 cursor-pointer"
                >
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {resource.title}
                  </h4>
                  <p className="text-sm text-gray-600 mb-4">
                    {resource.description}
                  </p>
                  <span className="text-blue-600 text-sm font-medium hover:underline">
                    Learn More →
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
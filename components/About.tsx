"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { COMPANY_INFO } from "@/lib/constants";
import { 
  Users, 
  Target, 
  Award, 
  TrendingUp,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

export default function About() {
  const handleGetStarted = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const gefcoSteps = [
    {
      letter: "G",
      title: "Growth",
      description: "Identify and implement strategies that drive sustainable business growth and revenue expansion."
    },
    {
      letter: "E",
      title: "Efficiency",
      description: "Streamline operations and eliminate inefficiencies to maximize productivity and reduce costs."
    },
    {
      letter: "F",
      title: "Focus",
      description: "Align resources and efforts on high-impact activities that deliver the greatest business value."
    },
    {
      letter: "C",
      title: "Compliance",
      description: "Ensure adherence to regulations and industry standards while maintaining operational excellence."
    },
    {
      letter: "O",
      title: "Optimization",
      description: "Continuously improve processes and systems to maintain competitive advantage and innovation."
    }
  ];

  const stats = [
    { icon: Users, value: "500+", label: "Businesses Served" },
    { icon: Award, value: "98%", label: "Client Satisfaction" },
    { icon: TrendingUp, value: "35%", label: "Average Cost Reduction" },
    { icon: Target, value: "24/7", label: "Support Available" },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About ScaleX Ventures
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Your trusted partner in business transformation and growth acceleration.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Content */}
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Empowering SMBs with Strategic Excellence
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              At ScaleX Ventures, we understand the unique challenges facing small and medium-sized businesses. 
              Our mission is to level the playing field by providing enterprise-grade solutions that are 
              accessible, affordable, and tailored to your specific needs.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              With over 5 years of combined industry experience, our team has helped hundreds of businesses 
              achieve remarkable growth through our proven methodologies and innovative approaches.
            </p>

            {/* Key Differentiators */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white">What Sets Us Apart:</h4>
              {[
                "Industry-specific expertise across multiple sectors",
                "Proven track record of measurable results",
                "Personalized approach tailored to your business size",
                "End-to-end solutions that integrate seamlessly",
                "Ongoing support and continuous optimization"
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-300">{item}</span>
                </div>
              ))}
            </div>

            <Button
              onClick={handleGetStarted}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              Partner With Us
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
          </div>

          {/* Right Content - Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div 
                  key={index} 
                  className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-6 rounded-2xl text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* GEFCO Methodology */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Our GEFCO Methodology
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A proven framework that systematically addresses every aspect of your business 
              to ensure sustainable growth and operational excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {gefcoSteps.map((step, index) => (
              <div 
                key={step.letter} 
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{step.letter}</span>
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{step.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">
              This systematic approach ensures every initiative delivers maximum impact and sustainable results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
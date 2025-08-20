"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { BENEFITS } from "@/lib/constants";
import { 
  Award, 
  Settings, 
  Target, 
  Headphones, 
  TrendingUp, 
  Lightbulb,
  ArrowRight,
  Zap
} from "lucide-react";

const iconMap = {
  award: Award,
  settings: Settings,
  target: Target,
  headphones: Headphones,
  "trending-up": TrendingUp,
  lightbulb: Lightbulb,
};

export default function Benefits() {
  const handleGetStarted = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="benefits" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose ScaleX Ventures?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We deliver exceptional value through our unique combination of expertise, 
            innovation, and unwavering commitment to your success.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {BENEFITS.map((benefit, index) => {
            const IconComponent = iconMap[benefit.icon as keyof typeof iconMap];
            
            return (
              <div 
                key={benefit.id}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-200">
                  {benefit.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Value Proposition Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-4">
                <Zap className="w-8 h-8 text-blue-600" />
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                  The ScaleX Advantage
                </h3>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                When you partner with ScaleX Ventures, you're not just hiring a service provider – 
                you're gaining a strategic partner committed to your long-term success.
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: "Immediate Impact",
                    description: "See measurable improvements within the first 30-60 days of engagement."
                  },
                  {
                    title: "Cost-Effective Solutions",
                    description: "Get enterprise-level expertise at a fraction of the cost of in-house teams."
                  },
                  {
                    title: "Scalable Partnership",
                    description: "Our solutions grow with your business, adapting to your evolving needs."
                  },
                  {
                    title: "Risk Mitigation",
                    description: "Reduce operational risks through proven processes and compliance expertise."
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-3 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - ROI Calculator */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
              <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">
                Typical ROI in First Year
              </h4>
              
              <div className="space-y-4">
                {[
                  { metric: "Cost Reduction", value: "25-40%", color: "text-green-600" },
                  { metric: "Efficiency Gain", value: "30-50%", color: "text-blue-600" },
                  { metric: "Time Savings", value: "15-25 hrs/week", color: "text-purple-600" },
                  { metric: "Compliance Rate", value: "100%", color: "text-indigo-600" }
                ].map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
                    <span className="text-gray-700 font-medium">{item.metric}</span>
                    <span className={`text-xl font-bold ${item.color}`}>{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-white rounded-xl">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-1">Average Annual Savings</p>
                  <p className="text-2xl font-bold text-green-600">$50,000 - $200,000</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-12 pt-8 border-t border-gray-200">
            <h4 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Experience the ScaleX Difference?
            </h4>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              Join hundreds of successful businesses that have transformed their operations 
              and achieved remarkable growth with our proven solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                Start Your Transformation
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-3 rounded-xl font-semibold border-2 hover:bg-gray-50 transition-all duration-300"
              >
                Schedule a Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { COMPANY_INFO } from "@/lib/constants";
import { ArrowRight, Play, CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ParticleEffect from "@/components/ParticleEffect";

export default function Hero() {
  const { t } = useLanguage();

  const handleGetStarted = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const handleLearnMore = () => {
    const element = document.querySelector("#services");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 hero-gradient dark:from-gray-900 dark:via-blue-900 dark:to-purple-900">
        <div className="absolute inset-0 bg-black/20 dark:bg-black/40"></div>
      </div>
      
      {/* Particle Effect */}
      <ParticleEffect />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10 dark:opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white dark:bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-300 dark:bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-300 dark:bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Content Side */}
          <div className="text-center lg:text-left text-white order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 mb-8">
              <span className="text-sm font-medium">{t('hero.badge')}</span>
            </div>

            {/* Main headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="block">{t('hero.title1')}</span>
              <span className="block bg-gradient-to-r from-blue-200 to-purple-200 dark:from-blue-300 dark:to-purple-300 bg-clip-text text-transparent">
                {t('hero.title2')}
              </span>
            </h1>

            {/* Tagline */}
            <p className="text-xl md:text-2xl mb-8 text-blue-100 dark:text-blue-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t('hero.subtitle')}
            </p>

            {/* Value proposition */}
            <p className="text-lg mb-8 text-white/90 dark:text-white/80 max-w-xl mx-auto lg:mx-0">
              {t('hero.description')}
            </p>

            {/* Key benefits */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              {[
                t('hero.benefit1'),
                t('hero.benefit2'),
                t('hero.benefit3')
              ].map((benefit, index) => (
                <div key={index} className="flex items-center space-x-2 bg-white/10 dark:bg-white/5 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/20 dark:border-white/10">
                  <CheckCircle className="w-4 h-4 text-green-300 dark:text-green-400" />
                  <span className="text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-12">
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="group bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                {t('hero.cta1')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
              
              <Button
                onClick={handleLearnMore}
                variant="outline"
                size="lg"
                className="group border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold rounded-xl backdrop-blur-sm transition-all duration-300"
              >
                <Play className="mr-2 w-5 h-5" />
                {t('hero.cta2')}
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 max-w-md mx-auto lg:mx-0">
              {[
                { number: "500+", label: "Happy Clients" },
                { number: "98%", label: "Client Satisfaction" },
                { number: "24/7", label: "Support Available" },
                { number: "5+ Years", label: "Industry Experience" }
              ].map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-blue-200 dark:text-blue-300">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Side */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative z-10 transform hover:scale-105 transition-transform duration-700">
                <div className="relative bg-white/10 dark:bg-white/5 backdrop-blur-lg border border-white/20 dark:border-white/10 rounded-3xl p-8 shadow-2xl">
                  {/* Floating Dashboard Mock */}
                  <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-xl overflow-hidden">
                    <div className="bg-blue-600 dark:bg-blue-700 p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                        </div>
                        <div className="text-white text-sm font-medium">ScaleX Dashboard</div>
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      {/* Mock Chart */}
                      <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-32 rounded-lg flex items-end justify-between p-4">
                        {[40, 70, 45, 80, 65, 90, 75].map((height, i) => (
                          <div 
                            key={i} 
                            className="bg-white/30 w-6 rounded-t"
                            style={{ height: `${height}%` }}
                          ></div>
                        ))}
                      </div>
                      {/* Mock Metrics */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                          <div className="text-green-600 dark:text-green-400 text-sm">Revenue</div>
                          <div className="text-2xl font-bold text-gray-900 dark:text-white">$127K</div>
                        </div>
                        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                          <div className="text-blue-600 dark:text-blue-400 text-sm">Growth</div>
                          <div className="text-2xl font-bold text-gray-900 dark:text-white">+35%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-6 -left-6 bg-yellow-400 w-12 h-12 rounded-full animate-bounce delay-1000 shadow-lg"></div>
                <div className="absolute -bottom-4 -right-4 bg-green-400 w-8 h-8 rounded-full animate-pulse delay-2000 shadow-lg"></div>
                <div className="absolute top-1/2 -right-8 bg-purple-400 w-6 h-6 rounded-full animate-ping delay-3000"></div>
              </div>

              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 dark:from-blue-600/30 dark:to-purple-600/30 rounded-3xl blur-xl transform scale-110"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce lg:block hidden">
        <div className="w-6 h-10 border-2 border-white/50 dark:border-white/40 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 dark:bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
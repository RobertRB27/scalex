"use client";

import React from "react";

const CLIENT_LOGOS = [
  {
    name: "Microsoft",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoft/microsoft-original.svg"
  },
  {
    name: "Google",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
  },
  {
    name: "Amazon",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg"
  },
  {
    name: "Apple",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg"
  },
  {
    name: "Meta",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg"
  },
  {
    name: "Netflix",
    logo: "https://images.ctfassets.net/y2ske4h0qo2i/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg"
  },
  {
    name: "Spotify",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spotify/spotify-original.svg"
  },
  {
    name: "Tesla",
    logo: "https://www.tesla.com/themes/custom/tesla_frontend/assets/logos/tesla-logo.svg"
  }
];

export default function ClientLogos() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Join hundreds of successful companies that have chosen ScaleX Ventures 
            to drive their business transformation.
          </p>
        </div>

        {/* Logos Carousel */}
        <div className="relative">
          {/* First Row - Moving Right */}
          <div className="flex animate-scroll-right space-x-12 mb-8">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, index) => (
              <div
                key={`row1-${index}`}
                className="flex-shrink-0 w-32 h-20 flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-4"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className="max-w-full max-h-full object-contain filter dark:brightness-0 dark:invert"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = `<span class="text-gray-600 dark:text-gray-300 font-semibold text-sm">${client.name}</span>`;
                  }}
                />
              </div>
            ))}
          </div>

          {/* Second Row - Moving Left */}
          <div className="flex animate-scroll-left space-x-12">
            {[...CLIENT_LOGOS.slice().reverse(), ...CLIENT_LOGOS.slice().reverse()].map((client, index) => (
              <div
                key={`row2-${index}`}
                className="flex-shrink-0 w-32 h-20 flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-4"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className="max-w-full max-h-full object-contain filter dark:brightness-0 dark:invert"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = `<span class="text-gray-600 dark:text-gray-300 font-semibold text-sm">${client.name}</span>`;
                  }}
                />
              </div>
            ))}
          </div>

          {/* Gradient Overlays */}
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-gray-50 dark:from-gray-900 to-transparent pointer-events-none z-10"></div>
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-gray-50 dark:from-gray-900 to-transparent pointer-events-none z-10"></div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "500+", label: "Global Clients" },
            { value: "50+", label: "Countries Served" },
            { value: "$100M+", label: "Revenue Generated" },
            { value: "99.9%", label: "Uptime SLA" }
          ].map((stat, index) => (
            <div key={index} className="space-y-2">
              <div className="text-2xl md:text-3xl font-bold text-blue-600 dark:text-blue-400">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
"use client";
import React, { useState } from "react";
import Link from "next/link";
import EmailPopup from "./EmailPopup";

const CorporateEventsCTA: React.FC = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <section className="relative py-16 md:py-20" id="corporate-events">
      <div className="container mx-auto px-3 sm:px-4">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-200 rounded-full opacity-50 blur-3xl transform translate-x-1/3 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-200 rounded-full opacity-50 blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>

        <div className="relative bg-gradient-to-br from-white to-gray-100 rounded-2xl md:rounded-3xl overflow-hidden shadow-xl transform transition-all duration-500 hover:shadow-[0_20px_60px_-10px_rgba(103,58,183,0.25)]">
          {/* Accent gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-100/50 to-primary-100/50 opacity-70"></div>

          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-primary-500"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tr from-purple-300 to-primary-300 rounded-full blur-3xl opacity-30 transform translate-x-1/4 translate-y-1/4"></div>

          <div className="relative z-10 p-6 sm:p-8 md:p-16">
            <div className="flex flex-col md:flex-row items-center">
              {/* Left column with icon and copy */}
              <div className="w-full md:w-2/3 mb-8 md:mb-0 md:pr-12">
                <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-purple-500/10 to-primary-500/10 rounded-full backdrop-blur-sm mb-5 md:mb-8 border border-purple-200 transform transition-all duration-300 hover:scale-105">
                  <span className="text-purple-800 text-xs sm:text-sm font-medium">
                    💼 Transform Your Corporate Events
                  </span>
                </div>

                <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 md:mb-6 leading-tight">
                  <span className="inline-block transform transition-all duration-500 hover:scale-105 hover:text-primary-600">
                    Inspire
                  </span>{" "}
                  and{" "}
                  <span className="inline-block bg-gradient-to-r from-primary-500 to-purple-600 bg-clip-text text-transparent transform transition-all duration-500 hover:translate-y-[-4px]">
                    captivate
                  </span>{" "}
                  at your next{" "}
                  <span className="inline-block bg-gradient-to-r from-purple-600 to-primary-500 bg-clip-text text-transparent transform transition-all duration-500 hover:translate-y-[-4px]">
                    dream celebration
                  </span>
                </h2>

                <p className="text-gray-700 text-base sm:text-lg md:text-xl mb-6 md:mb-8 max-w-2xl leading-relaxed">
                  From strategy offsites to sunset vows, our <span className="text-purple-600">exclusive villas </span>
                  create the perfect canvas for once-in-a-lifetime moments.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button 
                    onClick={() => setIsPopupOpen(true)} 
                    className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary-500 to-purple-600 text-white rounded-lg font-medium transition-all transform hover:scale-105 hover:shadow-lg flex items-center justify-center group"
                  >
                    <span className="mr-2 group-hover:scale-110 transition-transform">
                      📅
                    </span>
                    <span className="text-sm sm:text-base group-hover:translate-x-1 transition-transform">
                      Talk to a Concierge
                    </span>
                  </button>
                  <Link href="/corporate-retreats" className="w-full sm:w-auto">
                    <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-500/10 to-primary-500/10 text-purple-800 rounded-lg font-medium transition-all transform hover:scale-105 hover:bg-gradient-to-r hover:from-purple-500/20 hover:to-primary-500/20 border border-purple-200 flex items-center justify-center group">
                      <span className="mr-2 group-hover:scale-110 transition-transform">
                        🏝
                      </span>
                      <span className="text-sm sm:text-base group-hover:translate-x-1 transition-transform">
                        Explore Executive Packages
                      </span>
                    </button>
                  </Link>
                </div>
              </div>

              {/* Right column with visual element - adjusted positioning */}
              <div className="w-full md:w-1/3 relative mt-2 md:mt-0">
                <div className="relative w-72 sm:w-80 h-60 sm:h-64 md:w-72 md:h-72 mx-auto bg-gradient-to-br from-purple-100 to-primary-100 rounded-2xl backdrop-blur-sm border border-purple-200 flex items-center justify-center overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105 hover:shadow-purple-300/50 hover:border-purple-300 group">
                  <div className="absolute inset-2 bg-white rounded-xl overflow-hidden flex items-center justify-center">
                    <div className="text-center p-4 sm:p-6">
                      <div className="text-4xl sm:text-5xl mb-2 sm:mb-3 group-hover:scale-110 transition-all">
                        ✨
                      </div>
                      <div className="text-lg sm:text-xl text-gray-800 font-semibold mb-1 sm:mb-2 group-hover:text-primary-600 transition-colors">
                        Extraordinary Moments
                      </div>
                      <div className="text-gray-600 text-xs sm:text-sm"></div>
                    </div>
                  </div>
                </div>

                {/* Testimonial snippet - repositioned */}
                <div className="absolute bottom-[-30px] right-[10px] sm:right-[-10px] md:bottom-[-30px] md:right-[-20px] bg-white p-3 sm:p-4 rounded-lg shadow-xl max-w-[250px] sm:max-w-xs transform rotate-2 hover:rotate-0 transition-all duration-300 border border-purple-100">
                  <p className="text-xs sm:text-sm text-gray-700 italic">
                    "The retreat{" "}
                    <span className="text-purple-600 font-semibold">
                      transformed
                    </span>{" "}
                    our team dynamics. We left{" "}
                    <span className="text-primary-600 font-semibold">
                      inspired
                    </span>{" "}
                    and deeply connected."
                  </p>
                  <p className="text-xs text-gray-500 mt-1 sm:mt-2">
                    — Chief Innovation Officer, Tech Startup
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* EmailPopup Component */}
      <EmailPopup 
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        title="Talk to a Villa Concierge"
        description="Share your details and a dedicated concierge will contact you to help plan your corporate event."
      />
    </section>
  );
};

export default CorporateEventsCTA;

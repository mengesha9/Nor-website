"use client";

import React, { FC, useState } from "react";
import Image from "next/image";
import ButtonPrimary from "@/shared/ButtonPrimary";
import Footer from "@/components/Footer";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { FaStore, FaCar, FaHome, FaShieldAlt, FaExternalLinkAlt } from "react-icons/fa";
import Ibang from "@/images/bangkok.jpg";

const BazarProjectDetail: FC = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const techStack = [
    { name: "React Native", icon: "📱", description: "Cross-platform mobile app" },
    { name: "Express.js", icon: "🚂", description: "Backend framework" },
    { name: "PostgreSQL", icon: "🐘", description: "Relational database" },
    { name: "AWS", icon: "☁️", description: "Cloud hosting" },
    { name: "Redux", icon: "🔄", description: "State management" },
    { name: "Stripe", icon: "💳", description: "Payment processing" }
  ];

  const features = [
    "Verified car and home listings",
    "Advanced search and filters",
    "Secure payment gateway",
    "Real-time messaging",
    "Document verification",
    "Rating and review system",
    "Location-based discovery",
    "Multi-language support (Amharic/English)"
  ];

  const projectStats = [
    { label: "Active Listings", value: "5K+", icon: "📋" },
    { label: "Verified Dealers", value: "200+", icon: "✅" },
    { label: "Successful Deals", value: "1.2K+", icon: "🤝" },
    { label: "Cities Covered", value: "15", icon: "🏙️" }
  ];

  return (
    <>
      <div className="ListingStayDetailPage">
        {/* Header */}
        <div className="relative">
          <div className="absolute inset-0 bg-black/20 z-10"></div>
          <div className="relative h-[60vh] w-full">
            <Image
              src={Ibang}
              alt="Bazar Project"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute inset-0 z-20 flex items-end">
            <div className="container mx-auto px-4 pb-12">
              <div className="text-white">
                <span className="inline-block bg-[#4338ca] text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
                  Marketplace
                </span>
                <h1 className="text-4xl md:text-6xl font-bold mb-4 font-playfair">
                  Bazar
                </h1>
                <p className="text-xl md:text-2xl text-white/90 max-w-3xl">
                  Simplifying car and home deals in Addis Ababa—making trusted transactions easier to find
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Navigation Tabs */}
              <div className="flex border-b border-gray-200 mb-8">
                {[
                  { id: "overview", label: "Overview" },
                  { id: "features", label: "Features" },
                  { id: "tech", label: "Technology" },
                  { id: "impact", label: "Impact" }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-3 font-semibold transition-colors border-b-2 ${
                      activeTab === tab.id
                        ? "text-[#4338ca] border-[#4338ca]"
                        : "text-gray-600 border-transparent hover:text-gray-900"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              {activeTab === "overview" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-3xl font-bold mb-6 font-playfair">Project Overview</h2>
                    <div className="prose prose-lg max-w-none">
                      <p className="text-gray-600 leading-relaxed mb-6">
                        Bazar was born from the frustration of navigating Ethiopia's fragmented real estate and automotive markets. 
                        In Addis Ababa, finding reliable cars or homes meant endless phone calls, uncertain listings, and a lack of 
                        transparency that left both buyers and sellers vulnerable to fraud.
                      </p>
                      <p className="text-gray-600 leading-relaxed mb-6">
                        Our solution streamlined this chaos into a single, trusted platform. By implementing rigorous verification 
                        processes, secure payment systems, and location-based discovery, we created Ethiopia's first truly reliable 
                        marketplace for high-value transactions.
                      </p>
                      <p className="text-gray-600 leading-relaxed">
                        The platform serves both individual sellers and established dealerships, with features tailored to Ethiopia's 
                        unique market conditions, including support for local payment methods, Amharic language integration, and 
                        cultural business practices.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "features" && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-bold mb-6 font-playfair">Key Features</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-6 h-6 bg-[#4338ca] rounded-full flex items-center justify-center mt-1">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "tech" && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-bold mb-6 font-playfair">Technology Stack</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {techStack.map((tech, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
                        <div className="flex items-center mb-3">
                          <span className="text-2xl mr-3">{tech.icon}</span>
                          <h3 className="text-xl font-semibold text-gray-900">{tech.name}</h3>
                        </div>
                        <p className="text-gray-600">{tech.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "impact" && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-bold mb-6 font-playfair">Project Impact</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {projectStats.map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="text-3xl mb-2">{stat.icon}</div>
                        <div className="text-2xl font-bold text-[#4338ca]">{stat.value}</div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8">
                    <h3 className="text-2xl font-semibold mb-4">Results Achieved</h3>
                    <ul className="space-y-3 text-gray-600">
                      <li>• Launched across 15 cities in Ethiopia</li>
                      <li>• Facilitated over 1,200 successful transactions</li>
                      <li>• Verified 200+ trusted dealers and agencies</li>
                      <li>• 98% transaction security rate</li>
                      <li>• Reduced average deal completion time by 60%</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                {/* Project Info Card */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold mb-6">Project Details</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Category</span>
                      <span className="font-semibold">Marketplace</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Timeline</span>
                      <span className="font-semibold">12 months</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Team Size</span>
                      <span className="font-semibold">5 people</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status</span>
                      <span className="font-semibold text-green-600">Live</span>
                    </div>
                  </div>
                  
                  <div className="mt-8 space-y-4">
                    <button className="w-full py-3 px-6 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 transition-colors">
                      Request Demo
                    </button>
                    
                    <button className="w-full py-3 px-6 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 transition-colors">
                      View Case Study
                    </button>
                  </div>
                </div>

                {/* Next Project */}
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-4">Next Project</h3>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#4338ca] rounded-lg flex items-center justify-center">
                      <span className="text-white font-semibold">PC</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Pcaso</h4>
                      <p className="text-sm text-gray-600">Data Visualization</p>
                    </div>
                  </div>
                  <a 
                    href="/projects/pcaso" 
                    className="inline-flex items-center text-[#4338ca] font-semibold mt-4 hover:text-[#3730a3]"
                  >
                    View Project <ArrowRightIcon className="ml-1 h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default BazarProjectDetail; 
"use client";

import React, { useState, useEffect } from "react";
import BgGlassmorphism from "@/components/BgGlassmorphism";
import Footer from "@/components/Footer";
import WhyBookWithUs from "@/components/WhyBookWithUs";
import SectionHowItWork from "@/components/SectionHowItWork";
import {
  FaCheck,
  FaUmbrellaBeach,
  FaSwimmingPool,
  FaConciergeBell,
  FaUtensils,
  FaPaintBrush,
  FaGlassMartiniAlt,
  FaWifi,
  FaWater,
  FaHeadset,
  FaUtensils as FaUtensilsAlt,
  FaPlane,
  FaHiking,
  FaSpa,
  FaShip,
  FaBaby,
  FaBirthdayCake,
} from "react-icons/fa";
import FloatingActionButton from "../FloatingButton";
import Image from "next/image";
import logo from "@/images/logo.jpg";
import { motion } from "framer-motion";
import ContactFormPopup from "@/components/ContactFormPopup";

// Import destination images
import allImg from "@/images/all.jpg";
import phuketImg from "@/images/pucket.jpg";
import koSamuiImg from "@/images/KohSamui.jpg";
import niesokoImg from "@/images/niesoko.jpg";
import bangkokImg from "@/images/bangkok.jpg";

// Define the ImageSlider component
const ImageSlider = ({ images, interval = 3000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(
    Array(images.length).fill(false)
  );
  const [allImagesLoaded, setAllImagesLoaded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  useEffect(() => {
    if (
      imagesLoaded.every((loaded) => loaded) &&
      imagesLoaded.length === images.length
    ) {
      setAllImagesLoaded(true);
    }
  }, [imagesLoaded, images.length]);

  const handleImageLoad = (index) => {
    setImagesLoaded((prev) => {
      const newState = [...prev];
      newState[index] = true;
      return newState;
    });
  };

  return (
    <div className="image-slider h-full w-full">
      {!allImagesLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-neutral-900 z-20">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 md:w-16 md:h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      )}

      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={img}
            alt={`Luxury Villa Image ${index + 1}`}
            fill
            className="object-cover w-full h-full"
            sizes="100vw"
            quality={90}
            priority={index === 0}
            onLoad={() => handleImageLoad(index)}
            style={{
              objectFit: "cover",
              maxHeight: "100vh",
              width: "100%",
            }}
          />
        </div>
      ))}
    </div>
  );
};

const VILLA_FEATURES = [
  "Private infinity pools with ocean views",
  "Personal concierge and housekeeping",
  "Premium locations in sought-after destinations",
  "Fully equipped kitchens with chef services",
  "Modern design with local cultural influences",
  "Spacious outdoor entertainment areas",
  "High-speed Wi-Fi and entertainment systems",
  "Beach access or proximity to attractions",
];

const SERVICES = [
  "24/7 concierge support in multiple languages",
  "Private chef and catering options",
  "Airport transfers and car rental arrangements",
  "Guided excursions and activity bookings",
  "In-villa massage and wellness services",
  "Yacht charters and boat tours",
  "Childcare and family-friendly planning",
  "Special event and celebration arrangements",
];

// Feature icons mapping
const FEATURE_ICONS = [
  FaSwimmingPool,
  FaConciergeBell,
  FaUmbrellaBeach,
  FaUtensils,
  FaPaintBrush,
  FaGlassMartiniAlt,
  FaWifi,
  FaWater,
];

// Service icons mapping
const SERVICE_ICONS = [
  FaHeadset,
  FaUtensilsAlt,
  FaPlane,
  FaHiking,
  FaSpa,
  FaShip,
  FaBaby,
  FaBirthdayCake,
];

export default function AboutPage() {
  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);

  const openContactPopup = () => {
    setIsContactPopupOpen(true);
  };

  const closeContactPopup = () => {
    setIsContactPopupOpen(false);
  };

  return (
    <>
      <main className="nc-PageAbout relative overflow-hidden">
        {/* GLASSMORPHISM BACKGROUND */}
        <BgGlassmorphism />

        {/* HERO SECTION WITH IMAGE SLIDER */}
        <div className="relative h-screen w-full overflow-hidden">
          <div className="absolute inset-0 z-10">
            <ImageSlider
              images={[
                "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Japan/Niseko/0003/Pic01.webp",
                "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Japan/Niseko/0005/Pic01.webp",
                "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Japan/Niseko/0017/Pic01.webp",
                "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Japan/Niseko/0007/Pic01.webp",
              ]}
              interval={3000}
            />
          </div>

          {/* Dark overlay with gradient */}
          <div
            className="absolute inset-0 z-20 bg-black/10"
            style={{
              backgroundImage:
                "linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent)",
            }}
          >
            <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
              {/* Content with white text */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl mx-auto"
              >
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full bg-primary-700/70 animate-ping"></div>
                  <div className="relative bg-primary-500 rounded-full shadow-lg border-4 border-white dark:border-primary-900 overflow-hidden w-full h-full flex items-center justify-center z-10">
                    <div className="relative w-full h-full">
                      <Image
                        src={logo}
                        alt="Logo"
                        className="object-cover"
                        fill
                        sizes="(max-width: 640px) 5rem, (max-width: 768px) 6rem, (max-width: 1024px) 8rem, 10rem"
                        priority
                      />
                    </div>
                  </div>
                </div>
                <h1 className="font-playfair text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                  About <span className="text-[#a78bfa]">The Villa List</span>
                </h1>
                <p className="text-xl md:text-2xl text-white leading-relaxed mx-auto drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]">
                  We created The Villa List after being let down too many times
                  by platforms that promised luxury but delivered mediocrity.
                </p>
                <div className="mt-10">
                  <button className="bg-[#4338ca] hover:bg-[#3730a3] text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg">
                    <a href={`/listings?location=${encodeURIComponent("all")}`}>
                      Explore Our Villas
                    </a>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-30">
            {[0, 1, 2, 3, 4].map((index) => (
              <button
                key={index}
                className="h-2 w-2 md:h-3 md:w-3 rounded-full transition-all bg-white/70 hover:bg-white shadow-md"
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="container relative pt-8 pb-16 lg:pt-16 lg:pb-28 -mt-12">
          {/* OUR STORY SECTION WITH ANIMATED CARDS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20 lg:mb-32">
            <div className="lg:col-span-5 flex flex-col space-y-6 order-2 lg:order-1">
              <div className="inline-block">
                <span className="bg-[#a78bfa]/20 text-[#4338ca] text-xs font-semibold px-3 py-1 rounded-full dark:bg-[#4338ca]/20 dark:text-[#a78bfa]">
                  OUR MISSION
                </span>
              </div>
              <h2 className="font-playfair text-4xl font-bold text-[#111827] dark:text-white">
                Why We Exist
              </h2>
              <div className="w-20 h-1 bg-[#4338ca] rounded-full"></div>
              <p className="text-lg text-[#6b7280] dark:text-neutral-400">
                The Villa List was born from frustration - we were tired of
                luxury accommodations that failed to deliver on their promises,
                leaving travelers disappointed and their precious vacation time
                compromised.
              </p>
              <p className="text-lg text-[#6b7280] dark:text-neutral-400">
                Our mission is simple: to protect guests from disappointment and
                elevate every detail of their stay. We personally verify each
                property in our collection to ensure it meets our exacting
                standards for comfort, design, location, and service.
              </p>
              <p className="text-lg text-[#6b7280] dark:text-neutral-400">
                When you book with us, you're not just getting a beautiful villa
                - you're gaining a dedicated team that handles every aspect of
                your experience with care and attention that mass booking
                platforms simply cannot provide.
              </p>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="grid grid-cols-3 gap-4">
                <div className="relative h-64 rounded-2xl overflow-hidden transform hover:scale-105 transition-transform duration-500 shadow-xl">
                  <Image
                    src={phuketImg}
                    alt="Luxury Villa in Phuket"
                    fill
                    style={{ objectFit: "cover" }}
                    className="hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
                    <h3 className="text-white font-semibold text-lg">Phuket</h3>
                  </div>
                </div>
                <div className="relative h-64 mt-8 rounded-2xl overflow-hidden transform hover:scale-105 transition-transform duration-500 shadow-xl">
                  <Image
                    src={koSamuiImg}
                    alt="Luxury Villa in Koh Samui"
                    fill
                    style={{ objectFit: "cover" }}
                    className="hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
                    <h3 className="text-white font-semibold text-lg">
                      Koh Samui
                    </h3>
                  </div>
                </div>
                <div className="relative h-64 rounded-2xl overflow-hidden transform hover:scale-105 transition-transform duration-500 shadow-xl">
                  <Image
                    src={niesokoImg}
                    alt="Luxury Villa in Niesoko"
                    fill
                    style={{ objectFit: "cover" }}
                    className="hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
                    <h3 className="text-white font-semibold text-lg">
                      Niesoko
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* OUR VILLA FEATURES WITH ANIMATED ICONS */}
          <div className="mb-20 lg:mb-32">
            <div className="text-center mb-12">
              <span className="bg-[#a78bfa]/20 text-[#4338ca] text-xs font-semibold px-3 py-1 rounded-full dark:bg-[#4338ca]/20 dark:text-[#a78bfa]">
                LUXURY AMENITIES
              </span>
              <h2 className="font-playfair text-4xl font-bold text-[#111827] dark:text-white mt-4">
                Our Villa Features
              </h2>
              <div className="w-20 h-1 bg-[#4338ca] rounded-full mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {VILLA_FEATURES.map((feature, index) => {
                const IconComponent = FEATURE_ICONS[index];
                return (
                  <div
                    key={index}
                    className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-8 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl border border-[#f9fafb] dark:border-neutral-700"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 bg-[#a78bfa]/10 dark:bg-[#a78bfa]/20 rounded-full flex items-center justify-center mb-4">
                        <IconComponent className="text-3xl text-[#4338ca] dark:text-[#a78bfa]" />
                      </div>
                      <h3 className="text-lg font-semibold text-[#111827] dark:text-white mb-3">
                        {feature}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* HOW IT WORKS SECTION */}
          <SectionHowItWork className="mb-20 lg:mb-32" />

          {/* OUR SERVICES WITH ANIMATED ICONS */}
          <div className="mb-20 lg:mb-32">
            <div className="text-center mb-12">
              <span className="bg-[#a78bfa]/20 text-[#4338ca] text-xs font-semibold px-3 py-1 rounded-full dark:bg-[#4338ca]/20 dark:text-[#a78bfa]">
                PREMIUM SERVICES
              </span>
              <h2 className="font-playfair text-4xl font-bold text-[#111827] dark:text-white mt-4">
                Our Services
              </h2>
              <div className="w-20 h-1 bg-[#4338ca] rounded-full mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map((service, index) => {
                const IconComponent = SERVICE_ICONS[index];
                return (
                  <div
                    key={index}
                    className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-8 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl border border-[#f9fafb] dark:border-neutral-700"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 bg-[#a78bfa]/10 dark:bg-[#a78bfa]/20 rounded-full flex items-center justify-center mb-4">
                        <IconComponent className="text-3xl text-[#4338ca] dark:text-[#a78bfa]" />
                      </div>
                      <h3 className="text-lg font-semibold text-[#111827] dark:text-white mb-3">
                        {service}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* WHY BOOK WITH US SECTION */}
          <WhyBookWithUs />

          {/* CTA SECTION */}
          <div className="mt-20 text-center">
            <h2 className="font-playfair text-4xl font-bold text-[#111827] dark:text-white mb-6">
              Your Perfect Getaway Awaits
            </h2>
            <p className="text-xl text-[#6b7280] dark:text-neutral-400 max-w-3xl mx-auto mb-8">
              Experience the peace of mind that comes with booking a truly
              exceptional villa that lives up to its promise - and exceeds your
              expectations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-[#4338ca] hover:bg-[#3730a3] text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg">
                <a href={`/listings?location=${encodeURIComponent("all")}`}>
                  Explore Villas
                </a>
              </button>
              <button
                onClick={openContactPopup}
                className="bg-transparent hover:bg-[#f9fafb] dark:hover:bg-neutral-800 text-[#4338ca] dark:text-[#a78bfa] font-bold py-3 px-8 rounded-full border-2 border-[#4338ca] dark:border-[#a78bfa] transition-all transform hover:scale-105"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
        <FloatingActionButton />
      </main>
      <Footer />

      {/* Contact Form Popup */}
      <ContactFormPopup isOpen={isContactPopupOpen} onClose={closeContactPopup} />

      {/* Add custom CSS for animations */}
      <style jsx global>{`
        @keyframes ken-burns-faster {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.12);
          }
          100% {
            transform: scale(1);
          }
        }

        .animate-ken-burns-faster {
          animation: ken-burns-faster 15s infinite alternate;
        }

        @keyframes float-slow {
          0% {
            transform: translateY(0px) rotate(6deg);
          }
          50% {
            transform: translateY(-15px) rotate(8deg);
          }
          100% {
            transform: translateY(0px) rotate(6deg);
          }
        }

        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }

        @keyframes float-slow-reverse {
          0% {
            transform: translateY(0px) rotate(-6deg);
          }
          50% {
            transform: translateY(-20px) rotate(-9deg);
          }
          100% {
            transform: translateY(0px) rotate(-6deg);
          }
        }

        .animate-float-slow-reverse {
          animation: float-slow-reverse 9s ease-in-out infinite;
        }

        @keyframes float-medium {
          0% {
            transform: translateY(0px) rotate(12deg);
          }
          50% {
            transform: translateY(-10px) rotate(15deg);
          }
          100% {
            transform: translateY(0px) rotate(12deg);
          }
        }

        .animate-float-medium {
          animation: float-medium 6s ease-in-out infinite;
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
        }

        .animation-delay-500 {
          animation-delay: 0.5s;
        }
      `}</style>
    </>
  );
}

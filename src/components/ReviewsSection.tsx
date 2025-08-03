"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Sample client testimonials organized by client type
const CLIENT_TESTIMONIALS = {
  startup: [
    {
      id: 1,
      name: "Sarah Chen, Founder",
      location: "San Francisco, USA",
      review:
        "NOR turned our complex idea into a beautiful, scalable platform in record time. Their 'Think It. We Build It.' approach is exactly what we needed.",
      rating: 5,
      image:
        "https://img.freepik.com/premium-photo/young-couple-love-embracing-isolated-white_392895-100550.jpg?semt=ais_hybrid&w=740",
      source: "Clutch"
    },
    {
      id: 2,
      name: "Ahmed Hassan, Co-founder",
      location: "Dubai, UAE",
      review:
        "Working with NOR was like having a technical co-founder. They understood our vision and brought it to life faster than we imagined possible.",
      rating: 5,
      image:
        "https://media-cldnry.s-nbcnews.com/image/upload/rockcms/2023-03/questions-couples-relationship-zz-230307-b78c20.jpg",
      source: "Google Reviews"
    },
  ],
  enterprise: [
    {
      id: 3,
      name: "Marcus Thompson, CTO",
      location: "London, UK",
      review:
        "NOR transformed our legacy system into a modern, scalable architecture. Their team understood our enterprise needs and delivered beyond expectations.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
      source: "Linkedin"
    },
    {
      id: 4,
      name: "Lisa Rodriguez, VP Engineering",
      location: "Toronto, Canada",
      review:
        "From concept to deployment, NOR's team was professional, fast, and innovative. They truly understand what it means to build for scale.",
      rating: 5,
      image:
        "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/0a222281118697.5cf5a1adc0a9b.jpg",
      source: "Trustpilot"
    },
  ],
  agency: [
    {
      id: 5,
      name: "David Kim, Creative Director",
      location: "Seoul, South Korea",
      review:
        "NOR brought our creative vision to life with flawless execution. They're not just developers—they're digital artists who understand user experience.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
      source: "Behance"
    },
    {
      id: 6,
      name: "Priya Sharma, Product Manager",
      location: "Mumbai, India",
      review:
        "Working with NOR felt like having an extension of our team. They delivered complex features with elegance and speed that impressed our entire organization.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
      source: "Google Reviews"
    },
  ],
};

// Review platform logos
const REVIEW_PLATFORMS = [
  {
    name: "TripAdvisor",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/TripAdvisor_Logo.svg/1200px-TripAdvisor_Logo.svg.png",
  },
  {
    name: "Booking.com",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Booking.com_logo.svg/2560px-Booking.com_logo.svg.png",
  },
  {
    name: "Expedia",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Expedia_Logo_2023.svg",
  },
];

interface ReviewsSectionProps {
  iswhite?: boolean;
}

const 
ReviewsSection: React.FC<ReviewsSectionProps> = ({ iswhite = false }) => {
  const [activePersona, setActivePersona] = useState<
    "startup" | "enterprise" | "agency"
  >("startup");
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [sparkleStars, setSparkleStars] = useState(false);
  const [animatedStars, setAnimatedStars] = useState<number[]>([]);

  const currentReviews = CLIENT_TESTIMONIALS[activePersona];

  // Auto-rotate reviews every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveReviewIndex((prev) => (prev + 1) % currentReviews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [currentReviews]);

  // Star animation effect - enhanced
  useEffect(() => {
    // Reset animations
    setSparkleStars(true);
    setAnimatedStars([]);
    
    // Sequential star animation
    const review = currentReviews[activeReviewIndex];
    const delay = 100; // milliseconds between each star animation
    
    // Animate each star with a delay
    for (let i = 0; i < review.rating; i++) {
      setTimeout(() => {
        setAnimatedStars(prev => [...prev, i]);
      }, i * delay);
    }
    
    // Reset sparkle effect after all stars are shown
    const resetTimeout = setTimeout(() => {
      setSparkleStars(false);
    }, (review.rating * delay) + 800);
    
    return () => {
      clearTimeout(resetTimeout);
    };
  }, [activeReviewIndex, activePersona, currentReviews]);

  const handlePrevReview = () => {
    setActiveReviewIndex((prev) =>
      prev === 0 ? currentReviews.length - 1 : prev - 1
    );
  };

  const handleNextReview = () => {
    setActiveReviewIndex((prev) => (prev + 1) % currentReviews.length);
  };

  return (
    <section className="relative" id="trust-reviews">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-8 max-w-3xl mx-auto">
          <h2
            className={`font-playfair text-5xl md:text-6xl font-bold ${
              iswhite ? "text-white" : "text-[#4338ca]"
            } mb-4`}
          >
            What our clients say
          </h2>
          <p className={`text-lg md:text-xl mb-4 ${iswhite ? "text-white/90" : "text-gray-600"}`}>
            Trusted by startups, enterprises, and agencies worldwide.
          </p>
          <div
            className={`w-80 h-1.5 ${
              iswhite
                ? "bg-white"
                : "bg-gradient-to-r from-[#4338ca] to-[#a78bfa]"
            } mx-auto rounded-full`}
          ></div>
        </div>


        {/* Rating strip */}
        <div className="bg-gradient-to-r from-[#4338ca] to-[#a78bfa] relative rounded-xl overflow-hidden mb-12 p-6 shadow-xl hover:scale-[1.02] transition-transform duration-300 ease-in-out group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#3730a3] to-[#8b5cf6] opacity-90"></div>
          <div className="flex flex-col md:flex-row items-center justify-between relative z-10">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="text-white mr-3 flex flex-col items-center">
                <div className="text-3xl md:text-4xl font-bold group-hover:text-white transition-colors duration-300">
                  4.2
                  <span className="text-lg font-normal group-hover:text-white/90">
                    /5
                  </span>
                </div>
                <div className="text-sm text-white/90 group-hover:text-white transition-colors duration-300">
                  Very good
                </div>
                <div className="text-xs text-white/70 mt-1 group-hover:text-white/90 transition-colors duration-300">
                  based on 5517 reviews
                </div>
              </div>
            </div>

            <div className="flex items-center flex-wrap justify-center gap-6 md:gap-8">
              <div className="flex flex-col items-center hover:scale-[1.02] transition-transform duration-300 ease-in-out">
                <span className="text-white text-sm font-medium mb-1">
                  TripAdvisor
                </span>
                <div className="flex items-center">
                  <span className="text-white text-xl font-bold">4.0</span>
                  <span className="text-white/80 text-xs ml-1">/5</span>
                </div>
              </div>

              <div className="flex flex-col items-center hover:scale-[1.02] transition-transform duration-300 ease-in-out">
                <span className="text-white text-sm font-medium mb-1">
                  Booking.com
                </span>
                <div className="flex items-center">
                  <span className="text-white text-xl font-bold">8.3</span>
                  <span className="text-white/80 text-xs ml-1">/10</span>
                </div>
              </div>

              <div className="flex flex-col items-center hover:scale-[1.02] transition-transform duration-300 ease-in-out">
                <span className="text-white text-sm font-medium mb-1">
                  Hotels.com
                </span>
                <div className="flex items-center">
                  <span className="text-white text-xl font-bold">8.6</span>
                  <span className="text-white/80 text-xs ml-1">/10</span>
                </div>
              </div>

              <div className="flex flex-col items-center hover:scale-[1.02] transition-transform duration-300 ease-in-out">
                <span className="text-white text-sm font-medium mb-1">
                  Expedia
                </span>
                <div className="flex items-center">
                  <span className="text-white text-xl font-bold">8.6</span>
                  <span className="text-white/80 text-xs ml-1">/10</span>
                </div>
              </div>
            </div>

            {/* <button className="mt-4 md:mt-0 px-6 py-2 bg-white text-[#4338ca] rounded-lg font-medium hover:scale-[1.02] transition-transform duration-300 ease-in-out shadow-lg">
              Read Reviews
            </button> */}
          </div>
        </div>

        {/* Client type tabs */}
        <div className="flex justify-center space-x-4 mb-8">
          <button
            onClick={() => {
              setActivePersona("startup");
              setActiveReviewIndex(0);
            }}
            className={`px-5 py-2 rounded-full transition-all duration-300 ease-in-out ${
              activePersona === "startup"
                ? "bg-gradient-to-r from-[#4338ca] to-[#a78bfa] text-white font-medium"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Startups
          </button>
          <button
            onClick={() => {
              setActivePersona("enterprise");
              setActiveReviewIndex(0);
            }}
            className={`px-5 py-2 rounded-full transition-all duration-300 ease-in-out ${
              activePersona === "enterprise"
                ? "bg-gradient-to-r from-[#4338ca] to-[#a78bfa] text-white font-medium"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Enterprise
          </button>
          <button
            onClick={() => {
              setActivePersona("agency");
              setActiveReviewIndex(0);
            }}
            className={`px-5 py-2 rounded-full transition-all duration-300 ease-in-out ${
              activePersona === "agency"
                ? "bg-gradient-to-r from-[#4338ca] to-[#a78bfa] text-white font-medium"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Agencies
          </button>
        </div>

        {/* Client testimonials with rotation */}
        <div className="mt-12 relative">
          <div className="relative overflow-hidden h-[400px] sm:h-[350px] md:h-72">
            {/* Navigation arrows */}
            <button
              onClick={handlePrevReview}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-[#4338ca] p-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 ease-in-out group"
              aria-label="Previous review"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 group-hover:scale-110 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={handleNextReview}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-[#4338ca] p-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 ease-in-out group"
              aria-label="Next review"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 group-hover:scale-110 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            <div className="absolute inset-0 flex items-center justify-center">
              {currentReviews.map((review, index) => (
                <div
                  key={review.id}
                  className={`absolute w-full max-w-3xl transition-all duration-700 ease-in-out transform ${
                    index === activeReviewIndex
                      ? "opacity-100 translate-x-0"
                      : index < activeReviewIndex
                      ? "opacity-0 -translate-x-full"
                      : "opacity-0 translate-x-full"
                  }`}
                >
                  <div className="bg-[#f9fafb] rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-[#e5e7eb] hover:shadow-2xl hover:scale-[1.02] transition-transform duration-300 ease-in-out group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#4338ca] to-[#a78bfa]"></div>
                    <div className="relative z-10">
                      <div className="flex flex-wrap sm:flex-nowrap items-start sm:items-center mb-6">
                        <div className="relative w-16 h-16 mr-4 rounded-full overflow-hidden shadow-md group-hover:shadow-lg transition-all duration-300">
                          {review.image ? (
                            <Image
                              src={review.image}
                              alt={`Profile photo of ${review.name}`}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                          ) : (
                            <>
                              <div className="absolute inset-0 bg-gradient-to-br from-[#4338ca] to-[#a78bfa] opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>
                              <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-xl">
                                {review.name.charAt(0)}
                              </div>
                            </>
                          )}
                        </div>
                        <div className="mt-2 sm:mt-0">
                          <h4 className="text-xl font-semibold text-[#111827] group-hover:text-[#4338ca] transition-colors duration-300">
                            {review.name}
                          </h4>
                          <p className="text-[#6b7280]">{review.location}</p>
                        </div>
                        <div className="ml-auto flex mt-2 sm:mt-0">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <svg
                              key={i}
                              className={`w-5 h-5 ${
                                i < review.rating
                                  ? `text-[#a78bfa] group-hover:text-[#4338ca] ${
                                      animatedStars.includes(i) ? "animate-bounce" : ""
                                    }`
                                  : "text-gray-300"
                              } transition-all duration-300 ${
                                animatedStars.includes(i)
                                  ? "transform scale-125 drop-shadow-md"
                                  : ""
                              }`}
                              style={{
                                animationDelay: `${i * 100}ms`,
                                animationDuration: "0.6s"
                              }}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                      <blockquote className="text-lg italic text-[#111827] leading-relaxed">
                        {review.review}
                      </blockquote>
                      
                      {/* Review source */}
                      <div className="mt-4 flex items-center">
                        <div className="mr-2 text-sm text-gray-500">Verified on:</div>
                        <div className="h-8 w-28 relative">
                          {REVIEW_PLATFORMS.find(p => p.name === review.source) && (
                            <Image
                              src={REVIEW_PLATFORMS.find(p => p.name === review.source)!.logo}
                              alt={`${review.source} logo`}
                              fill
                              className="object-contain grayscale-[50%]"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Review navigation dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {currentReviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveReviewIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeReviewIndex
                    ? "bg-gradient-to-r from-[#4338ca] to-[#a78bfa] scale-125"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`View review ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;

"use client";
import React, { useState, useEffect, useRef } from "react";
import imagePng from "@/images/hero-right.png";
import HeroSearchForm from "../(client-components)/(HeroSearchForm)/HeroSearchForm";
import Image from "next/image";
import ButtonPrimary from "@/shared/ButtonPrimary";
import styles from "./style.module.css";
import HeroSearchForm2Mobile from "../(client-components)/(HeroSearchForm2Mobile)/HeroSearchForm2Mobile";
import I404Png from "@/images/under.jpg";
import LocationInput from "../(client-components)/(HeroSearchForm)/LocationInput";
import GuestsInput from "../(client-components)/(HeroSearchForm)/GuestsInput";
import StayDatesRangeInput from "../(client-components)/(HeroSearchForm)/(dsk-search-form)/StayDatesRangeInput";
import { ClockIcon, InboxIcon, UserIcon } from "@heroicons/react/24/solid";
import axios from "axios";
import { Bounce, ToastContainer, toast } from "react-toastify";
import Loader from "@/components/Loader";
import SvgLoader from "./SvgLoader";
import { useRouter } from "next/navigation";
import ConsultationBooking from "@/components/ConsultationBooking";

const SectionHero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [videoSrc, setVideoSrc] = useState("");
  const [loadingStage, setLoadingStage] = useState(1); // Start at stage 1
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // Set video source and start loading process
  useEffect(() => {
    // Fix for Next.js hydration
    if (typeof window !== 'undefined') {
      const checkIfMobile = () => {
        const mobile = window.innerWidth < 768;
        setIsMobile(mobile);
        
        // Set the appropriate video source based on device
        setVideoSrc(mobile 
          ? "https://villaz.b-cdn.net/Bkklucy/Bkklucy/Indonesia/Bali/0091/contents/HeroSection_2.webm" 
          : "https://villaz.b-cdn.net/Bkklucy/Bkklucy/Indonesia/Bali/0091/contents/HeroSection_2.webm");
      };
      
      // Initial check
      checkIfMobile();
      
      // Add event listener for window resize
      window.addEventListener('resize', checkIfMobile);
      
      // Always show content after a timeout in case video fails to trigger events
      const timer = setTimeout(() => {
        setVideoLoaded(true);
        setIsLoading(false);
        setLoadingStage(3);
      }, 3000);
      
      // Cleanup
      return () => {
        window.removeEventListener('resize', checkIfMobile);
        clearTimeout(timer);
      };
    }
  }, []);

  // Handle video load events
  useEffect(() => {
    const videoElement = videoRef.current;
    
    if (videoElement) {
      const handleCanPlay = () => {
        console.log("Video can start playing");
        setIsLoading(false);
      };
      
      const handleLoadedData = () => {
        console.log("Video data loaded");
        setVideoLoaded(true);
        setLoadingStage(2);
        
        // Move to stage 3 after a short delay
        setTimeout(() => {
          setLoadingStage(3);
        }, 100);
      };
      
      videoElement.addEventListener('canplay', handleCanPlay);
      videoElement.addEventListener('loadeddata', handleLoadedData);
      
      return () => {
        videoElement.removeEventListener('canplay', handleCanPlay);
        videoElement.removeEventListener('loadeddata', handleLoadedData);
      };
    }
  }, [videoRef.current]);

  return (
    <>
    <div className={`h-[45vh] md:h-[75vh]`} style={{ position: "relative" }}>
      <div className="absolute bg- inset-0 z-10">
        {/* Loading indicator shown alongside content */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-neutral-900/70 z-5">
            <div className="w-12 h-12 md:w-16 md:h-16 border-4 border-[#4338ca] border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        
        <div className="relative w-full h-full">
          <div
            className="absolute inset-0 bg-black/1 z-10"
            style={{
              backgroundImage:
                "linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent)",
            }}
          ></div>
          
          {/* Priority 1: Main video background */}
          {videoSrc && (
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover relative z-0"
            >
              <source
                src={videoSrc}
                type="video/webm"
              />
              <source
                src={videoSrc}
                type="video/mp4"
              />
            </video>
          )}
        </div>
      </div>

      {/* Content overlay for desktop only */}
      <div className="absolute inset-0 z-20 bg-black/1 hidden md:block">
        <div
          className={`container nc-SectionHero flex flex-col justify-between relative h-full`}
        >
          <div className="flex-1 flex items-center justify-center my-auto">
            <div className="flex flex-col lg:flex-row lg:items-center overflow-hidden justify-center max-w-4xl mx-auto">
              <div className="flex-shrink-0 w-full flex flex-col p-6 rounded-lg items-center text-center space-y-6">
                <div className="pt-12 pb-8 px-6">
                  <h2 className="font-playfair font-medium text-3xl md:text-4xl xl:text-6xl !leading-[110%] text-white [text-shadow:_0_1px_10px_rgba(0,0,0,0.9),_0_0_20px_rgba(0,0,0,0.7)] mt-6">
                    Think It. <span className="text-[#a78bfa]">We Build It.</span>
                  </h2>
                  <span className="font-sans text-base md:text-lg text-white mt-6 block [text-shadow:_0_1px_8px_rgba(0,0,0,0.9),_0_0_15px_rgba(0,0,0,0.7)]">
                    Bringing your ideas to life, just like seeds growing into forests.
                    <br />Ideas in. Magic out. Built insanely fast. Experiences that matter.
                  </span>
                </div>
                <ButtonPrimary
                  onClick={openModal}
                  sizeClass="px-5 py-4 sm:px-7 font-serif uppercase bg-[#4338ca] hover:bg-[#3730a3] transition-colors duration-300 font-sans"
                >
                  Book Your Consultation
                </ButtonPrimary>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <ConsultationBooking isOpen={isModalOpen} onClose={closeModal} />
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </div>
    
    {/* Mobile content below hero section */}
    <div className="md:hidden bg-white py-6 px-4">
      <div className="container mx-auto text-center">
        <h2 className="font-serif font-medium text-2xl text-gray-900 mb-3">
          Think It. <span className="text-[#4338ca]">We Build It.</span>
        </h2>
        <p className="text-gray-600 text-sm mb-5">
          Ideas in. Magic out. Built fast.
        </p>
        <ButtonPrimary
          onClick={openModal}
          sizeClass="px-6 py-3 font-sans bg-[#4338ca] hover:bg-[#3730a3] transition-colors duration-300"
        >
          Book Your Consultation
        </ButtonPrimary>
      </div>
    </div>
    </>
  );
};

export default SectionHero;



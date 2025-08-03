"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { 
  FaCode, 
  FaMobile, 
  FaCloud 
} from "react-icons/fa";
import { Route } from "@/routers/types";
import { motion } from "framer-motion";

interface CTACardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  link: Route;
  index: number;
  isHashLink?: boolean;
  hashId?: string;
}

const CTACard: React.FC<CTACardProps> = ({ 
  icon, 
  title, 
  subtitle, 
  link, 
  index, 
  isHashLink = false,
  hashId
}) => {
  const router = useRouter();

  

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link 
        href={link}
        className="nc-CTACard group flex flex-col h-full bg-white dark:bg-neutral-800 rounded-xl shadow-md hover:shadow-xl  overflow-hidden hover:scale-[1.05] transition-transform duration-300 ease-in-out border border-neutral-100 dark:border-neutral-700 hover:border-indigo-200 dark:hover:border-violet-500/30"
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-violet-400 text-3xl mr-4">{icon}</span>
            <h3 className="text-xl font-semibold text-[#111827] dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-700 group-hover:to-violet-400 transition-colors">
              {title}
            </h3>
          </div>
          <div className="w-full h-px bg-gradient-to-r from-indigo-700 to-violet-400 my-3"></div>
          <p className="text-[#6b7280] dark:text-neutral-300 mt-2 flex-grow">
            {subtitle}
          </p>
          <div className="mt-4 flex items-center">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-violet-400 font-medium">Learn more</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="ml-1 text-violet-400 dark:text-violet-400 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300">
              <path d="M13.1714 12.0007L8.22168 7.05093L9.63589 5.63672L15.9999 12.0007L9.63589 18.3646L8.22168 16.9504L13.1714 12.0007Z" fill="currentColor" />
            </svg>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const IntentBasedCTASection = () => {
  const ctaCards = [
    {
      icon: <FaCode />,
      title: "Need Custom Software?",
      subtitle: "We build scalable solutions tailored to your business needs.",
      link: "#contact" as Route,
      isHashLink: true,
      hashId: "contact"
    },
    {
      icon: <FaMobile />,
      title: "Mobile App Development?",
      subtitle: "Native and cross-platform apps for iOS and Android.",
      link: "#services" as Route,
      isHashLink: true,
      hashId: "services"
    },
    {
      icon: <FaCloud />,
      title: "Cloud Infrastructure?",
      subtitle: "Scalable cloud solutions and DevOps automation.",
      link: "#services" as Route,
      isHashLink: true,
      hashId: "services"
    },
  ];

  return (
    <div className="nc-IntentBasedCTASection relative py-16  dark:bg-neutral-900">      
      <div className="relative container">
        <motion.div 
          className="max-w-2xl mx-auto text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="font-playfair bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-violet-400">Tailored</span> to Your Business
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-indigo-700 to-violet-400 mx-auto my-5"></div>
          <p className="mt-4 text-[#6b7280] dark:text-neutral-300">
            Tell us your vision, and we'll create the perfect technology solution tailored exclusively for your business
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {ctaCards.map((card, index) => (
            <CTACard
              key={index}
              icon={card.icon}
              title={card.title}
              subtitle={card.subtitle}
              link={card.link}
              index={index}
              isHashLink={card.isHashLink}
              hashId={card.hashId}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default IntentBasedCTASection; 
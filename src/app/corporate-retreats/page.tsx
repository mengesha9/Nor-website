"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import logo from "@/images/logo.jpg";
import VectorImg from "@/images/VectorHIW.svg";
import { motion } from "framer-motion";
import EmailPopup from "@/components/EmailPopup";

// Using system fonts for better build reliability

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

// ROI Calculator Component
const ROICalculator = ({ isOpen, onClose }) => {
  const [teamSize, setTeamSize] = useState(10);
  const [retreatDuration, setRetreatDuration] = useState(3);
  const [dealSize, setDealSize] = useState(1000000);
  const [showResults, setShowResults] = useState(false);

  // Reset results when modal closes
  useEffect(() => {
    if (!isOpen) {
      setShowResults(false);
    }
  }, [isOpen]);

  // Handle deal size input change
  const handleDealSizeChange = (e) => {
    // Remove commas and non-numeric characters, then parse
    const value = e.target.value.replace(/[^0-9]/g, "");
    setDealSize(value ? parseInt(value) : 0);
  };

  // Format deal size for display
  const formatDealSizeInput = () => {
    return dealSize.toLocaleString("en-US");
  };

  // Simplified ROI calculation with clear explanations
  const calculateROI = () => {
    // 1. Cost Savings vs Hotels
    const perPersonPerNightHotelCost = 500; // $500 per person per night at a hotel
    const hotelCostPerStay =
      teamSize * retreatDuration * perPersonPerNightHotelCost;

    const perDayVillaCost = 5000; // Base villa cost per day
    const totalVillaCost = retreatDuration * perDayVillaCost;

    const costSavings = Math.max(0, hotelCostPerStay - totalVillaCost); // Ensure non-negative

    // 2. Productivity Gain - adjusted for team size and duration
    const annualValue = dealSize;
    const dailyTeamValue = annualValue / 250; // Assuming 250 working days
    const retreatImpactValue =
      dailyTeamValue * retreatDuration * (teamSize / 10);
    const productivityGain = retreatImpactValue * 0.25; // 25% boost due to improved focus

    // 3. Morale/Retention Bump - adjusted for team size
    const annualSalaryPerPerson = 100000;
    const teamSalaryValue = teamSize * annualSalaryPerPerson;
    const retentionRate = 0.15; // 15% improvement in retention
    const retentionValue = teamSalaryValue * 0.2 * retentionRate; // 20% of salary value × retention rate

    // 4. Total ROI
    const totalBenefit = costSavings + productivityGain + retentionValue;
    const investment = totalVillaCost;
    const roi = totalBenefit / investment - 1; // ROI formula: (Return - Investment) / Investment

    return {
      costSavings,
      productivityGain,
      retentionValue,
      totalROI: Math.max(roi, 0.1), // At least 10% ROI for UI purposes
      hotelCost: hotelCostPerStay,
      villaCost: totalVillaCost,
      // Add calculation explanations for the tooltip
      calculations: {
        costSavings: `Hotel cost (${teamSize} people × $${perPersonPerNightHotelCost} per night × ${retreatDuration} nights = $${hotelCostPerStay.toLocaleString()}) minus Villa cost ($${perDayVillaCost.toLocaleString()} × ${retreatDuration} days = $${totalVillaCost.toLocaleString()})`,
        productivity: `Impact value: $${retreatImpactValue.toLocaleString()} (daily value $${dailyTeamValue.toLocaleString()} × ${retreatDuration} days × team factor ${
          teamSize / 10
        }), with 25% improvement = $${productivityGain.toLocaleString()}`,
        retention: `15% retention improvement on team salary turnover value ($${teamSalaryValue.toLocaleString()} × 20% = $${(
          teamSalaryValue * 0.2
        ).toLocaleString()}) = $${retentionValue.toLocaleString()}`,
        roi: `Total benefits ($${totalBenefit.toLocaleString()}) divided by investment ($${investment.toLocaleString()}) minus 1 = ${(
          roi * 100
        ).toFixed(0)}%`,
      },
    };
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercentage = (value) => {
    return new Intl.NumberFormat("en-US", {
      style: "percent",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const results = calculateROI();

  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-gradient-to-br text-primary-700 from-white to-neutral-50 dark:from-neutral-800 dark:to-neutral-900 rounded-xl shadow-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700 flex flex-col">
        {/* Header - Fixed at top */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-500 p-4 relative overflow-hidden flex-shrink-0">
          <div className="absolute inset-0 bg-[url('/subtle-luxury-pattern.png')] opacity-10 mix-blend-overlay"></div>
          <h3 className="text-xl font-bold flex items-center text-primary-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mr-2 animate-pulse text-amber-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Villa Retreat ROI Calculator
          </h3>
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-primary-500 transition-transform duration-300 hover:rotate-90"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto overflow-x-hidden p-4 md:p-6 flex-grow">
          {!showResults ? (
            <div className="space-y-5">
              <div className="space-y-1">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-200 flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-1 text-primary-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  Team Size
                </label>
                <input
                  type="range"
                  min="5"
                  max="50"
                  value={teamSize}
                  onChange={(e) => setTeamSize(parseInt(e.target.value))}
                  className="w-full h-2 bg-gradient-to-r from-primary-200 to-primary-400 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-sm">
                  <span>{teamSize} team members</span>
                  <span className="text-primary-500 font-semibold">
                    ${(teamSize * 500).toLocaleString()}/night
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-200 flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-1 text-primary-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Days
                </label>
                <input
                  type="range"
                  min="2"
                  max="7"
                  value={retreatDuration}
                  onChange={(e) => setRetreatDuration(parseInt(e.target.value))}
                  className="w-full h-2 bg-gradient-to-r from-primary-200 to-primary-400 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-sm">
                  <span>{retreatDuration} days</span>
                  <span className="text-primary-500 font-semibold">
                    $5,000/day villa cost
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-neutral-700 dark:text-neutral-200 flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-1 text-primary-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Avg Deal Size
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-neutral-500 dark:text-neutral-400">
                      $
                    </span>
                  </div>
                  <input
                    type="text"
                    value={formatDealSizeInput()}
                    onChange={handleDealSizeChange}
                    className="block w-full pl-7 pr-12 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                    placeholder="Enter average deal size"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="text-neutral-500 dark:text-neutral-400">
                      USD
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-primary-50 dark:from-blue-900/30 dark:to-primary-900/30 p-4 rounded-md border border-blue-100 dark:border-blue-800/30 shadow-inner">
                <h4 className="text-xs uppercase font-semibold text-blue-700 dark:text-blue-300 mb-1 flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3 w-3 mr-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  How we calculate ROI
                </h4>
                <p className="text-xs text-blue-800 dark:text-blue-200">
                  We compare the total cost of hotel accommodations against
                  luxury villa pricing, factoring in productivity improvements
                  from focused collaboration and retention benefits from
                  enhanced team morale.
                </p>
              </div>

              <button
                onClick={() => setShowResults(true)}
                className="w-full py-3 bg-gradient-to-r from-purple-400 to-primary-700 text-white rounded-md font-medium transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg flex items-center justify-center group"
              >
               💸 Calculate My ROI
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="text-center mb-4">
                <div className="inline-block rounded-full bg-gradient-to-r from-amber-100 to-primary-100 dark:from-amber-900/30 dark:to-primary-900/30 p-3 mb-2 shadow-inner">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-primary-600 dark:text-primary-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold text-neutral-800 dark:text-white">
                  Estimated {formatPercentage(results.totalROI)} ROI
                </h4>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  For a {retreatDuration}-day retreat with {teamSize} team
                  members
                </p>
              </div>

              {/* Cost Comparison Summary */}
              <div className="bg-neutral-100 dark:bg-neutral-800 p-4 rounded-lg mb-4">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
                  <div className="text-center sm:text-left">
                    <p className="text-sm text-neutral-600 dark:text-neutral-300">
                      Hotel Option:
                    </p>
                    <p className="text-lg font-bold text-red-600 dark:text-red-400">
                      ${results.hotelCost.toLocaleString()}
                    </p>
                    <p className="text-xs text-neutral-500">
                      ({teamSize} people × ${500} × {retreatDuration} nights)
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-primary-600">vs</p>
                  </div>
                  <div className="text-center sm:text-right">
                    <p className="text-sm text-neutral-600 dark:text-neutral-300">
                      Villa Option:
                    </p>
                    <p className="text-lg font-bold text-green-600 dark:text-green-400">
                      ${results.villaCost.toLocaleString()}
                    </p>
                    <p className="text-xs text-neutral-500">
                      (${5000} × {retreatDuration} days)
                    </p>
                  </div>
                </div>
                {results.costSavings > 0 && (
                  <div className="mt-2 text-center">
                    <p className="text-sm font-medium text-green-600 dark:text-green-400">
                      Save ${results.costSavings.toLocaleString()} with a luxury
                      villa retreat
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] hover:border hover:border-blue-300 dark:hover:border-blue-600">
                  <div className="flex items-center justify-between">
                    <h5 className="font-medium mb-1 text-blue-800 dark:text-blue-300 flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 mr-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z"
                        />
                      </svg>
                      Cost Savings
                    </h5>
                    <div className="relative group">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-blue-500 cursor-help"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 p-2 bg-white dark:bg-neutral-700 rounded shadow-lg text-xs z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                        <strong>How we calculated this:</strong>
                        <br />
                        {results.calculations.costSavings}
                      </div>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {formatCurrency(results.costSavings)}
                  </p>
                  <p className="text-xs text-blue-700 dark:text-blue-300">
                    vs. hotel accommodations
                  </p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] hover:border hover:border-green-300 dark:hover:border-green-600">
                  <div className="flex items-center justify-between">
                    <h5 className="font-medium mb-1 text-green-800 dark:text-green-300 flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 mr-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                        />
                      </svg>
                      Productivity Gain
                    </h5>
                    <div className="relative group">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-green-500 cursor-help"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 p-2 bg-white dark:bg-neutral-700 rounded shadow-lg text-xs z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                        <strong>How we calculated this:</strong>
                        <br />
                        {results.calculations.productivity}
                      </div>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {formatCurrency(results.productivityGain)}
                  </p>
                  <p className="text-xs text-green-700 dark:text-green-300">
                    from focused collaboration
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] hover:border hover:border-purple-300 dark:hover:border-purple-600">
                  <div className="flex items-center justify-between">
                    <h5 className="font-medium mb-1 text-purple-800 dark:text-purple-300 flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 mr-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Morale & Retention
                    </h5>
                    <div className="relative group">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-purple-500 cursor-help"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 p-2 bg-white dark:bg-neutral-700 rounded shadow-lg text-xs z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                        <strong>How we calculated this:</strong>
                        <br />
                        {results.calculations.retention}
                      </div>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                    {formatCurrency(results.retentionValue)}
                  </p>
                  <p className="text-xs text-purple-700 dark:text-purple-300">
                    from improved team bonding
                  </p>
                </div>
              </div>

              {/* ROI explanation box */}
              <div className="bg-gradient-to-r from-primary-50 to-amber-50 dark:from-primary-900/30 dark:to-amber-900/30 p-4 rounded-lg border border-primary-100 dark:border-primary-800/30 shadow-inner">
                <h4 className="font-medium text-primary-800 dark:text-primary-300 mb-2 flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  How This ROI Is Calculated
                </h4>
                <p className="text-sm text-primary-700 dark:text-primary-300 mb-2">
                  ROI = (Total Benefits ÷ Investment) - 1
                </p>
                <ul className="text-xs text-primary-800 dark:text-primary-300 list-disc pl-4 space-y-1">
                  <li>
                    Hotel cost: {teamSize} people × $500 per night ×{" "}
                    {retreatDuration} nights = $
                    {(teamSize * 500 * retreatDuration).toLocaleString()}
                  </li>
                  <li>
                    Villa cost: $5,000 per day × {retreatDuration} days = $
                    {(5000 * retreatDuration).toLocaleString()}
                  </li>
                  <li>
                    Productivity: 25% improvement on team value during retreat
                  </li>
                  <li>Retention: Valued at 15% of potential turnover costs</li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowResults(false)}
                  className="flex-1 py-3 border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 rounded-md font-medium hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-all duration-300 flex items-center justify-center transform hover:scale-[1.02] hover:shadow-md"
                >
                  ⚙️ Adjust Variables
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-3 bg-gradient-to-r from-primary-700  to-purple-400 text-white rounded-md font-medium transition-all duration-300 flex items-center justify-center transform hover:scale-[1.02] hover:shadow-lg"
                >
                  💬 Talk to a Specialist
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Exit Intent Popup Component
const ExitIntentPopup = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="relative w-full max-w-md bg-white dark:bg-neutral-800 rounded-xl shadow-2xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 z-10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="h-32 bg-gradient-to-r from-primary-600 to-primary-400 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/subtle-luxury-pattern.png')] opacity-10 mix-blend-overlay"></div>
          <div className="absolute bottom-2 right-4">
            <div className="text-6xl transform translate-y-0">📋</div>
          </div>
        </div>

        <div className="p-6">
          <h3 className="font-serif text-xl font-bold text-neutral-800 dark:text-white mb-2">
            Before you go...
          </h3>
          <h4 className="font-serif text-2xl font-bold text-primary-600 dark:text-primary-400 mb-4">
            Want the Executive Retreat Planning Kit?
          </h4>
          <p className="text-neutral-600 dark:text-neutral-300 mb-6">
            Get instant access to our comprehensive toolkit with everything you
            need to plan a successful executive retreat:
          </p>

          <ul className="space-y-2 mb-6">
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-0.5">✓</span>
              <span className="text-neutral-700 dark:text-neutral-200">
                Budget templates & ROI calculators
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-0.5">✓</span>
              <span className="text-neutral-700 dark:text-neutral-200">
                Agenda frameworks & activity guides
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-0.5">✓</span>
              <span className="text-neutral-700 dark:text-neutral-200">
                Executive briefing documents
              </span>
            </li>
          </ul>

          <div className="space-y-3">
            <input
              type="email"
              placeholder="Your work email"
              className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md focus:ring-primary-500 focus:border-primary-500"
            />
            <button className="w-full py-3  text-white rounded-md font-medium bg-gradient-to-r from-primary-700 to-purple-600 transition-all">
              Send Me the Kit
            </button>
            <div className="text-center text-xs text-neutral-500 dark:text-neutral-400">
              We respect your privacy. No spam, just useful content.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CorporateRetreatsPage = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All Retreats");
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [selectedRole, setSelectedRole] = useState("people");
  const [isDownloading, setIsDownloading] = useState(false);

  // Email Popup States
  const [isOffsitePopupOpen, setIsOffsitePopupOpen] = useState(false);
  const [isAgendaPopupOpen, setIsAgendaPopupOpen] = useState(false);
  const [isRetreatPopupOpen, setIsRetreatPopupOpen] = useState(false);
  const [isSampleAgendaPopupOpen, setIsSampleAgendaPopupOpen] = useState(false);
  const [isStrategySessionPopupOpen, setIsStrategySessionPopupOpen] = useState(false);
  const [selectedAgenda, setSelectedAgenda] = useState("");

  // Email Popup Functions
  const openOffsitePopup = () => setIsOffsitePopupOpen(true);
  const closeOffsitePopup = () => setIsOffsitePopupOpen(false);
  
  const openAgendaPopup = (agendaType) => {
    setSelectedAgenda(agendaType);
    setIsAgendaPopupOpen(true);
  };
  const closeAgendaPopup = () => setIsAgendaPopupOpen(false);
  
  const openRetreatPopup = () => setIsRetreatPopupOpen(true);
  const closeRetreatPopup = () => setIsRetreatPopupOpen(false);
  
  const openSampleAgendaPopup = () => setIsSampleAgendaPopupOpen(true);
  const closeSampleAgendaPopup = () => setIsSampleAgendaPopupOpen(false);
  
  const openStrategySessionPopup = () => setIsStrategySessionPopupOpen(true);
  const closeStrategySessionPopup = () => setIsStrategySessionPopupOpen(false);

  // Track if user came from LinkedIn or has a corporate IP
  const [isTargetedUser, setIsTargetedUser] = useState(false);

  // Function to handle planning kit download
  const handleDownloadPlanningKit = () => {
    setIsDownloading(true);
    
    // Simulate download for 2 seconds
    setTimeout(() => {
      setIsDownloading(false);
      // Show toast notification for successful download
      toast.success("Planning Kit downloaded successfully!");
    }, 2000);
  };

  useEffect(() => {
    // Check if user came from LinkedIn
    const checkLinkedInReferrer = () => {
      if (typeof window !== "undefined") {
        const referrer = document.referrer.toLowerCase();
        return referrer.includes("linkedin.com");
      }
      return false;
    };

    // Simplified check for corporate IP (in real implementation, use a proper IP detection service)
    const checkCorporateIP = async () => {
      try {
        // This would typically be an API call to check the user's IP
        // For demo purposes, we'll randomly determine if user is from a corporate IP
        return Math.random() > 0.5; // 50% chance to simulate corporate IP
      } catch (error) {
        console.error("Error checking IP:", error);
        return false;
      }
    };

    const initTargetedUserCheck = async () => {
      const isLinkedInReferral = checkLinkedInReferrer();
      const isCorporateIP = await checkCorporateIP();

      // Set as targeted user if either condition is true
      setIsTargetedUser(isLinkedInReferral || isCorporateIP);
    };

    initTargetedUserCheck();
  }, []);

  useEffect(() => {
    if (!isTargetedUser) return;

    // Exit intent detection
    const handleMouseLeave = (e) => {
      // Only trigger when mouse leaves through the top of the page
      if (e.clientY <= 0) {
        setShowExitIntent(true);
      }
    };

    // Timer for backup (mobile devices don't have mouse leave)
    const timer = setTimeout(() => {
      if (!showExitIntent) {
        setShowExitIntent(true);
      }
    }, 60000); // Show after 60 seconds if not shown already

    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      clearTimeout(timer);
    };
  }, [isTargetedUser, showExitIntent]);

  const sampleAgendas = [
    {
      title: "Executive Leadership Immersion",
      type: "3-Day",
      days: [
        {
          title: "Foundation & Future Vision",
          activities: [
            "8:00 AM - Mindful start with panoramic breakfast & opening keynote",
            "10:00 AM - Future trends analysis & market positioning workshop",
            "2:00 PM - One-on-one executive coaching sessions",
            "7:00 PM - Private chef experience with themed discussion tables",
          ],
        },
        {
          title: "Strategy & Execution",
          activities: [
            "7:30 AM - Sunrise yoga followed by strategy breakfast",
            "9:30 AM - Deep-dive into quarterly objectives & key results",
            "2:00 PM - Innovation workshop in villa's creative space",
            "6:30 PM - Sunset strategy session by the infinity pool",
          ],
        },
        {
          title: "Alignment & Action",
          activities: [
            "8:30 AM - Leadership roundtable breakfast",
            "10:30 AM - Department alignment & resource planning",
            "2:30 PM - Action plan presentations & feedback",
            "7:00 PM - Celebration dinner with entertainment",
          ],
        },
      ],
    },
    {
      title: "Team Transformation Retreat",
      type: "Wellness",
      days: [
        {
          title: "Day 1: Connection & Culture",
          activities: [
            "9:00 AM - Welcome brunch & team building exercises",
            "11:30 AM - Cultural values workshop in garden pavilion",
            "3:00 PM - Team dynamics assessment & feedback",
            "7:30 PM - Interactive cooking challenge & dinner",
          ],
        },
        {
          title: "Day 2: Growth & Development",
          activities: [
            "8:00 AM - Beachfront meditation & group breakfast",
            "10:30 AM - Skills development masterclasses",
            "2:30 PM - Outdoor team challenges & problem-solving",
            "6:00 PM - Storytelling session around the fire pit",
          ],
        },
        {
          title: "Day 3: Integration & Forward Motion",
          activities: [
            "8:30 AM - Reflection breakfast & journaling",
            "11:00 AM - Future roadmap creation",
            "2:00 PM - Personal development planning",
            "6:30 PM - Farewell celebration with awards",
          ],
        },
      ],
    },
    {
      title: "Sales Strategy Summit",
      type: "Sales Planning",
      days: [
        {
          title: "Day 1: Market Analysis",
          activities: [
            "8:30 AM - Data-driven breakfast & market overview",
            "10:30 AM - Competitive landscape workshop",
            "2:00 PM - Customer journey mapping session",
            "6:30 PM - Strategic dinner with regional insights",
          ],
        },
        {
          title: "Day 2: Sales Optimization",
          activities: [
            "8:00 AM - Productivity breakfast & pipeline review",
            "10:00 AM - Sales methodology refinement",
            "1:30 PM - Role-play and scenario training",
            "7:00 PM - Celebration dinner with success stories",
          ],
        },
        {
          title: "Day 3: Execution Planning",
          activities: [
            "8:30 AM - Target-setting breakfast",
            "10:30 AM - Territory and account planning",
            "2:00 PM - Action plan and commitment session",
            "6:00 PM - Launch party for new sales quarter",
          ],
        },
      ],
    },
  ];

  // Filter agendas based on active filter
  const filteredAgendas = activeFilter === "All Retreats" 
    ? sampleAgendas 
    : sampleAgendas.filter(agenda => agenda.type === activeFilter);

  return (
    <div className="min-h-screen bg-neutral-50/50 dark:bg-neutral-900">
      <ToastContainer />

      {/* EmailPopup components */}
      <EmailPopup 
        isOpen={isOffsitePopupOpen} 
        onClose={closeOffsitePopup} 
        title="Build Your Executive Offsite"
        description="Share your details to begin planning your executive retreat with our specialists."
      />
      
      <EmailPopup 
        isOpen={isAgendaPopupOpen} 
        onClose={closeAgendaPopup} 
        title={`Tailor ${selectedAgenda ? selectedAgenda : 'This'} Agenda`}
        description={`Get a customized version of the ${selectedAgenda ? selectedAgenda : ''} agenda suited to your team's specific needs and goals.`}
      />
      
      <EmailPopup 
        isOpen={isRetreatPopupOpen} 
        onClose={closeRetreatPopup} 
        title="Premium Retreat Experience"
        description="Discover what a luxury $25K/day retreat experience looks like for your team."
      />
      
      <EmailPopup 
        isOpen={isSampleAgendaPopupOpen} 
        onClose={closeSampleAgendaPopup} 
        title="EA Sample Agendas"
        description="Request our comprehensive collection of sample agendas designed specifically for executive assistants."
      />
      
      <EmailPopup 
        isOpen={isStrategySessionPopupOpen} 
        onClose={closeStrategySessionPopup} 
        title="Book a Strategy Session"
        description="Schedule a personalized consultation with our retreat planning specialists."
      />

      {/* Exit Intent Popup */}
      <ExitIntentPopup
        isOpen={showExitIntent}
        onClose={() => setShowExitIntent(false)}
      />

      {/* Innovative Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0 z-10">
          <ImageSlider
            images={[
              "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Japan/Niseko/0017/Pic01.webp",
              "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Japan/Niseko/0007/Pic01.webp",
              "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Thailand/Phuket/0027/Pic07.webp",
              "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Thailand/Phuket/0025/Pic04.webp",
            ]}
            interval={3000}
          />
        </div>

        {/* Darker backdrop for better contrast */}
        <div
          className="absolute inset-0 z-20 flex items-center justify-center bg-black/10"
          style={{
            backgroundImage:
              "linear-gradient(to top, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.5) 30%, rgba(0, 0, 0, 0.4) 60%, rgba(0, 0, 0, 0.2) 80%, transparent)",
          }}
        >
          <div className="text-center text-white max-w-4xl px-6">
            {/* Logo section */}
            <div className="mb-2 md:mb-8 flex justify-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="flex justify-center"
              >
                <div className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-primary-700/70 animate-ping"></div>
                  <div className="relative bg-primary-500 rounded-full shadow-lg border-4 border-white dark:border-primary-900 overflow-hidden w-full h-full flex items-center justify-center z-10">
                    <div className="relative w-full h-full">
                      <Image
                        src={logo}
                        alt="Logo"
                        className="object-cover"
                        fill
                        sizes="(max-width: 768px) 6rem, 8rem"
                        priority
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="flex-grow flex flex-col justify-center">
              {/* Divider with text */}
              <div className="flex items-center justify-center space-x-2 mb-4">
                <span className="h-px w-6 md:w-8 bg-primary-300"></span>
                <span className="text-primary-300 uppercase tracking-widest text-sm md:text-sm font-medium">
                  Executive Retreats Redefined
                </span>
                <span className="h-px w-6 md:w-8 bg-primary-300"></span>
              </div>

              {/* Main heading section with improved sizes for mobile */}
              <div className="relative my-4">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 md:mb-8 opacity-10 text-white/20">
                  HOTELS
                </h1>
                            <h2 className="font-serif absolute inset-0 flex items-center justify-center text-4xl md:text-5xl lg:text-6xl font-bold text-white">
              Villas were <span className="text-primary-300">Built</span>
              For This
            </h2>
              </div>

              {/* Description paragraph with increased size for mobile */}
              <p className="text-lg md:text-xl lg:text-2xl font-light text-primary-100 max-w-3xl mx-auto leading-relaxed">
                Built for breakthroughs, not buffet lines. These aren&apos;t
                hotels, they&apos;re private sanctuaries for serious teams.
              </p>
              <p className="mt-3 text-lg md:text-xl font-light">
                Private villas. Full concierge. No scheduling chaos, just
                strategic clarity in paradise.
              </p>
            </div>

            {/* Button with better vertical positioning */}
            <div className="mt-8 md:mt-10 mb-6">
              <button 
                onClick={openOffsitePopup}
                className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-md font-medium transition-all duration-300 transform hover:scale-105 text-base md:text-base"
              >
                🧭 Build My Executive Offsite
              </button>
            </div>
          </div>
        </div>

        {/* Dot Indicators - Above everything */}
        <div
          className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-50"
          style={{ zIndex: 9999 }}
        >
          {[0, 1, 2, 3, 4].map((index) => (
            <button
              key={index}
              onClick={() => {
                const dotButtons = document.querySelectorAll(".dot-button");
                if (dotButtons && dotButtons[index]) {
                  (dotButtons[index] as HTMLButtonElement).click();
                }
              }}
              className={`h-2 w-2 md:h-3 md:w-3 rounded-full transition-all bg-white/70 hover:bg-white shadow-md`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-10 left-0 right-0 flex justify-center z-40">
          <div className="animate-bounce flex flex-col items-center">
            {/* <span className="text-white/80 text-xs mb-1">Scroll Down</span> */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white/80"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Testimonial Section - With header and subheader, no background image */}
      <div className="relative py-16 md:py-20 overflow-hidden bg-neutral">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-400/50 to-transparent"></div>
        {/* <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-400/50 to-transparent"></div> */}

        {/* Decorative accent elements */}
        <div className="absolute top-1/4 left-10 w-24 h-24 rounded-full bg-primary-500/10 filter blur-xl"></div>
        <div className="absolute bottom-1/4 right-10 w-32 h-32 rounded-full bg-primary-500/10 filter blur-xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Emotional header and subheader */}
          {/* <div className="text-center mb-10 md:mb-14">
            <h2 className="font-serif text-xl md:text-2xl lg:text-3xl font-bold text-neutral-800 mb-3">
              The Difference Is{" "}
              <span className="text-primary-400">Transformational</span>
            </h2>
            <p className="text-neutral-600 text-sm md:text-base max-w-2xl mx-auto">
              When executives have the space to think boldly, companies make
              decisions that shape industries
            </p>
          </div> */}

          {/* Container with subtle glass effect */}
          <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-sm rounded-2xl border border-neutral-300/10 p-8 md:p-10 shadow-xl relative overflow-hidden">
            {/* Background image with blur effect */}
            <div className="absolute inset-0 z-0">
              <Image
                src="https://static.vecteezy.com/system/resources/thumbnails/046/883/722/small/professional-stock-image-of-a-young-businesswoman-posing-confidently-dressed-in-formal-attire-against-an-isolated-white-backdrop-perfect-for-corporate-branding-free-photo.jpg"
                alt="Background"
                fill
                className="object-cover opacity-10 blur-md"
              />
              <div className="absolute inset-0 bg-white/30 backdrop-blur-sm"></div>
            </div>
            
            {/* Content with relative positioning to appear above the background */}
            <div className="relative z-10">
              {/* Quote marks as separate elements for better styling */}
              <div className="flex justify-center mb-4">
                <div className="text-primary-400 text-5xl opacity-60">"</div>
              </div>

              <blockquote className="text-lg md:text-2xl lg:text-3xl font-light italic leading-relaxed text-neutral-800 text-center px-4 md:px-10">
                This wasn't just a getaway. It was the{" "}
                <span className="text-primary-400 font-semibold">
                  best strategic offsite
                </span>{" "}
                we've ever had.
              </blockquote>

              <div className="flex justify-center mt-4">
                <div className="text-primary-400 text-5xl opacity-60">"</div>
              </div>

              <div className="mt-8 md:mt-10 flex items-center justify-center">
                <div className="flex items-center bg-neutral-200/30 pl-3 pr-6 py-2 rounded-full backdrop-blur-sm border border-neutral-300/10">
                  <div className="h-12 w-12 md:h-14 md:w-14 rounded-full overflow-hidden relative mr-4 border-2 border-primary-400 shadow-lg">
                    <div className="absolute inset-0 -z-10 scale-150 blur-md opacity-50 bg-gradient-to-br from-primary-300 to-primary-600"></div>
                    <Image
                      src="https://static.vecteezy.com/system/resources/thumbnails/046/883/722/small/professional-stock-image-of-a-young-businesswoman-posing-confidently-dressed-in-formal-attire-against-an-isolated-white-backdrop-perfect-for-corporate-branding-free-photo.jpg"
                      alt="Chief of Staff Testimonial"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-800 text-sm md:text-base">
                      Chief of Staff
                    </p>
                    <p className="text-primary-500 text-xs md:text-sm">
                      Fortune 100 fintech
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile-Friendly Benefits Visualization with Reduced Gaps */}
      <div className="relative my-3 px-4">
        <h3 className="font-serif text-2xl md:text-3xl font-bold text-center mb-6 md:mb-8 text-neutral-800 dark:text-white">
          The <span className="text-primary-500">Villa List</span> Ecosystem
        </h3>

        <div className="relative w-full from-neutral-50 to-neutral-100 rounded-xl overflow-hidden px-3 md:px-4 py-6 md:py-8">
          {/* Background Elements */}
          <div className="absolute inset-0 bg-[url('/hexagon-pattern.png')] opacity-5"></div>
          <div className="absolute inset-0 bg-gradient-radial from-primary-500/5 to-transparent"></div>

          {/* Central Circle with Logo */}
          <div className="relative mx-auto mt-3 mb-8 w-16 h-16 md:w-24 md:h-24">
            <div className="absolute inset-0 rounded-full bg-primary-700/70 animate-ping"></div>
            <div className="w-full h-full bg-primary-500 rounded-full flex items-center justify-center shadow-lg z-10 relative border-4 border-white dark:border-primary-900 overflow-hidden">
              <Image
                src={logo}
                alt="Villa List Logo"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Direct circles with tighter spacing */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-w-5xl mx-auto">
            {/* Circle 1 */}
            <div className="flex flex-col items-center group">
              <div 
                className="w-14 h-14 md:w-16 md:h-16 bg-white dark:bg-neutral-800 rounded-full flex items-center justify-center shadow-md mb-2 border-2 border-yellow-200 dark:border-yellow-700 transition-all duration-300 hover:scale-110 cursor-pointer group-hover:shadow-lg transform hover:rotate-3"
                onClick={() => {}}
              >
                <span className="text-2xl group-hover:animate-pulse transition-transform duration-300 transform group-hover:scale-110">🔐</span>
              </div>
              <h4 className="text-sm md:text-base font-bold text-neutral-800 dark:text-white text-center mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              Total Executive Privacy
              </h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 text-center group-hover:opacity-100 transition-opacity">
                Where executive discussions remain confidential.
              </p>
              <div className="max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-300 mt-1 text-xs text-primary-500 dark:text-primary-400 text-center">
                <p>Trusted by Fortune 500 CEOs for sensitive strategic planning sessions.</p>
              </div>
            </div>

            {/* Circle 2 */}
            <div className="flex flex-col items-center group">
              <div 
                className="w-14 h-14 md:w-16 md:h-16 bg-white dark:bg-neutral-800 rounded-full flex items-center justify-center shadow-md mb-2 border-2 border-green-200 dark:border-green-700 transition-all duration-300 hover:scale-110 cursor-pointer group-hover:shadow-lg transform hover:-rotate-3"
                onClick={() => {}}
              >
                <span className="text-2xl group-hover:animate-pulse transition-transform duration-300 transform group-hover:scale-110">✓</span>
              </div>
              <h4 className="text-sm md:text-base font-bold text-neutral-800 dark:text-white text-center mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                Logistics, Perfected
              </h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 text-center group-hover:opacity-100 transition-opacity">
                Every detail handled with military precision.
              </p>
              <div className="max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-300 mt-1 text-xs text-primary-500 dark:text-primary-400 text-center">
                <p>Seamless experiences for tech unicorns and global enterprises alike.</p>
              </div>
            </div>

            {/* Circle 3 */}
            <div className="flex flex-col items-center group">
              <div 
                className="w-14 h-14 md:w-16 md:h-16 bg-white dark:bg-neutral-800 rounded-full flex items-center justify-center shadow-md mb-2 border-2 border-red-200 dark:border-red-700 transition-all duration-300 hover:scale-110 cursor-pointer group-hover:shadow-lg transform hover:rotate-3"
                onClick={() => {}}
              >
                <span className="text-2xl group-hover:animate-pulse transition-transform duration-300 transform group-hover:scale-110">🎯</span>
              </div>
              <h4 className="text-sm md:text-base font-bold text-neutral-800 dark:text-white text-center mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                Bespoke Experiences
              </h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 text-center group-hover:opacity-100 transition-opacity">
                Custom experiences that achieve your goals.
              </p>
              <div className="max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-300 mt-1 text-xs text-primary-500 dark:text-primary-400 text-center">
                <p>Crafted for leadership teams from Silicon Valley to Singapore.</p>
              </div>
            </div>

            {/* Circle 4 */}
            <div className="flex flex-col items-center group">
              <div 
                className="w-14 h-14 md:w-16 md:h-16 bg-white dark:bg-neutral-800 rounded-full flex items-center justify-center shadow-md mb-2 border-2 border-purple-200 dark:border-purple-700 transition-all duration-300 hover:scale-110 cursor-pointer group-hover:shadow-lg transform hover:-rotate-3"
                onClick={() => {}}
              >
                <span className="text-2xl group-hover:animate-pulse transition-transform duration-300 transform group-hover:scale-110">👑</span>
              </div>
              <h4 className="text-sm md:text-base font-bold text-neutral-800 dark:text-white text-center mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                Executive Dignity
              </h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 text-center group-hover:opacity-100 transition-opacity">
                No CFO sharing walls with junior staff.
              </p>
              <div className="max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-300 mt-1 text-xs text-primary-500 dark:text-primary-400 text-center">
                <p>The standard for C-suite retreats across three continents.</p>
              </div>
            </div>

            {/* Circle 5 */}
            <div className="flex flex-col items-center group">
              <div 
                className="w-14 h-14 md:w-16 md:h-16 bg-white dark:bg-neutral-800 rounded-full flex items-center justify-center shadow-md mb-2 border-2 border-blue-200 dark:border-blue-700 transition-all duration-300 hover:scale-110 cursor-pointer group-hover:shadow-lg transform hover:rotate-3"
                onClick={() => {}}
              >
                <span className="text-2xl group-hover:animate-pulse transition-transform duration-300 transform group-hover:scale-110">⚖️</span>
              </div>
              <h4 className="text-sm md:text-base font-bold text-neutral-800 dark:text-white text-center mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                Work-Life Integration
              </h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 text-center group-hover:opacity-100 transition-opacity">
                Seamless blend of productivity and leisure.
              </p>
              <div className="max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-300 mt-1 text-xs text-primary-500 dark:text-primary-400 text-center">
                <p>Preferred by innovative teams from fintech to healthcare.</p>
              </div>
            </div>

            {/* Circle 6 */}
            <div className="flex flex-col items-center group">
              <div 
                className="w-14 h-14 md:w-16 md:h-16 bg-white dark:bg-neutral-800 rounded-full flex items-center justify-center shadow-md mb-2 border-2 border-amber-200 dark:border-amber-700 transition-all duration-300 hover:scale-110 cursor-pointer group-hover:shadow-lg transform hover:-rotate-3"
                onClick={() => {}}
              >
                <span className="text-2xl group-hover:animate-pulse transition-transform duration-300 transform group-hover:scale-110">🤝</span>
              </div>
              <h4 className="text-sm md:text-base font-bold text-neutral-800 dark:text-white text-center mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              Concierge-Grade Service, 24/7
              </h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 text-center group-hover:opacity-100 transition-opacity">
                Lead the retreat, not manage the details.
              </p>
              <div className="max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-300 mt-1 text-xs text-primary-500 dark:text-primary-400 text-center">
                <p>Behind-the-scenes excellence for global leadership summits.</p>
              </div>
            </div>
          </div>

          {/* Floating decorative elements */}
          <div className="absolute top-1/4 left-1/3 w-3 h-3 rounded-full bg-primary-300/30 dark:bg-primary-700/30 animate-float-slow"></div>
          <div className="absolute bottom-1/3 right-1/4 w-2 h-2 rounded-full bg-primary-400/30 dark:bg-primary-600/30 animate-float-medium"></div>
          <div className="absolute top-2/3 right-1/3 w-3 h-3 rounded-full bg-primary-500/30 dark:bg-primary-500/30 animate-float-fast"></div>
          <div className="absolute bottom-1/4 left-1/2 w-4 h-4 rounded-full bg-primary-200/20 dark:bg-primary-800/20 animate-float-slow"></div>
        </div>

        {/* Description Text */}
        <div className="max-w-2xl mx-auto mt-8">
          <p className="text-center text-sm md:text-base text-neutral-600 dark:text-neutral-300">
            Each component of our{" "}
            <span className="font-semibold text-primary-600 dark:text-primary-400">
              Villa List Ecosystem
            </span>{" "}
            works in harmony to create executive retreats that transform your
            business.
          </p>
          <p className="text-center text-xs md:text-sm text-primary-500 dark:text-primary-400 mt-4 font-medium">
            ➤ 500+ executive teams hosted across APAC & Europe
          </p>
        </div>
      </div>

      {/* Sample Agendas Section - Improved spacing */}
      <div className="py-12 md:py-24 bg-neutral-50 dark:bg-neutral-900 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-3 md:mb-6">
              Sample Retreat Frameworks
            </h2>
            <p className="text-base md:text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              Starting points for your perfect retreats. These agendas are fully
              customizable to your company's specific objectives and executive
              preferences.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8 md:mb-12">
            <button 
              className={`px-4 py-2 ${activeFilter === "All Retreats" ? "bg-primary-500 text-white" : "bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200"} rounded-full text-sm md:text-base font-medium shadow-md  hover:text-white transition-all`}
              onClick={() => setActiveFilter("All Retreats")}
            >
              All Retreats
            </button>
            <button 
              className={`px-4 py-2 ${activeFilter === "3-Day" ? "bg-primary-500 text-white" : "bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200"} rounded-full text-sm md:text-base font-medium shadow-md  hover:text-[#a78bfa] transition-all`}
              onClick={() => setActiveFilter("3-Day")}
            >
              3-Day
            </button>
            <button 
              className={`px-4 py-2 ${activeFilter === "Wellness" ? "bg-primary-500 text-white" : "bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200"} rounded-full text-sm md:text-base font-medium shadow-md  hover:text-[#a78bfa] transition-all`}
              onClick={() => setActiveFilter("Wellness")}
            >
              Wellness
            </button>
            <button 
              className={`px-4 py-2 ${activeFilter === "Sales Planning" ? "bg-primary-500 text-white" : "bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200"} rounded-full text-sm md:text-base font-medium shadow-md  hover:text-[#a78bfa] transition-all`}
              onClick={() => setActiveFilter("Sales Planning")}
            >
              Sales Planning
            </button>
          </div>

          {/* Agenda grids using filtered data */}
          <div className="mt-10 md:mt-20 relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-20">
            <Image
              className="hidden md:block absolute inset-x-0 top-10"
              src={VectorImg}
              alt=""
            />
            {filteredAgendas.map((agenda, agendaIndex) => (
              agenda.days.map((item, id) => (
                <div
                  key={`${agendaIndex}-${id}`}
                  className="relative flex flex-col items-center max-w-xs mx-auto rounded-xl shadow-xl border border-blue-300/50 dark:border-blue-700/50 overflow-hidden transition-transform hover:scale-105 hover:shadow-2xl bg-gradient-to-br from-amber-100 via-white to-blue-50 dark:from-amber-900 dark:via-neutral-800 dark:to-blue-900 mb-8 md:mb-0"
                >
                  {/* Card content */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-blue-300/20 to-transparent rounded-bl-full"></div>
                  <div className="text-center pt-10 pr-6 pb-6 pl-6 relative w-full h-full flex flex-col">
                    <div className="absolute -left-4 bottom-10 w-16 h-16 rounded-full bg-blue-200/30 dark:bg-blue-700/20 blur-xl"></div>
                    <span className="block text-neutral-600 dark:text-neutral-300 relative z-10 flex-grow">
                      <div className="mb-3 text-sm font-medium text-primary-500">{agenda.type}</div>
                      <ul className="space-y-2 md:space-y-3 text-left text-sm md:text-base">
                        {item.activities.map((i, x) => (
                          <li
                            key={x}
                            className="border-b border-blue-100/70 dark:border-blue-800/70 pb-2 last:border-0 hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-baseline"
                          >
                            <span className="mr-2 flex-shrink-0">
                              {x === 0
                                ? "🌅"
                                : x === 1
                                ? "💼"
                                : x === 2
                                ? "🔄"
                                : "🍽️"}
                            </span>
                            <span className="flex-1">{i}</span>
                          </li>
                        ))}
                      </ul>
                    </span>
                    <div className="absolute top-0 right-1 mt-1 mb-1">
                      <span className="inline-block px-3 md:px-4 py-1 md:py-2 bg-gradient-to-r from-amber-300 to-blue-400 dark:from-amber-500 dark:to-blue-600 text-xs md:text-sm font-semibold text-white rounded-full shadow-md transform -rotate-3">
                        <h3>Day {id + 1}</h3>
                      </span>
                    </div>
                    <div className="mt-4 pt-3 border-t border-blue-100/70 dark:border-blue-800/70 text-xs text-neutral-500 dark:text-neutral-400 w-full">
                      ➤ Typically used by {agenda.type === "3-Day" ? "8–12" : agenda.type === "Wellness" ? "10-15" : "15–20"} pax | ${agenda.type === "3-Day" ? "18K–25K" : agenda.type === "Wellness" ? "20K-28K" : "22K–30K"} total
                    </div>
                  </div>
                </div>
              ))
            ))}
          </div>

          {/* Button with better spacing */}
          <div className="flex justify-center mt-6 md:mt-16">
            <button 
              onClick={() => openAgendaPopup(activeFilter !== "All Retreats" ? activeFilter : "Custom")}
              className="py-2 md:py-4 px-5 md:px-8 bg-primary-500 hover:bg-primary-600 text-white rounded-md font-medium transition duration-300 text-sm md:text-lg transform hover:scale-105"
            >
            🧠 Tailor This Agenda
            </button>
          </div>
        </div>
      </div>

      {/* Planning Kit CTA - Improved for mobile */}
      <div className="relative py-12 md:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2070&auto=format&fit=crop"
            alt="Luxury Villa Planning"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 to-black/50"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-white mb-3 md:mb-6">
              Plug-and-Play Planning Kit
            </h2>
            <p className="text-base md:text-xl text-primary-100 mb-6 md:mb-10">
              Executive assistants love our comprehensive planning resources
              that make creating the perfect executive retreat simple and
              stress-free.
            </p>
            <div className="grid grid-cols-1 gap-5 md:gap-6 md:grid-cols-2">
              <div className="bg-white/10 backdrop-blur-sm p-4 md:p-6 rounded-lg border border-white/20">
                <h3 className="text-base md:text-xl font-semibold text-white mb-2 md:mb-4">
                  Includes:
                </h3>
                <ul className="space-y-1.5 md:space-y-3 text-sm md:text-base">
                  <li className="flex items-center text-primary-100">
                    <span className="mr-2 text-primary-400 flex-shrink-0">
                      ✓
                    </span>
                    <span>Budget justification templates</span>
                  </li>
                  <li className="flex items-center text-primary-100">
                    <span className="mr-2 text-primary-400 flex-shrink-0">
                      ✓
                    </span>
                    <span>Executive briefing documents</span>
                  </li>
                  <li className="flex items-center text-primary-100">
                    <span className="mr-2 text-primary-400 flex-shrink-0">
                      ✓
                    </span>
                    <span>ROI measurement frameworks</span>
                  </li>
                  <li className="flex items-center text-primary-100">
                    <span className="mr-2 text-primary-400 flex-shrink-0">
                      ✓
                    </span>
                    <span>Comprehensive planning timelines</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col justify-center mt-4 md:mt-0">
                <button 
                  className="py-2 md:py-4 px-4 md:px-6 bg-primary-500 hover:bg-primary-600 text-white rounded-md font-medium transition duration-300 text-sm md:text-lg transform hover:scale-105"
                  onClick={handleDownloadPlanningKit}
                  disabled={isDownloading}
                >
                  {isDownloading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Downloading...
                    </span>
                  ) : (
                    "🗂 Get My Planning Kit"
                  )}
                </button>
                <p className="text-primary-200 text-xs md:text-sm mt-2 md:mt-4 text-center">
                  Complimentary for qualified corporate planners
                </p>
              </div>
            </div>
            
            {/* Trusted by top companies section */}
            <div className="mt-10 md:mt-14">
              <p className="text-primary-200 text-sm md:text-base mb-4 text-center">
                Trusted by leading companies worldwide
              </p>
              <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
                <Image 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/1200px-Google_2015_logo.svg.png" 
                  alt="Google" 
                  width={100} 
                  height={32} 
                  className="h-6 md:h-8 w-auto object-contain brightness-0 invert  transition-opacity"
                />
                <Image 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/1667px-Apple_logo_black.svg.png" 
                  alt="Apple" 
                  width={32} 
                  height={32} 
                  className="h-6 md:h-8 w-auto object-contain brightness-0 invert  transition-opacity"
                />
                <Image 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/2560px-Amazon_logo.svg.png" 
                  alt="Amazon" 
                  width={100} 
                  height={32} 
                  className="h-6 md:h-8 w-auto object-contain brightness-0 invert  transition-opacity"
                />
                <Image 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/2560px-Netflix_2015_logo.svg.png" 
                  alt="Netflix" 
                  width={100} 
                  height={32} 
                  className="h-6 md:h-8 w-auto object-contain brightness-0 invert  transition-opacity"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

         {/* Social Proof Band - Trusted By Companies */}
         <div className="relative py-10 mt-2 bg-neutral-50 dark:bg-neutral-900/50">
        <div className="container mx-auto px-4">
          <h3 className="font-serif text-center text-2xl font-semibold text-primary-600 dark:text-primary-400 mb-3">
            Elevating Executive Experiences Worldwide
          </h3>
          <p className="text-center text-xl text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto mb-12">
            Join the world's most innovative companies who trust us with their
            most important team gatherings
          </p>

          <div className="text-center mb-8">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-neutral-800 dark:text-white">
              Trusted by Teams at...
            </h3>
            <p className="text-neutral-600 dark:text-neutral-300 mt-2">
              Across tech, finance, and enterprise sectors
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-row md:justify-between md:items-center max-w-5xl mx-auto gap-8 md:gap-4 justify-items-center">
            {/* Company Logos - Colored and proportional */}
            <div className="relative w-28 h-16 md:w-32 md:h-20 group">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/800px-IBM_logo.svg.png"
                alt="IBM Logo"
                fill
                className="object-contain"
              />
              <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 -bottom-16 left-1/2 transform -translate-x-1/2 bg-neutral-800 text-white text-xs rounded py-1 px-2 w-48 text-center">
                IBM used our villas for a strategy refresh week in Bali.
              </div>
            </div>

            <div className="relative w-28 h-16 md:w-32 md:h-20 group">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Microsoft_logo_%282012%29.svg/800px-Microsoft_logo_%282012%29.svg.png"
                alt="Microsoft Logo"
                fill
                className="object-contain"
              />
              <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 -bottom-16 left-1/2 transform -translate-x-1/2 bg-neutral-800 text-white text-xs rounded py-1 px-2 w-48 text-center">
                Microsoft hosted their leadership summit at our Phuket villa.
              </div>
            </div>

            <div className="relative w-28 h-16 md:w-32 md:h-20 group">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1024px-Amazon_logo.svg.png"
                alt="Amazon Logo"
                fill
                className="object-contain"
              />
              <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 -bottom-16 left-1/2 transform -translate-x-1/2 bg-neutral-800 text-white text-xs rounded py-1 px-2 w-48 text-center">
                Amazon's product team enjoyed our Kyoto villa for innovation planning.
              </div>
            </div>

            <div className="relative w-28 h-16 md:w-32 md:h-20 group">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/800px-Google_2015_logo.svg.png"
                alt="Google Logo"
                fill
                className="object-contain"
              />
              <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 -bottom-16 left-1/2 transform -translate-x-1/2 bg-neutral-800 text-white text-xs rounded py-1 px-2 w-48 text-center">
                Google chose our Maldives villa for their executive retreat.
              </div>
            </div>

            <div className="relative w-28 h-16 md:w-32 md:h-20 group">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/800px-Apple_logo_black.svg.png"
                alt="Apple Logo"
                fill
                className="object-contain dark:invert"
              />
              <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 -bottom-16 left-1/2 transform -translate-x-1/2 bg-neutral-800 text-white text-xs rounded py-1 px-2 w-48 text-center">
                Apple's design team held a creative workshop at our Niseko villa.
              </div>
            </div>

            <div className="relative w-28 h-16 md:w-32 md:h-20 group">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/800px-Netflix_2015_logo.svg.png"
                alt="Netflix Logo"
                fill
                className="object-contain"
              />
              <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 -bottom-16 left-1/2 transform -translate-x-1/2 bg-neutral-800 text-white text-xs rounded py-1 px-2 w-48 text-center">
                Netflix conducted content strategy planning at our Bali beachfront villa.
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-xl text-neutral-600 dark:text-neutral-300 italic">
              Inspiring exceptional leadership through extraordinary
              environments
            </p>
          </div>
        </div>
      </div>

      {/* ROI Calculator Teaser */}
      <div className="relative my-12 md:my-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-neutral-50 via-primary-50/20 to-amber-50/30 dark:from-neutral-900 dark:via-primary-900/20 dark:to-amber-900/20 rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 dark:border-neutral-700 backdrop-blur-md">
            {/* Luxury decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 dark:bg-primary-900/20 rounded-full -mr-32 -mt-32 opacity-70 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-100 dark:bg-amber-900/20 rounded-full -ml-32 -mb-32 opacity-70 blur-3xl"></div>
            <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-blue-100/40 dark:bg-blue-900/10 rounded-full opacity-60 blur-2xl"></div>
            <div className="absolute bottom-1/3 right-1/4 w-40 h-40 bg-purple-100/30 dark:bg-purple-900/10 rounded-full opacity-50 blur-2xl"></div>

            {/* Subtle pattern overlay */}
            <div className="absolute inset-0 bg-[url('/subtle-luxury-pattern.png')] opacity-5 mix-blend-overlay"></div>

            <div className="relative p-8 md:p-12 z-10 backdrop-blur-sm">
              <div className="md:flex items-center justify-between">
                <div className="mb-8 md:mb-0 md:pr-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-neutral-800 dark:text-white mb-4 flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-7 w-7 mr-3 text-primary-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="font-serif bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-primary-500 dark:from-primary-400 dark:to-primary-200">
                      Justify Your Investment in 60 Seconds
                    </span>
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300 text-base md:text-lg leading-relaxed">
                    Our sophisticated ROI calculator quantifies the exceptional
                    value of luxury villa retreats compared to traditional
                    hotels. Secure stakeholder approval with compelling
                    financial insights.
                  </p>
                </div>

                <div className="flex-shrink-0">
                  <button
                    onClick={() => setIsCalculatorOpen(true)}
                    className="w-full md:w-auto py-4 px-8 bg-gradient-to-r from-primary-700 to-primary-500 text-white rounded-lg font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-xl text-base md:text-lg flex items-center justify-center group relative overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span className="absolute inset-0 bg-[url('/subtle-luxury-pattern.png')] opacity-10 mix-blend-overlay"></span>
                    {/* <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 group-hover:animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg> */}
                    💸 Calculate My ROI
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-white/40 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                  </button>
                  <div className="mt-3 text-center text-xs text-neutral-500 dark:text-neutral-400 italic">
                    Exclusive insights for discerning executives
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    

      {/* ROI Calculator Modal */}
      <ROICalculator
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
      />

     

      {/* Contact CTA - Fixed for mobile */}
      <div className="relative py-12 md:py-20">
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            className="w-full h-full object-cover"
            src="https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Japan/Niseko/0007/Pic01.webp"
            alt="Luxury villa in Niseko"
            fill
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/50 backdrop-blur-[2px]" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="font-serif text-xl md:text-3xl lg:text-4xl font-bold text-white mb-4 md:mb-6">
            Ready to Plan Your Executive Retreat?
          </h2>
          <p className="text-base md:text-xl text-primary-100 max-w-3xl mx-auto mb-4 md:mb-8">
            We tailor our approach based on your role. Select your position
            below to access the resources most relevant to you.
          </p>

          {/* Role Selector Toggle */}
          <div className="mb-8">
            <div className="flex flex-col items-center justify-center">
              <p className="text-white text-lg mb-4">I'm a...</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <button 
                  onClick={() => setSelectedRole('people')}
                  className={`px-6 py-2 rounded-full transition-all ${
                    selectedRole === 'people' 
                      ? 'bg-primary-500 text-white font-medium' 
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  Head of People
                </button>
                <button 
                  onClick={() => setSelectedRole('ea')}
                  className={`px-6 py-2 rounded-full transition-all ${
                    selectedRole === 'ea' 
                      ? 'bg-primary-500 text-white font-medium' 
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  EA / Ops Lead
                </button>
                <button 
                  onClick={() => setSelectedRole('founder')}
                  className={`px-6 py-2 rounded-full transition-all ${
                    selectedRole === 'founder' 
                      ? 'bg-primary-500 text-white font-medium' 
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  Founder / CEO
                </button>
              </div>
            </div>
          </div>

          {/* Dynamic CTA based on role */}
          {selectedRole === 'ea' && (
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 max-w-2xl mx-auto">
              <div className="h-16 w-16 bg-primary-600/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-white mb-2">
                For Executive Assistants & Ops Leads
              </h3>
              <p className="text-primary-100 mb-4">
                Access our full planning toolkit with templates, checklists, and
                resources designed to make retreat planning effortless.
              </p>
              <div className="flex flex-col space-y-3">
              <button 
                onClick={openSampleAgendaPopup}
                 className="py-3 md:py-4 px-8 md:px-10 bg-primary-500 hover:bg-primary-600 text-white rounded-md font-medium transition duration-300 text-base md:text-lg shadow-lg hover:shadow-xl"
              >
                💼 See Sample EA Agendas
              </button>
              </div>
            </div>
          )}

          {selectedRole === 'founder' && (
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 max-w-2xl mx-auto">
              <div className="h-16 w-16 bg-primary-600/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">👑</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-white mb-2">
                For Founders, CEOs & Team Leads
              </h3>
              <p className="text-primary-100 mb-4">
                Schedule a personalized strategy session to discuss your
                specific business objectives and design a retreat that delivers
                results.
              </p>
              <div className="flex flex-col space-y-3">
              <button 
                onClick={openStrategySessionPopup}
                className="py-3 md:py-4 px-8 md:px-10 bg-primary-500 hover:bg-primary-600 text-white rounded-md font-medium transition duration-300 text-base md:text-lg shadow-lg hover:shadow-xl"
              >
                📅 Book a Strategy Session
              </button>
              </div>
            </div>
          )}

          {selectedRole === 'people' && (
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 max-w-2xl mx-auto">
              <div className="h-16 w-16 bg-primary-600/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-white mb-2">
                For People & Culture Leaders
              </h3>
              <p className="text-primary-100 mb-4">
                Learn how our retreats can strengthen team dynamics, boost retention, and align with your culture initiatives.
              </p>
              <div className="flex flex-col space-y-3">
                <button 
                  onClick={openRetreatPopup}
                  className="py-3 md:py-4 px-8 md:px-10 bg-primary-500 hover:bg-primary-600 text-white rounded-md font-medium transition duration-300 text-base md:text-lg shadow-lg hover:shadow-xl"
                >
                  ✨ See What a $25K/Day Retreat Looks Like
                </button>
              </div>
            </div>
          )}

          {!selectedRole && (
            <div className="mb-6 md:mb-8">
              <button 
                onClick={openRetreatPopup}
                className="py-3 md:py-4 px-8 md:px-10 bg-primary-500 hover:bg-primary-600 text-white rounded-md font-medium transition duration-300 text-base md:text-lg shadow-lg hover:shadow-xl"
              >
                ✨ See What a $25K/Day Retreat Looks Like
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CorporateRetreatsPage;

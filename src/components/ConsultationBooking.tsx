"use client";

import React, { useState, useRef, useEffect } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { XMarkIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
import ButtonPrimary from "@/shared/ButtonPrimary";
import { Fragment } from "react";
import DatePicker from "react-datepicker";

import axios from "axios";
import { toast } from "react-toastify";
import { formatConsultationTime, getAvailableTimeSlots } from "@/utils/timeFormatter";

interface ConsultationBookingProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ConsultationData {
  name: string;
  email: string;
  company: string;
  phone: string;
  projectTypes: string[];
  consultationDate: Date | null;
  preferredTime: string;
}

const ConsultationBooking: React.FC<ConsultationBookingProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [dateTimeStep, setDateTimeStep] = useState<'date' | 'time'>('date');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  
  const [consultationData, setConsultationData] = useState<ConsultationData>({
    name: "",
    email: "",
    company: "",
    phone: "",
    projectTypes: [],
    consultationDate: null,
    preferredTime: ""
  });

  const updateConsultationData = (key: keyof ConsultationData, value: any) => {
    setConsultationData(prev => ({ ...prev, [key]: value }));
  };

  const handleDateChange = (date: Date | null) => {
    updateConsultationData('consultationDate', date);
    if (date) {
      // Use setTimeout to prevent React DOM issues
      setTimeout(() => {
        setDateTimeStep('time');
      }, 0);
    }
  };

  const handleTimeChange = (time: string) => {
    // Convert 24-hour format to 12-hour format with AM/PM
    const formattedTime = formatConsultationTime(time);
    updateConsultationData('preferredTime', formattedTime);
  };

  const handleProjectTypeToggle = (projectType: string) => {
    setConsultationData(prev => ({
      ...prev,
      projectTypes: prev.projectTypes.includes(projectType)
        ? prev.projectTypes.filter(type => type !== projectType)
        : [...prev.projectTypes, projectType]
    }));
    // Close dropdown after selection
    setIsDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const projectOptions = [
    { value: 'web-app', label: 'Web Application', emoji: '🌐', desc: 'Responsive web platforms' },
    { value: 'mobile-app', label: 'Mobile Application', emoji: '📱', desc: 'iOS & Android apps' },
    { value: 'e-commerce', label: 'E-commerce Platform', emoji: '🛒', desc: 'Online stores & marketplaces' },
    { value: 'api-backend', label: 'API & Backend', emoji: '⚙️', desc: 'Server-side solutions' },
    { value: 'ai-ml', label: 'AI/ML Solution', emoji: '🤖', desc: 'Intelligent applications' },
    { value: 'data-viz', label: 'Data Visualization', emoji: '📊', desc: 'Analytics & dashboards' }
  ];

  const validateStep = (step: number) => {
    switch (step) {
      case 1:
        return consultationData.name && consultationData.email && consultationData.projectTypes.length > 0;
      case 2:
        return consultationData.consultationDate && consultationData.preferredTime && consultationData.preferredTime !== "";
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
      if (currentStep === 1) {
        setDateTimeStep('date'); // Reset to date selection when entering step 2
      }
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
    if (currentStep === 2) {
      setDateTimeStep('date'); // Reset to date when going back
    }
  };

  const handleSubmit = async () => {
    try {
      setIsLoading(true);
      
      const response = await axios.post('/api/consultancy-request', {
        ...consultationData,
        consultationDate: consultationData.consultationDate?.toISOString(),
        message: `Consultation Request - ${consultationData.projectTypes.join(', ')}`
      });

      if (response.status === 200) {
        toast.success('🎉 Consultation booked successfully! We\'ll send you a confirmation email.');
        onClose();
        setCurrentStep(1);
        setConsultationData({
          name: "",
          email: "",
          company: "",
          phone: "",
          projectTypes: [],
          consultationDate: null,
          preferredTime: ""
        });
      }
    } catch (error) {
      console.error('Error booking consultation:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 text-gray-900 font-display">Let's get started</h3>
              <p className="text-gray-600 text-base sm:text-lg">Tell us about yourself and your project</p>
            </div>
            
            <div className="space-y-6">
              {/* Personal Information */}
              <div className="bg-gray-50 rounded-2xl p-4 sm:p-6">
                <h4 className="text-lg font-semibold mb-4 text-gray-900">Contact Information</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4338ca] focus:border-transparent bg-white shadow-sm transition-all"
                      placeholder="John Doe"
                      value={consultationData.name}
                      onChange={(e) => updateConsultationData('name', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4338ca] focus:border-transparent bg-white shadow-sm transition-all"
                      placeholder="john@company.com"
                      value={consultationData.email}
                      onChange={(e) => updateConsultationData('email', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4338ca] focus:border-transparent bg-white shadow-sm transition-all"
                      placeholder="Your Company"
                      value={consultationData.company}
                      onChange={(e) => updateConsultationData('company', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4338ca] focus:border-transparent bg-white shadow-sm transition-all"
                      placeholder="+1 (555) 123-4567"
                      value={consultationData.phone}
                      onChange={(e) => updateConsultationData('phone', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Project Information */}
              <div className="bg-gray-50 rounded-2xl p-4 sm:p-6">
                <h4 className="text-lg font-semibold mb-4 text-gray-900">What can we help you build? *</h4>
                <div className="relative" ref={dropdownRef}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Types
                  </label>
                  
                  {/* Custom Dropdown Trigger */}
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full px-3 sm:px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4338ca] focus:border-transparent bg-white shadow-sm transition-all text-left flex items-center justify-between"
                  >
                    <span className="text-gray-700 text-sm sm:text-base">
                      {consultationData.projectTypes.length === 0 
                        ? "Select services..." 
                        : `${consultationData.projectTypes.length} service${consultationData.projectTypes.length > 1 ? 's' : ''} selected`
                      }
                    </span>
                    <ChevronDownIcon 
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''} flex-shrink-0`} 
                    />
                  </button>

                  {/* Custom Dropdown Menu */}
                  {isDropdownOpen && (
                    <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 sm:max-h-64 overflow-y-auto">
                      {projectOptions.map((option, index) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => handleProjectTypeToggle(option.value)}
                          className={`w-full px-3 sm:px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center justify-between group ${
                            consultationData.projectTypes.includes(option.value) ? 'bg-[#4338ca]/5' : ''
                          } ${index === 0 ? 'rounded-t-xl' : ''} ${index === projectOptions.length - 1 ? 'rounded-b-xl' : ''}`}
                        >
                          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                            <span className="text-base sm:text-lg flex-shrink-0">{option.emoji}</span>
                            <div className="min-w-0 flex-1">
                              <div className={`font-medium text-sm sm:text-base ${
                                consultationData.projectTypes.includes(option.value) 
                                  ? 'text-[#4338ca]' 
                                  : 'text-gray-900 group-hover:text-[#4338ca]'
                              } truncate`}>
                                {option.label}
                              </div>
                              <div className="text-xs sm:text-sm text-gray-500 line-clamp-1">
                                {option.desc}
                              </div>
                            </div>
                          </div>
                          
                          {/* Checkbox */}
                          <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded border-2 flex items-center justify-center transition-all flex-shrink-0 ml-2 ${
                            consultationData.projectTypes.includes(option.value)
                              ? 'border-[#4338ca] bg-[#4338ca]'
                              : 'border-gray-300 group-hover:border-[#4338ca]'
                          }`}>
                            {consultationData.projectTypes.includes(option.value) && (
                              <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                  
                  {/* Selected Items Display */}
                  {consultationData.projectTypes.length > 0 && (
                    <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-blue-50 rounded-xl">
                      <p className="text-xs sm:text-sm text-blue-800 font-medium mb-2">Selected Services:</p>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {consultationData.projectTypes.map(type => {
                          const option = projectOptions.find(opt => opt.value === type);
                          if (!option) return null;
                          
                          return (
                            <span
                              key={type}
                              className="inline-flex items-center gap-1 px-2 sm:px-3 py-1 bg-[#4338ca] text-white text-xs font-medium rounded-full"
                            >
                              <span className="text-xs">{option.emoji}</span>
                              <span className="truncate max-w-[120px] sm:max-w-none">{option.label}</span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleProjectTypeToggle(type);
                                }}
                                className="ml-0.5 sm:ml-1 hover:bg-white/20 rounded-full p-0.5 transition-colors flex-shrink-0"
                              >
                                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                              </button>
                            </span>
                          );
                        })}
                      </div>
                      <div className="mt-2 text-xs text-blue-600">
                        💡 Click the dropdown again to add more services
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 text-gray-900 font-display">Pick your time</h3>
              <p className="text-gray-600 text-base sm:text-lg">When would you like to have your consultation?</p>
            </div>
            
            {dateTimeStep === 'date' ? (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h4 className="text-lg font-semibold mb-6 text-gray-900 text-center">Select your preferred date</h4>
                  
                  {/* Custom Modern Calendar */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    {/* Calendar Header */}
                    <div className="bg-gradient-to-r from-[#4338ca] to-[#6366f1] px-6 py-4">
                      <div className="flex justify-between items-center">
                        <button
                          type="button"
                          onClick={() => {
                            const currentDate = consultationData.consultationDate || new Date();
                            const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
                            // This would need additional state management for month navigation
                          }}
                          className="text-white hover:text-gray-200 transition-colors p-2 rounded-lg hover:bg-white/10"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                        
                        <h3 className="text-xl font-bold text-white">
                          {(consultationData.consultationDate || new Date()).toLocaleDateString('en-US', { 
                            month: 'long', 
                            year: 'numeric' 
                          })}
                        </h3>
                        
                        <button
                          type="button"
                          onClick={() => {
                            const currentDate = consultationData.consultationDate || new Date();
                            const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
                          }}
                          className="text-white hover:text-gray-200 transition-colors p-2 rounded-lg hover:bg-white/10"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>
                      
                      {/* Day Headers */}
                      <div className="grid grid-cols-7 gap-1 mt-4">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                          <div key={day} className="text-center text-white/80 text-sm font-medium py-2">
                            {day}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Calendar Body - Use DatePicker with custom styling */}
                    <div className="relative">
                      <DatePicker
                        selected={consultationData.consultationDate}
                        onChange={handleDateChange}
                        minDate={new Date()}
                        monthsShown={1}
                        showPopperArrow={false}
                        inline
                        calendarClassName="nc-calendar-date-picker-modern"
                        className="w-full"
                        dayClassName={(date) => {
                          const today = new Date();
                          const isToday = date.toDateString() === today.toDateString();
                          const isSelected = consultationData.consultationDate && 
                            date.toDateString() === consultationData.consultationDate.toDateString();
                          
                          if (isSelected) return 'bg-[#4338ca] text-white rounded-lg';
                          if (isToday) return 'bg-gray-100 text-gray-900 rounded-lg';
                          return 'hover:bg-gray-50 rounded-lg';
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center mb-4">
                  <div className="p-3 bg-blue-50 rounded-xl">
                    <p className="text-sm text-blue-800">
                      <strong>Selected date:</strong> {consultationData.consultationDate?.toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-4 text-gray-900 text-center">Choose your time slot</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {getAvailableTimeSlots().map((slot) => (
                      <button
                        key={slot.value}
                        onClick={() => handleTimeChange(slot.value)}
                        type="button"
                        className={`p-3 sm:p-4 rounded-xl border-2 text-sm sm:text-base font-semibold transition-all hover:scale-105 ${
                          consultationData.preferredTime === slot.label
                            ? 'border-[#4338ca] bg-[#4338ca] text-white shadow-lg'
                            : 'border-gray-200 hover:border-[#4338ca] hover:bg-[#4338ca] hover:text-white bg-white shadow-sm'
                        }`}
                      >
                        {slot.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={() => setDateTimeStep('date')}
                    type="button"
                    className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-all"
                  >
                    ← Change Date
                  </button>
                </div>
              </div>
            )}


          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-50" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-2xl lg:max-w-4xl transform overflow-hidden rounded-3xl bg-white p-4 sm:p-6 lg:p-8 text-left align-middle shadow-2xl transition-all">
                <div className="flex justify-between items-center mb-6 sm:mb-8">
                  <div>
                    <Dialog.Title as="h2" className="text-2xl sm:text-3xl font-bold text-gray-900 font-display">
                      Book Consultation
                    </Dialog.Title>
                    <p className="text-gray-500 mt-1 text-sm sm:text-base">Step {currentStep} of 2</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 focus:outline-none p-2 hover:bg-gray-100 rounded-full transition-all"
                  >
                    <XMarkIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="mb-6 sm:mb-8">
                  <div className="flex gap-2">
                    {[1, 2].map((step) => (
                      <div
                        key={step}
                        className={`flex-1 h-2 rounded-full transition-all duration-500 ${
                          step <= currentStep 
                            ? 'bg-gradient-to-r from-[#4338ca] to-[#6366f1]' 
                            : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2 text-xs sm:text-sm text-gray-500">
                    <span className={currentStep >= 1 ? 'text-[#4338ca] font-medium' : ''}>
                      Project Details
                    </span>
                    <span className={currentStep >= 2 ? 'text-[#4338ca] font-medium' : ''}>
                      Schedule Time
                    </span>
                  </div>
                </div>

                {/* Step Content */}
                <div className="mb-8">
                  {renderStep()}
                </div>

                {/* Navigation */}
                <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-0 pt-4 sm:pt-6">
                  <button
                    onClick={handlePrevious}
                    disabled={currentStep === 1}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                      currentStep === 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 shadow-sm'
                    }`}
                  >
                    ← Previous
                  </button>
                  
                  {currentStep < 2 ? (
                    <button
                      onClick={handleNext}
                      disabled={!validateStep(currentStep)}
                      className={`px-8 py-3 rounded-xl font-semibold transition-all shadow-lg ${
                        !validateStep(currentStep)
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-gradient-to-r from-[#4338ca] to-[#6366f1] text-white hover:from-[#3730a3] hover:to-[#4f46e5] transform hover:scale-[1.02]'
                      }`}
                    >
                      Continue →
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={isLoading || !validateStep(currentStep)}
                      className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg transform hover:scale-[1.02]"
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Booking...
                        </div>
                      ) : (
                        <>🎉 Book Consultation</>
                      )}
                    </button>
                  )}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default ConsultationBooking; 
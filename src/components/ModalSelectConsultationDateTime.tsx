"use client";

import React, { FC, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { Fragment } from "react";
import DatePicker from "react-datepicker";
import DatePickerCustomDay from "./DatePickerCustomDay";
import { getAvailableTimeSlots } from "@/utils/timeFormatter";

export interface ModalSelectConsultationDateTimeProps {
  renderChildren?: (p: { openModal: () => void }) => React.ReactNode;
  selectedDate: Date | null;
  selectedTime: string;
  onChangeDate: (date: Date | null) => void;
  onChangeTime: (time: string) => void;
  showModal: boolean;
  setShowModal: (show: boolean) => void;
}

const ModalSelectConsultationDateTime: FC<ModalSelectConsultationDateTimeProps> = ({
  renderChildren,
  selectedDate,
  selectedTime,
  onChangeDate,
  onChangeTime,
  showModal,
  setShowModal,
}) => {
  const [currentStep, setCurrentStep] = useState<'date' | 'time'>('date');
  const timeSlots = getAvailableTimeSlots();

  const openModal = () => {
    setShowModal(true);
    setCurrentStep('date');
  };

  const closeModal = () => {
    setShowModal(false);
    setCurrentStep('date');
  };

  const handleDateChange = (date: Date | null) => {
    onChangeDate(date);
    if (date) {
      setCurrentStep('time');
    }
  };

  const handleTimeSelect = (time: string) => {
    onChangeTime(time);
    closeModal();
  };

  const renderModalContent = () => {
    if (currentStep === 'date') {
      return (
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 font-display mb-2">
              Select Date
            </h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Choose your preferred consultation date
            </p>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-sm">
              <DatePicker
                selected={selectedDate}
                onChange={handleDateChange}
                minDate={new Date()}
                monthsShown={1}
                showPopperArrow={false}
                inline
                renderCustomDay={(day, date) => (
                  <DatePickerCustomDay dayOfMonth={day} date={date} />
                )}
                calendarClassName="nc-calendar-date-picker"
                className="w-full"
              />
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={closeModal}
              className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 font-display mb-2">
            Select Time
          </h3>
          <p className="text-gray-600 text-sm sm:text-base">
            Choose your preferred time slot
          </p>
          <div className="mt-3 p-3 bg-blue-50 rounded-xl">
            <p className="text-sm text-blue-800">
              <strong>Selected date:</strong> {selectedDate?.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-64 overflow-y-auto">
          {timeSlots.map((slot) => (
            <button
              key={slot.value}
              onClick={() => handleTimeSelect(slot.value)}
              className={`p-3 sm:p-4 rounded-xl border-2 text-sm sm:text-base font-semibold transition-all hover:scale-105 ${
                selectedTime === slot.value
                  ? 'border-[#4338ca] bg-[#4338ca] text-white shadow-lg'
                  : 'border-gray-200 hover:border-[#4338ca] hover:bg-[#4338ca] hover:text-white bg-white shadow-sm'
              }`}
            >
              {slot.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => setCurrentStep('date')}
            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-all"
          >
            ← Change Date
          </button>
          <button
            onClick={closeModal}
            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {renderChildren && renderChildren({ openModal })}
      
      <Transition appear show={showModal} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm" />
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
                <Dialog.Panel className="w-full max-w-md sm:max-w-lg transform overflow-hidden rounded-3xl bg-white p-6 sm:p-8 text-left align-middle shadow-2xl transition-all">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex space-x-2">
                      <div className={`w-3 h-3 rounded-full transition-all ${
                        currentStep === 'date' ? 'bg-[#4338ca]' : 'bg-gray-300'
                      }`}></div>
                      <div className={`w-3 h-3 rounded-full transition-all ${
                        currentStep === 'time' ? 'bg-[#4338ca]' : 'bg-gray-300'
                      }`}></div>
                    </div>
                    <button
                      onClick={closeModal}
                      className="text-gray-400 hover:text-gray-600 focus:outline-none p-2 hover:bg-gray-100 rounded-full transition-all"
                    >
                      <XMarkIcon className="h-5 w-5" />
                    </button>
                  </div>

                  {renderModalContent()}
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};

export default ModalSelectConsultationDateTime; 
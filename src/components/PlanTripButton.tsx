"use client"

import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { IoClose } from 'react-icons/io5';
import { RiRobot2Fill } from 'react-icons/ri';
import { FaCog, FaRocket } from 'react-icons/fa';

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" aria-hidden="true" />
      
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-lg rounded-3xl bg-white shadow-2xl overflow-hidden border border-gray-100 transform transition-all">
          {/* Header */}
          <div className="relative p-8 bg-gradient-to-br from-[#4338ca] to-[#6366f1] text-white">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/80 hover:text-white focus:outline-none bg-white/10 hover:bg-white/20 rounded-full p-2 transition-all"
            >
              <IoClose className="text-xl" />
            </button>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <RiRobot2Fill className="text-3xl text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-2">NOR Assistant</h2>
              <p className="text-white/90 text-sm">Your AI-powered development companion</p>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-8 text-center">
            <div className="mb-6">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCog className="text-3xl text-gray-400 animate-spin" style={{ animationDuration: '3s' }} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Under Construction</h3>
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                We're building something amazing! Our AI assistant is currently being developed to provide you with expert guidance on your software projects.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-[#4338ca]/10 to-[#6366f1]/10 rounded-2xl p-6 border border-[#4338ca]/20">
                <div className="flex items-center justify-center mb-3">
                  <FaRocket className="text-2xl text-[#4338ca] mr-3" />
                  <h4 className="text-lg font-semibold text-gray-900">Coming Soon</h4>
                </div>
                <ul className="text-sm text-gray-600 space-y-2 text-left">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#4338ca] rounded-full mr-3"></div>
                    Project consultation & planning
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#4338ca] rounded-full mr-3"></div>
                    Technology recommendations
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#4338ca] rounded-full mr-3"></div>
                    Development timeline estimation
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#4338ca] rounded-full mr-3"></div>
                    Real-time project support
                  </li>
                </ul>
              </div>
              
              <p className="text-xs text-gray-500">
                Stay tuned for updates! In the meantime, feel free to{' '}
                <button 
                  onClick={onClose}
                  className="text-[#4338ca] hover:text-[#3730a3] font-medium underline"
                >
                  explore our services
                </button>
                {' '}or book a consultation.
              </p>
            </div>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

const PlanTripButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 sm:bottom-10 sm:right-10 z-40 rounded-full bg-gradient-to-r from-[#4338ca] to-[#6366f1] p-4 text-white shadow-lg hover:shadow-xl hover:from-[#3730a3] hover:to-[#4f46e5] transform transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#4338ca] focus:ring-opacity-50 flex items-center justify-center"
        aria-label="Open NOR Assistant"
      >
        <RiRobot2Fill className="text-2xl" />
      </button>

      <ChatBot isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

export default PlanTripButton;
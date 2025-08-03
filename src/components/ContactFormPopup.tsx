import React, { useRef, useEffect } from "react";
import { 
  FaEnvelope, 
  FaPhone, 
  FaTimes,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaYoutube,
  FaTiktok,
  FaTelegram,
  FaMapMarkerAlt
} from "react-icons/fa";

interface ContactFormPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactFormPopup: React.FC<ContactFormPopupProps> = ({
  isOpen,
  onClose,
}) => {
  const popupRef = useRef<HTMLDivElement>(null);

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Prevent scrolling when popup is open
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm transition-opacity">
      <div
        ref={popupRef}
        className="relative w-full max-w-lg bg-neutral-900 rounded-2xl shadow-2xl p-8 mx-4 animate-fade-in-up"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <FaTimes className="w-5 h-5" />
        </button>

        <h2 className="font-playfair text-3xl font-bold text-white mb-8 text-center">
          Get in Touch
        </h2>

        <div className="space-y-8">
          {/* Contact Info */}
          <div className="space-y-5">
            <h3 className="text-xl font-semibold text-white mb-4">
              Contact Us
            </h3>
            
            <ul className="space-y-5">
              <li className="flex items-center">
                <span className="text-gray-400 text-lg w-52 flex items-center">
                  <img src="https://flagcdn.com/w20/au.png" alt="Australia Flag" className="w-5 h-3.5 mr-2" /> AU
                </span>
                <a
                  href="tel:+61279122347"
                  className="text-sm text-white/70 hover:text-white transition-colors duration-300 hover:decoration-purple-300 hover:underline"
                >
                  +61 2 7912 2347
                </a>
              </li>
              <li className="flex items-center">
                <span className="text-gray-400 text-lg w-52 flex items-center">
                  <img src="https://flagcdn.com/w20/id.png" alt="Indonesia Flag" className="w-5 h-3.5 mr-2" /> ID
                </span>
                <a
                  href="tel:+62361737498"
                  className="text-sm text-white/70 hover:text-white transition-colors duration-300 hover:decoration-purple-300 hover:underline"
                >
                  +62 361 737 498
                </a>
              </li>
              <li className="flex items-center">
                <span className="text-gray-400 text-lg w-52 flex items-center">
                  <img src="https://flagcdn.com/w20/th.png" alt="Thailand Flag" className="w-5 h-3.5 mr-2" /> TH
                </span>
                <a
                  href="tel:+66818932442"
                  className="text-sm text-white/70 hover:text-white transition-colors duration-300 hover:decoration-purple-300 hover:underline"
                >
                  +66 81 893 2442
                </a>
              </li>
              <li className="flex items-center">
                <span className="text-gray-400 text-lg w-52 flex items-center">
                  <img src="https://flagcdn.com/w20/sg.png" alt="Singapore Flag" className="w-5 h-3.5 mr-2" /> SG
                </span>
                <a
                  href="tel:+6531634477"
                  className="text-sm text-white/70 hover:text-white transition-colors duration-300 hover:decoration-purple-300 hover:underline"
                >
                  +65 3163 4477
                </a>
              </li>
              <li className="flex items-center">
                <span className="text-gray-400 text-lg w-52 flex items-center">
                  🌎 Other Countries
                </span>
                <a
                  href="tel:+61279122347"
                  className="text-sm text-white/70 hover:text-white transition-colors duration-300 hover:decoration-purple-300 hover:underline"
                >
                  +61 2 7912 2347
                </a>
              </li>
            </ul>
            
            <div className="pt-4">
              <div className="flex items-center gap-3 mb-4">
                <FaEnvelope className="text-yellow-500" />
                <a
                  href="mailto:contact@nortech.dev"
                  className="text-white/70 hover:text-white transition-colors duration-300 hover:decoration-purple-300 hover:underline"
                >
                  contact@nortech.dev
                </a>
              </div>
              
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-yellow-500" />
                <span className="text-white/70">
                  Unit 03, 8/F., Greenfield Tower, Concordia Plaza, No.1 Science
                  Museum Road, KL, Hong Kong
                </span>
              </div>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="pt-4 border-t border-gray-800">
            <h3 className="text-xl font-semibold text-white mb-4">
              Connect with us
            </h3>
            <div className="flex gap-6 mb-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-2xl hover:decoration-purple-300 hover:underline"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-2xl hover:decoration-purple-300 hover:underline"
              >
                <FaInstagram />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-2xl hover:decoration-purple-300 hover:underline"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-2xl hover:decoration-purple-300 hover:underline"
              >
                <FaPinterestP />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-2xl hover:decoration-purple-300 hover:underline"
              >
                <FaYoutube />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-2xl hover:decoration-purple-300 hover:underline"
              >
                <FaTiktok />
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-2xl hover:decoration-purple-300 hover:underline"
              >
                <FaTelegram />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactFormPopup; 
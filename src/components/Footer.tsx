import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaTwitter,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
import {
  FaCode,
  FaRocket,
  FaUsers,
  FaShieldAlt,
  FaEnvelope,
  FaHandshake,
} from "react-icons/fa";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-gray-300 py-16">
      <div className="container mx-auto px-8 max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 xl:gap-24">
          {/* About us column */}
          <div className="space-y-8">
            <h3 className="font-playfair text-white text-2xl font-semibold">About us</h3>
            <p className="text-gray-400 leading-relaxed text-lg">
              We're a team of passionate developers and technology consultants 
              dedicated to building scalable software solutions that drive business growth.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex items-center gap-3 text-base text-gray-400">
                <FaCode className="text-blue-500 text-xl" />
                <span>Expert Development</span>
              </div>
              <div className="flex items-center gap-3 text-base text-gray-400">
                <FaRocket className="text-blue-500 text-xl" />
                <span>Rapid Delivery</span>
              </div>
              <div className="flex items-center gap-3 text-base text-gray-400">
                <FaUsers className="text-blue-500 text-xl" />
                <span>Dedicated Team</span>
              </div>
              <div className="flex items-center gap-3 text-base text-gray-400">
                <FaShieldAlt className="text-blue-500 text-xl" />
                <span>Quality Assurance</span>
              </div>
            </div>
          </div>

          {/* Get in touch column */}
          <div className="space-y-8">
            <h3 className="font-playfair text-white text-2xl font-semibold">Get in touch</h3>
            <p className="text-gray-400 mb-6 text-lg">
              Ready to start your project?
            </p>
            <ul className="space-y-5">
              <li className="flex items-center">
                <span className="text-gray-400 text-lg w-52 flex items-center">
                  <img src="https://flagcdn.com/w20/us.png" alt="US Flag" className="w-5 h-3.5 mr-2" /> 🇺🇸 US
                </span>
                <a
                  href="tel:+1234567890"
                  className="text-sm text-white/70 hover:text-white transition-colors duration-300 hover:decoration-purple-300 hover:underline"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center">
                <span className="text-gray-400 text-lg w-52 flex items-center">
                  <img src="https://flagcdn.com/w20/gb.png" alt="UK Flag" className="w-5 h-3.5 mr-2" /> 🇬🇧 UK
                </span>
                <a
                  href="tel:+44123456789"
                  className="text-sm text-white/70 hover:text-white transition-colors duration-300 hover:decoration-purple-300 hover:underline"
                >
                  +44 123 456 789
                </a>
              </li>
              <li className="flex items-center">
                <span className="text-gray-400 text-lg w-52 flex items-center">
                  <img src="https://flagcdn.com/w20/ca.png" alt="Canada Flag" className="w-5 h-3.5 mr-2" /> 🇨🇦 CA
                </span>
                <a
                  href="tel:+1234567890"
                  className="text-sm text-white/70 hover:text-white transition-colors duration-300 hover:decoration-purple-300 hover:underline"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center">
                <span className="text-gray-400 text-lg w-52 flex items-center">
                  🌎 Remote Work
                </span>
                <a
                  href="mailto:hello@yourcompany.com"
                  className="text-sm text-white/70 hover:text-white transition-colors duration-300 hover:decoration-purple-300 hover:underline"
                >
                  hello@yourcompany.com
                </a>
              </li>
            </ul>
          </div>

          {/* Connect with us column */}
          <div className="space-y-8">
            <h3 className="font-playfair text-white text-2xl font-semibold">
              Connect with us
            </h3>
            <div className="flex gap-6 mb-10">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-2xl hover:decoration-purple-300 hover:underline"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-2xl hover:decoration-purple-300 hover:underline"
              >
                <FaGithub />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-2xl hover:decoration-purple-300 hover:underline"
              >
                <FaTwitter />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-2xl hover:decoration-purple-300 hover:underline"
              >
                <FaYoutube />
              </a>
            </div>

            <ul className="space-y-4 mb-8">
              <li>
                <a
                  href="mailto:hello@yourcompany.com"
                  className="text-gray-400 hover:text-white transition-colors duration-300 text-lg hover:decoration-purple-300 hover:underline"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/careers"
                  className="text-gray-400 hover:text-white transition-colors duration-300 text-lg hover:decoration-purple-300 hover:underline"
                >
                  Join Our Team
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  className="text-gray-400 hover:text-white transition-colors duration-300 text-lg hover:decoration-purple-300 hover:underline"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>

            <div className="border-t border-gray-800 pt-8 mt-8">
              <p className="text-sm text-gray-400 mb-3">
                Remote-first company serving clients worldwide
              </p>
              <p className="text-sm text-gray-400 mb-6">
                Copyright ©{currentYear} Your Company Name. All rights reserved.
              </p>
              <div className="flex gap-6 text-base">
                <a
                  href="/terms"
                  className="text-gray-400 hover:text-white transition-colors duration-300 hover:decoration-purple-300 hover:underline"
                >
                  Terms of Service
                </a>
                <span className="text-gray-600">•</span>
                <a
                  href="/privacy"
                  className="text-gray-400 hover:text-white transition-colors duration-300 hover:decoration-purple-300 hover:underline"
                >
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

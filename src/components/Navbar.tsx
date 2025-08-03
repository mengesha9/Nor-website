"use client";

import { useState, useEffect, Fragment, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Switch, Menu, Transition } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { PhoneIcon } from "@heroicons/react/24/outline";

import languageIcon from "@/images/language-icon.svg";
import Script from "next/script";
import ScriptLoader from "@/components/ScriptLoader";

// Add interface for component props
interface NavbarProps {
  whiteBackground?: boolean;
}

const languages = {
  en: { abbr: "EN", flag: "🇺🇸" },
  es: { abbr: "ES", flag: "🇪🇸" },
};

const Navbar = ({ whiteBackground = false }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const translateElementRef = useRef<HTMLDivElement>(null);

  const isListingDetailPage = pathname?.includes("/properties/");
  const [currentLang, setCurrentLang] = useState("en");

  const [isMobile, setIsMobile] = useState(false);

  // Add effect to detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // Typical breakpoint for mobile
    };

    // Initial check
    checkMobile();

    // Add listener for window resize
    window.addEventListener("resize", checkMobile);

    // Cleanup
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



  const navItems = [
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "#contact" },
    { name: "Blog", href: "#blog" },
  ];

  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        const navbarHeight = 80; // Approximate navbar height
        const elementPosition = element.offsetTop - navbarHeight;
        
        window.scrollTo({
          top: elementPosition,
          behavior: 'smooth'
        });
      }
    } else {
      // Handle page navigation
      router.push(href);
    }
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    // Add custom styling for Google Translate element after component mounts
    const style = document.createElement("style");
    style.innerHTML = `
      /* Google Translate Element Styling */
      #google_translate_element {
        min-width: 40px;
        margin: 0 auto;
        position: relative;
      }
      
      /* Position on the left side on mobile */
      @media (max-width: 768px) {
        #google_translate_element {
          position: relative;
          left: auto !important;
          transform: none;
          top: auto;
          bottom: auto;
          margin: 0;
          height: auto;
          z-index: 10;
        }
      }
      
      .goog-te-gadget {
        font-family: inherit !important;
        color: transparent !important;
      }
      
      /* Hide the original text in the language selector completely */
      .goog-te-gadget-simple .VIpgJd-ZVi9od-xl07Ob-lTBxed span:first-child {
        display: none !important;
      }
      
      /* For the dropdown style - fully transparent */
      .goog-te-gadget-simple {
        background-color: transparent !important;
        border: none !important;
        box-shadow: none !important;
        padding: 0.375rem !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
      }
      
      /* Remove the text icon and replace with SVG icon */
      .goog-te-gadget-simple:before {
        content: '' !important;
        display: none !important;
      }
      
      /* Add SVG icon via background image to prevent issues */
      #google_translate_element .goog-te-gadget-simple:after {
        content: '' !important;
        display: inline-block !important;
        width: 36px !important;
        height: 36px !important;
        background-image: url('/language-icon.svg') !important;
        background-size: contain !important;
        background-repeat: no-repeat !important;
        background-position: center !important;
        filter: invert(${whiteBackground ? '0' : '1'}) !important;
        opacity: ${whiteBackground ? '0.85' : '1'} !important;
        transform: scale(1.2) !important;
        transition: transform 0.2s ease-in-out !important;
      }
      
      /* Add hover effect to the icon */
      #google_translate_element .goog-te-gadget-simple:hover:after {
        transform: scale(1.3) !important;
      }
      
      /* Remove the Google icon completely */
      .goog-te-gadget-icon {
        display: none !important;
      }
      
      /* Style the language selector text - Dark background */
      body:not(.white-bg) .goog-te-gadget-simple .VIpgJd-ZVi9od-xl07Ob-lTBxed {
        color: white !important;
      }
      
      body:not(.white-bg) .goog-te-gadget-simple .VIpgJd-ZVi9od-xl07Ob-lTBxed span {
        color: white !important;
      }
      
      body:not(.white-bg) .goog-te-gadget-simple span[style*="color: rgb(155, 155, 155)"] {
        color: white !important;
        opacity: 0.8 !important;
      }
      
      /* Style the language selector text - White background */
      body.white-bg .goog-te-gadget-simple .VIpgJd-ZVi9od-xl07Ob-lTBxed {
        color: #333 !important;
      }
      
      body.white-bg .goog-te-gadget-simple .VIpgJd-ZVi9od-xl07Ob-lTBxed span {
        color: #333 !important;
      }
      
      body.white-bg .goog-te-gadget-simple span[style*="color: rgb(155, 155, 155)"] {
        color: #666 !important;
        opacity: 0.8 !important;
      }
      
      /* Common style for language selector text */
      .goog-te-gadget-simple .VIpgJd-ZVi9od-xl07Ob-lTBxed {
        text-decoration: none !important;
        font-weight: 500 !important;
        display: flex !important;
        align-items: center !important;
      }
      
      /* Hide the language text */
      .goog-te-gadget-simple .VIpgJd-ZVi9od-xl07Ob-lTBxed span {
        display: none !important;
      }
      
      /* Style the dropdown arrow - keep it visible */
      .goog-te-gadget-simple span[style*="color: rgb(155, 155, 155)"] {
        display: none !important;
      }
      
      /* Hide the vertical bar completely */
      .goog-te-gadget-simple span[style*="border-left"] {
        display: none !important;
      }
      
      /* Dropdown menu styling */
      .goog-te-menu-frame {
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06) !important;
        border-radius: 0.5rem !important;
        max-width: 150px !important;
      }
      
      /* Make sure the dropdown is properly positioned on mobile */
      @media (max-width: 768px) {
        .goog-te-menu-frame {
          right: 0 !important; /* Align with the selector on the right */
          left: auto !important;
          transform: none !important;
        }
      }
      
      /* Styling for dropdown list items */
      .goog-te-menu2-item div, .goog-te-menu2-item:link div, .goog-te-menu2-item:visited div, .goog-te-menu2-item:active div {
        font-family: 'Inter', sans-serif !important;
        font-size: 14px !important;
        padding: 8px 12px !important;
        position: relative !important;
      }
      
      /* Styling for the dropdown container */
      .goog-te-menu2 {
        padding: 8px 0 !important;
        border: none !important;
        background-color: white !important;
        border-radius: 0.5rem !important;
      }
      
      /* Add flags to the language options */
      .goog-te-menu2-item div:lang(en):before {
        content: '🇺🇸 ' !important;
        margin-right: 8px !important;
      }
      
      .goog-te-menu2-item div:lang(es):before {
        content: '🇪🇸 ' !important;
        margin-right: 8px !important;
      }
      
      .goog-te-menu2-item div:lang(it):before {
        content: '🇮🇹 ' !important;
        margin-right: 8px !important;
      }
      
      .goog-te-menu2-item div:lang(th):before {
        content: '🇹🇭 ' !important;
        margin-right: 8px !important;
      }
      
      .goog-te-menu2-item div:lang(ja):before {
        content: '🇯🇵 ' !important;
        margin-right: 8px !important;
      }
      
      .goog-te-menu2-item div:lang(am):before {
        content: '🇪🇹 ' !important;
        margin-right: 8px !important;
      }
      
      .goog-te-menu2-item div:lang(om):before {
        content: '🇪🇹 ' !important;
        margin-right: 8px !important;
      }
      
      .goog-te-menu2-item div:lang(ti):before {
        content: '🇪🇹 ' !important;
        margin-right: 8px !important;
      }
      
      /* Enhance the language selector with better hover and selection effects */
      .goog-te-menu2-item:hover {
        background-color: #f3f4f6 !important;
      }
      
      .goog-te-menu2-item-selected {
        background-color: #f0f9ff !important;
      }
      
      .goog-te-menu2-item-selected div {
        font-weight: 600 !important;
        color: #0284c7 !important;
      }
      
      /* Custom styling for better language labels */
      .goog-te-menu2-item div:lang(en):after {
        content: ' English' !important;
      }
      
      .goog-te-menu2-item div:lang(es):after {
        content: ' Español' !important;
      }
      
      .goog-te-menu2-item div:lang(it):after {
        content: ' Italiano' !important;
      }
      
      .goog-te-menu2-item div:lang(th):after {
        content: ' ไทย' !important;
      }
      
      .goog-te-menu2-item div:lang(ja):after {
        content: ' 日本語' !important;
      }
      
      .goog-te-menu2-item div:lang(am):after {
        content: ' አማርኛ' !important;
      }
      
      .goog-te-menu2-item div:lang(om):after {
        content: ' Oromiffa' !important;
      }
      
      .goog-te-menu2-item div:lang(ti):after {
        content: ' ትግርኛ' !important;
      }
      
      /* Hide original content to replace with our custom styled version */
      .goog-te-menu2-item div span {
        display: none !important;
      }
    `;
    document.head.appendChild(style);

    // Add or remove white-bg class based on whiteBackground prop
    if (whiteBackground) {
      document.body.classList.add("white-bg");
    } else {
      document.body.classList.remove("white-bg");
    }

    return () => {
      document.head.removeChild(style);
      document.body.classList.remove("white-bg");
    };
  }, [whiteBackground]); // Add whiteBackground as a dependency

  // Determine text color based on background
  const textColor = whiteBackground ? "text-gray-800" : "text-white";
  const hoverTextColor = whiteBackground
    ? "hover:text-primary-600"
    : "hover:text-primary-400";
  const activeTextColor = whiteBackground
    ? "text-primary-600"
    : "text-primary-400";
  const mobileMenuBg = whiteBackground
    ? "bg-white/95 backdrop-blur-xl"
    : "bg-black/50 backdrop-blur-xl";
  const buttonHoverBg = whiteBackground
    ? "hover:bg-gray-100"
    : "hover:bg-white/10";

  return (
    <nav className={`absolute w-full z-50 transition-all duration-300 `}>
      <div
        className={`transition-all duration-300 ${
          whiteBackground ? "bg-white/95" : ""
        }`}
      >
        <div
          className={`${
            isMobileMenuOpen ? mobileMenuBg : ""
          } w-full mx-auto`}
        >
          <div className="flex items-center justify-between h-20 w-full px-0 md:pl-0 md:pr-6 lg:pr-8">
            {/* Mobile: Left side - Logo | Desktop: Logo on left */}
            <div className="flex items-center flex-shrink-0">
              {/* Mobile Logo - only visible on mobile, positioned on left */}
              <div className="md:hidden flex-shrink-0 flex items-center">
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="flex items-center"
                >
                  <div className="relative w-52 h-24">
                    <Image
                      src="/nor (1).png"
                      alt="NOR Logo"
                      fill
                      className={`object-contain ${whiteBackground ? '' : 'brightness-0 invert'}`}
                      priority
                    />
                  </div>
                </button>
              </div>

              {/* Desktop Logo - hidden on mobile */}
              <div className="hidden md:flex flex-shrink-0 items-center">
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="flex items-center"
                >
                  <div className="relative w-64 h-28 sm:w-72 sm:h-32 md:w-80 md:h-32 lg:w-88 lg:h-36">
                    <Image
                      src="/nor (1).png"
                      alt="NOR Logo"
                      fill
                      className={`object-contain ${whiteBackground ? '' : 'brightness-0 invert'}`}
                      priority
                    />
                  </div>
                </button>
              </div>
            </div>

            {/* Desktop Navigation - Center */}
            <div className="hidden md:flex items-center justify-center flex-1 space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.href as string)}
                  className={`text-lg font-serif uppercase font-semibold tracking-wide transition-all duration-200 relative group ${textColor} ${
                    pathname === item.href ? activeTextColor : ""
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-primary-400 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out shadow-md shadow-primary-500/50 group-hover:shadow-lg group-hover:shadow-primary-500/60 ${
                      pathname === item.href ? "scale-x-100 shadow-lg shadow-primary-500/60" : ""
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Mobile: Right side - Language selector & Mobile menu | Desktop: Right side - Language selector */}
            <div className="flex items-center space-x-1 flex-shrink-0">
              {/* Language Selector - visible on mobile, positioned on right */}
              <div className="flex items-center md:hidden">
                <div
                  id="google_translate_element"
                  className="relative transform transition-all duration-200 hover:scale-105"
                ></div>
              </div>

              {/* Mobile menu button - only visible on mobile */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className={`inline-flex items-center justify-center p-1 rounded-md ${textColor} ${hoverTextColor} ${buttonHoverBg} focus:outline-none transition-colors duration-200`}
                >
                  <span className="sr-only">Open main menu</span>
                  {!isMobileMenuOpen ? (
                    <svg
                      className="block h-6 w-6"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="block h-6 w-6"
                      xmlns="http://www.w3.org/2000/svg"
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
                  )}
                </button>
              </div>

              {/* Desktop Language Selector - hidden on mobile */}
              <div className="hidden md:flex items-center">
                <div
                  id="google_translate_element"
                  className="relative transform transition-all duration-200 hover:scale-105"
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 overflow-y-auto" onClick={(e) => e.target === e.currentTarget && setIsMobileMenuOpen(false)}>
            <div className={`absolute right-0 top-0 h-full w-3/4 ${mobileMenuBg} shadow-xl transform transition-transform duration-300 ease-in-out`}>
              <div className="px-4 py-6 space-y-3">
                {/* Close button */}
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`absolute top-4 right-4 p-2 rounded-full ${buttonHoverBg} transition-colors duration-200`}
                  aria-label="Close menu"
                >
                  <svg className={`block h-6 w-6 ${textColor}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item.href as string)}
                    className={`flex items-center px-3 py-3 rounded-md text-lg font-semibold tracking-wide transition-colors duration-200 ${textColor} ${buttonHoverBg} ${
                      pathname === item.href ? activeTextColor : ""
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
                
                {/* Contact shortcut */}
                <a 
                  href="https://wa.me/+1234567890" 
                  className={`flex items-center space-x-3 px-3 py-3 rounded-md text-lg font-semibold tracking-wide transition-colors duration-200 ${textColor} ${buttonHoverBg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-green-500">
                    <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
                  </svg>
                  <span>Contact Us</span>
                </a>


                {/* Language buttons in mobile menu */}
                <div className="flex items-center justify-center py-3">
                  <div
                    id="mobile_google_translate_element"
                    className="relative transform transition-all duration-200 hover:scale-105"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <Script id="google-translate-init" strategy="afterInteractive">
        {`
          function googleTranslateElementInit() {
            // Initialize the main translator
            new google.translate.TranslateElement({
              pageLanguage: 'en',
              includedLanguages: 'en,es,it,th,ja,am,om,ti',
              layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
              autoDisplay: false,
              multilanguagePage: true
            }, 'google_translate_element');
            
            // Initialize the mobile drawer translator (hidden but functional)
            new google.translate.TranslateElement({
              pageLanguage: 'en',
              includedLanguages: 'en,es,it,th,ja,am,om,ti',
              layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
              autoDisplay: false,
              multilanguagePage: true
            }, 'mobile_google_translate_element');
            
            // Fix display issues for desktop element
            const fixDisplayIssues = () => {
              const gadgetSimple = document.querySelector('#google_translate_element .goog-te-gadget-simple');
              
              if (gadgetSimple) {
                // Remove Google icon
                const googleIcon = gadgetSimple.querySelector('img.goog-te-gadget-icon');
                if (googleIcon) {
                  googleIcon.remove();
                }
                
                // Remove all img elements
                const imgs = gadgetSimple.querySelectorAll('img');
                imgs.forEach(img => {
                  img.remove();
                });
                
                // Remove the vertical bar
                const verticalBar = gadgetSimple.querySelector('span[style*="border-left"]');
                if (verticalBar) {
                  verticalBar.remove();
                }
                
                // Make sure the button has flex layout
                gadgetSimple.style.display = 'flex';
                gadgetSimple.style.alignItems = 'center';
                gadgetSimple.style.gap = '8px';
              }
            };
            
            // Run immediately and periodically for desktop element
            setTimeout(fixDisplayIssues, 300);
            setInterval(fixDisplayIssues, 1000);
            
            // Expose method to change language programmatically
            window.changeGoogleTranslateLanguage = function(langCode) {
              // Get both desktop and mobile selects
              const selects = document.querySelectorAll('.goog-te-combo');
              
              selects.forEach(select => {
                if (select) {
                  select.value = langCode;
                  select.dispatchEvent(new Event('change', { bubbles: true }));
                }
              });
            };
          }
        `}
      </Script>

      <ScriptLoader
        id="google-translate-api"
        src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
      />
    </nav>
  );
};

export default Navbar;

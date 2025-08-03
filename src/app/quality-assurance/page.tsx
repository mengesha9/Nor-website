"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FaShieldAlt, FaCheck, FaSearch, FaUserCheck, FaStar, FaLock, FaTimesCircle, FaUserAlt, FaDollarSign, FaCamera } from "react-icons/fa";
import logo from "@/images/logo.jpg";
import EmailPopup from "@/components/EmailPopup";

// Using system fonts for better build reliability

// Update the ImageSlider component to match the simplified version
const ImageSlider = ({ images, interval = 3000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(Array(images.length).fill(false));
  const [allImagesLoaded, setAllImagesLoaded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  useEffect(() => {
    if (imagesLoaded.every(loaded => loaded) && imagesLoaded.length === images.length) {
      setAllImagesLoaded(true);
    }
  }, [imagesLoaded, images.length]);

  const handleImageLoad = (index) => {
    setImagesLoaded(prev => {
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
          className={`absolute inset-0 transition-opacity duration-1000 ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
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
              objectFit: 'cover',
              maxHeight: '100vh',
              width: '100%'
            }}
          />
        </div>
      ))}
    </div>
  );
};

// Create Modal Component
const ChecklistModal = ({ isOpen, onClose, category }) => {
  if (!isOpen) return null;
  
  const categoryData = {
    "Safety & Security": {
      icon: <FaShieldAlt className="text-3xl text-primary-500" />,
      description: "Our comprehensive safety and security checks ensure that every property meets our rigorous standards, giving you complete peace of mind during your stay.",
      mainChecks: [
        "Perimeter security and access control systems",
        "Emergency response protocols and verification",
        "Fire safety systems and equipment",
        "Secured entry points and monitoring systems",
        "Communications backup and emergency procedures",
        "Local security situation assessment",
        "Staff security training verification",
        "Safe storage facilities and options"
      ],
      subCategories: [
        {
          name: "Physical Security",
          checks: ["Perimeter barriers", "Entry point security", "Window security measures", "Safe rooms availability"]
        },
        {
          name: "Electronic Security",
          checks: ["CCTV coverage", "Alarm systems", "Motion sensors", "Remote monitoring"]
        },
        {
          name: "Emergency Preparedness",
          checks: ["Evacuation routes", "First aid provisions", "Emergency contacts", "Power backup systems"]
        }
      ]
    },
    "Owner Vetting": {
      icon: <FaUserCheck className="text-3xl text-primary-500" />,
      description: "We meticulously vet all property owners through a rigorous process that ensures accountability, transparency, and exceptional service.",
      mainChecks: [
        "Comprehensive background checks",
        "Property ownership verification",
        "Service history and guest satisfaction",
        "Response time and availability testing",
        "Financial stability assessment",
        "Commitment to maintenance standards",
        "Regulatory compliance verification",
        "Ethical business practices evaluation"
      ],
      subCategories: [
        {
          name: "Background Verification",
          checks: ["Identity verification", "Criminal background checks", "Financial stability", "Professional references"]
        },
        {
          name: "Service Standards",
          checks: ["Response time metrics", "Guest complaint history", "Service recovery protocols", "Staff management practices"]
        },
        {
          name: "Legal Compliance",
          checks: ["Licensing verification", "Insurance coverage", "Tax compliance", "Property title verification"]
        }
      ]
    },
    "On-Site Staff Review": {
      icon: <FaUserAlt className="text-3xl text-primary-500" />,
      description: "Our on-site staff reviews ensure that every member of the property team meets our exceptional standards for service, professionalism, and expertise.",
      mainChecks: [
        "Staff qualifications and certification review",
        "Hospitality training level assessment",
        "Language proficiency verification",
        "Local knowledge testing",
        "Crisis management preparedness",
        "Guest interaction quality assessment",
        "Service consistency evaluation",
        "Discretion and privacy protocols"
      ],
      subCategories: [
        {
          name: "Service Excellence",
          checks: ["Hospitality training", "Anticipatory service skills", "Problem-solving abilities", "Guest satisfaction metrics"]
        },
        {
          name: "Professional Qualifications",
          checks: ["Role-specific certifications", "Experience verification", "References checks", "Language proficiency"]
        },
        {
          name: "Local Expertise",
          checks: ["Area knowledge testing", "Activity recommendations", "Emergency resource familiarity", "Cultural awareness"]
        }
      ]
    },
    "Photo Accuracy & Amenities": {
      icon: <FaCamera className="text-3xl text-primary-500" />,
      description: "We verify that every photo and amenity listing is 100% accurate, with no misleading angles, enhanced lighting, or omitted details.",
      mainChecks: [
        "Photo authenticity verification",
        "Room dimension accuracy measurement",
        "View and surrounding area confirmation",
        "Amenity functionality testing",
        "Seasonal variations documentation",
        "Noise level assessment",
        "Natural lighting conditions verification",
        "Pool and spa size confirmation"
      ],
      subCategories: [
        {
          name: "Visual Accuracy",
          checks: ["Photo angle verification", "Natural lighting conditions", "Seasonal documentation", "Recent verification dates"]
        },
        {
          name: "Amenity Verification",
          checks: ["Functionality testing", "Quality assessment", "Availability confirmation", "Maintenance standards"]
        },
        {
          name: "Spatial Accuracy",
          checks: ["Room dimension verification", "Distance measurements", "Layout confirmation", "Privacy assessment"]
        }
      ]
    }
  };

  const data = categoryData[category];
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 20 }}
        className="bg-white dark:bg-neutral-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white dark:bg-neutral-800 z-10 p-6 border-b border-neutral-200 dark:border-neutral-700 flex justify-between items-center">
          <div className="flex items-center">
            <div className="bg-primary-500/10 p-3 rounded-full mr-4">
              {data.icon}
            </div>
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">{category}</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-6">
          <p className="text-neutral-700 dark:text-neutral-300 mb-8 text-lg">
            {data.description}
          </p>
          
          <div className="mb-8">
            <h4 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
              Key Verification Points
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {data.mainChecks.map((check, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex items-start bg-neutral-50 dark:bg-neutral-700 p-3 rounded-lg"
                >
                  <div className="bg-primary-500 p-1 rounded-full mr-3 mt-1 flex-shrink-0">
                    <FaCheck className="text-white text-xs" />
                  </div>
                  <span className="text-neutral-800 dark:text-neutral-200">{check}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="border-t border-neutral-200 dark:border-neutral-700 pt-8">
            <h4 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
              Detailed Inspection Categories
            </h4>
            
            <div className="space-y-8">
              {data.subCategories.map((subCat, idx) => (
                <div key={idx}>
                  <h5 className="text-lg font-medium text-neutral-900 dark:text-white mb-3 flex items-center">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
                    {subCat.name}
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-4">
                    {subCat.checks.map((check, i) => (
                      <div key={i} className="flex items-center">
                        <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-2"></div>
                        <span className="text-sm text-neutral-700 dark:text-neutral-300">{check}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-700 flex justify-between items-center">
            <p className="text-neutral-500 dark:text-neutral-400 text-sm">
              This represents only a portion of our complete 212-point checklist.
            </p>
            <a href="/TVL 212 Checklist.pdf" download className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-md text-sm font-medium transition duration-300 inline-flex items-center">
              <span>Download Full Checklist</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Add Counter Component
const AnimatedCounter = ({ target, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-100px" });
  
  useEffect(() => {
    if (!isInView) return;
    
    let startTime;
    const animateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Easing function - slow start, faster middle, slow end
      const easedProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easedProgress * target));
      
      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };
    
    requestAnimationFrame(animateCount);
  }, [isInView, target, duration]);
  
  return (
    <span ref={nodeRef} className="text-3xl md:text-5xl font-bold text-primary-500">
      {count}
    </span>
  );
};

const TrustAndSafetyPage = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedPreference, setSelectedPreference] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const detailsSectionRef = useRef(null);
  const preferencesSectionRef = useRef(null);
  const [highlightedButton, setHighlightedButton] = useState(null);
  const [expandedStep, setExpandedStep] = useState(null);
  const [showTrustBubble, setShowTrustBubble] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isEmailPopupOpen, setIsEmailPopupOpen] = useState(false);
  
  // Add refs for scroll anchors
  const heroRef = useRef(null);
  const guaranteesRef = useRef(null);
  const reviewsRef = useRef(null);
  const sophiaRef = useRef(null);
  
  // Handle scroll for showing trust bubble on mobile and track active section
  useEffect(() => {
    const handleScroll = () => {
      // Determine if Sophia section is visible
      const sophiaVisible = sophiaRef.current ? 
        sophiaRef.current.getBoundingClientRect().top < window.innerHeight && 
        sophiaRef.current.getBoundingClientRect().bottom > 0 : false;
      
      // Show/hide trust bubble - hide when at top of page or when Sophia section is visible
      if (window.scrollY > 0 && !sophiaVisible) {
        setShowTrustBubble(true);
      } else {
        setShowTrustBubble(false);
      }
      
      // Determine active section
      const heroOffset = heroRef.current?.offsetTop || 0;
      const guaranteesOffset = guaranteesRef.current?.offsetTop || 0;
      const reviewsOffset = reviewsRef.current?.offsetTop || 0;
      
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      
      if (scrollPosition >= reviewsOffset) {
        setActiveSection("reviews");
      } else if (scrollPosition >= guaranteesOffset) {
        setActiveSection("guarantees");
      } else {
        setActiveSection("hero");
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  // Scroll to section function
  const scrollToSection = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  const testimonialCategories = [
    { id: "all", label: "All", icon: "🌟" },
    { id: "travelers", label: "Frequent Travelers", icon: "🧳" },
    { id: "corporate", label: "Corporate Clients", icon: "💼" },
    { id: "families", label: "Families", icon: "👨‍👩‍👧‍👦" },
    { id: "couples", label: "Romantic Escapes", icon: "❤️" }
  ];
  
  const testimonials = [
    {
      quote: "After being burnt by Airbnb Luxe's disappearing hosts and misleading photos, I was skeptical. But the personal vetting and guarantees here gave me the confidence to book again. Our villa was exactly as promised—better, actually.",
      author: "Michael T.",
      role: "CFO at Global Tech Company",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop",
      categories: ["all", "corporate"]
    },
    {
      quote: "The difference is night and day. When they say 'verified,' they mean it. Our concierge had personally stayed at our villa and knew every detail—from which bedroom was quietest to the best spot for morning coffee.",
      author: "Sarah L.",
      role: "Executive Assistant, Fortune 100",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop",
      categories: ["all", "corporate"]
    },
    {
      quote: "When you're planning a CEO retreat, you can't afford surprises. Their booking protection gave me peace of mind, but what impressed me more was never needing to use it. Everything was flawless.",
      author: "James W.",
      role: "Chief of Staff",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
      categories: ["all", "corporate"]
    },
    {
      quote: "I was nervous about booking direct after horror stories from friends. Now I'll never use Airbnb again. The villa exceeded our expectations and the on-site staff knew exactly how to make our anniversary magical.",
      author: "Emma & David",
      role: "Newlyweds from Boston",
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1971&auto=format&fit=crop",
      categories: ["all", "couples"]
    },
    {
      quote: "As someone who travels monthly for work, I've had my share of disappointments with luxury rentals. The concierge's personal knowledge of the property made all the difference—they even knew which rooms had the best WiFi for Zoom calls!",
      author: "Thomas G.",
      role: "Tech Consultant",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop",
      categories: ["all", "travelers"]
    },
    {
      quote: "After a disastrous family vacation last year with misleading photos and absent hosts, I was terrified to book again. The Villa List's verified properties and 24/7 concierge completely changed our experience. My kids are already asking when we can go back!",
      author: "Jennifer K.",
      role: "Mother of three",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop",
      categories: ["all", "families"]
    },
    {
      quote: "Finding pet-friendly luxury rentals has always been a nightmare. I was skeptical when they said the property was truly pet-friendly, but they weren't exaggerating. They even had recommendations for local dog walkers!",
      author: "Alex & Riley",
      role: "Digital Nomads",
      image: "https://www.overleaflodge.com/wp-content/uploads/2024/07/MOTM-Alex-Riley.jpg",
      categories: ["all", "travelers"]
    },
    {
      quote: "As a CEO booking for my leadership team, I've been burned by 'luxury' properties that didn't deliver. The Villa List's verification process is extraordinary—our retreat was perfect down to the smallest details.",
      author: "Margaret J.",
      role: "CEO, Healthcare Startup",
      image: "https://images.unsplash.com/photo-1569913486515-b74bf7751574?q=80&w=1935&auto=format&fit=crop",
      categories: ["all", "corporate"]
    },
    {
      quote: "I was tired of promising my family amazing vacations only to be let down by misleading listings. The Villa List delivered exactly what was promised—right down to the sunset view in the photos. My teenagers were actually impressed!",
      author: "Robert S.",
      role: "Family of five",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop",
      categories: ["all", "families"]
    },
    {
      quote: "Planning our honeymoon was stressful enough without worrying if our villa would match the pictures. Not only was everything as advertised, but the concierge surprised us with romantic touches we hadn't even requested. Absolutely magical!",
      author: "Sophia & Nathan",
      role: "Honeymooners",
      image: "https://images.zola.com/3b6b5e32-f461-45eb-a247-3e0005bd47e1",
      categories: ["all", "couples"]
    }
  ];

  const filteredTestimonials = testimonials.filter(testimonial => 
    testimonial.categories.includes(activeCategory)
  );

  useEffect(() => {
    // Reset to first testimonial when category changes
    setActiveTestimonial(0);
  }, [activeCategory]);

  // Auto-rotate testimonials
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveTestimonial((prev) => 
        prev === filteredTestimonials.length - 1 ? 0 : prev + 1
      );
    }, 5000); // Reduced from 8000 to 5000 ms (5 seconds per testimonial)
    
    return () => clearTimeout(timer);
  }, [activeTestimonial, filteredTestimonials.length]);

  // Define checklist details for each preference category
  const preferenceDetails = {
    "Privacy": {
      description: "We perform comprehensive privacy checks to ensure your stay is completely private and undisturbed.",
      checks: [
        "Property boundaries and visibility from adjacent properties",
        "Staff discretion training and NDA agreements",
        "Sound insulation between rooms and from outside",
        "Secure digital systems with privacy protection",
        "Private access options and secluded outdoor spaces"
      ]
    },
    "Security": {
      description: "Your safety is paramount. Our security checks verify that each property meets our stringent requirements.",
      checks: [
        "Emergency response protocols and backup systems",
        "24/7 monitoring and alarm systems verification",
        "Secure perimeter with controlled entry points",
        "Background checks on all property staff",
        "Fire safety and evacuation procedures"
      ]
    },
    "Hygiene": {
      description: "Our cleanliness standards are uncompromising, with detailed verification of all hygiene protocols.",
      checks: [
        "Professional cleaning certification and procedures",
        "Bedding and linens quality and cleaning standards",
        "Air filtration and ventilation system inspection",
        "Kitchen and bathroom sanitization protocols",
        "Pool and spa maintenance and water quality testing"
      ]
    },
    "Accuracy": {
      description: "What you see is what you get. We ensure all property details are precisely as advertised.",
      checks: [
        "Room dimensions and layout verification",
        "Photo authenticity without deceptive angles",
        "View and location accuracy confirmation",
        "Amenity availability and functionality testing",
        "Accurate travel times to nearby attractions"
      ]
    },
    "Service": {
      description: "Exceptional service is guaranteed through our rigorous staff and management checks.",
      checks: [
        "Concierge knowledge and responsiveness testing",
        "Staff to guest ratio verification",
        "Chef qualifications and menu customization abilities",
        "Transport reliability and timeliness confirmation",
        "Special request accommodation capabilities"
      ]
    },
    "Amenities": {
      description: "Every amenity is personally tested to ensure a flawless experience during your stay.",
      checks: [
        "Pool temperature and maintenance verification",
        "Entertainment systems functionality and ease of use",
        "Kitchen equipment completeness and quality",
        "Fitness equipment safety and operational status",
        "Outdoor features and furniture condition assessment"
      ]
    }
  };

  const vettingSteps = [
    {
      icon: <FaSearch className="text-3xl text-primary-500" />,
      title: "Initial Property Discovery",
      description: "Our team identifies exceptional properties through industry networks, referrals, and targeted scouting—not open marketplaces."
    },
    {
      icon: <FaUserCheck className="text-3xl text-primary-500" />,
      title: "Owner Background Verification",
      description: "We conduct thorough background checks on all property owners, reviewing their history, reputation, and responsiveness."
    },
    {
      icon: <FaShieldAlt className="text-3xl text-primary-500" />,
      title: "On-site Concierge Inspection",
      description: "A senior concierge personally stays at each property, evaluating every aspect against our 212-point inspection criteria."
    },
    {
      icon: <FaStar className="text-3xl text-primary-500" />,
      title: "Guest Experience Testing",
      description: "We test all services, from arrival experiences to chef services, ensuring everything meets our extraordinary standards."
    },
    {
      icon: <FaLock className="text-3xl text-primary-500" />,
      title: "Continuous Monitoring",
      description: "Unlike other platforms, our properties undergo re-verification every 6 months to maintain consistent excellence."
    }
  ];

  const guarantees = [
    {
      title: "100% Accuracy Guarantee",
      description: "If your villa doesn't match our description and photos exactly, we'll rectify the issue immediately or relocate you to a superior property at our expense."
    },
    {
      title: "No Ghost Host Policy",
      description: "Your dedicated concierge is available 24/7. If they don't respond within 15 minutes at any time, you'll receive a $500 service credit."
    },
    {
      title: "Premium Replacement Promise",
      description: "In the extremely rare event of a major property issue, we'll relocate you to an equal or better property within 24 hours, with transportation covered."
    },
    {
      title: "Complete Financial Protection",
      description: "Your payment is held in secure escrow and only released to the property owner after you've confirmed a successful check-in."
    }
  ];

  // Highlight buttons sequence when the section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !selectedPreference) {
        const highlights = [0, 1, 2, 3, 4, 5];
        let index = 0;
        
        // Clear any existing interval
        const highlightInterval = setInterval(() => {
          setHighlightedButton(highlights[index]);
          index++;
          
          if (index >= highlights.length) {
            clearInterval(highlightInterval);
            // Clear highlight after the sequence ends
            setTimeout(() => setHighlightedButton(null), 600);
          }
        }, 600); // Change highlight every 600ms
        
        return () => clearInterval(highlightInterval);
      }
    }, { threshold: 0.7 });
    
    if (preferencesSectionRef.current) {
      observer.observe(preferencesSectionRef.current);
    }
    
    return () => {
      if (preferencesSectionRef.current) {
        observer.unobserve(preferencesSectionRef.current);
      }
    };
  }, [selectedPreference]);
  
  // Function to handle preference selection with scrolling
  const handlePreferenceSelect = (preference) => {
    setHighlightedButton(null); // Clear highlight when preference is selected
    setSelectedPreference(preference);
    
    // Small delay to ensure the content has rendered before scrolling
    setTimeout(() => {
      if (detailsSectionRef.current && window.innerWidth < 768) { // only scroll on mobile
        const yOffset = -20; // small offset from the top
        const y = detailsSectionRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
        
        window.scrollTo({
          top: y,
          behavior: "smooth"
        });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen font-sans">
      {/* Sticky Trust Bubble - only shown on mobile after scroll */}
      <div 
        className={`fixed bottom-6 right-6 z-50  transition-all duration-300 transform ${
          showTrustBubble ? 'scale-100 opacity-100 translate-y-0' : 'scale-80 opacity-0 translate-y-5'
        }`}
      >
        <div className="absolute -top-10 right-6 bg-white rounded-xl px-3 py-2 shadow-lg text-xs text-neutral-700 font-medium max-w-[160px] animate-bounce-subtle">
          Need help booking safely?
          <div className="absolute -bottom-2 right-6 w-3 h-3 bg-white transform rotate-45"></div>
        </div>
        <button 
          onClick={() => {
            // Scroll to Sophia section
            if (sophiaRef && sophiaRef.current) {
              sophiaRef.current.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          className="bg-primary-500 text-white rounded-full shadow-lg flex items-center animate-[pulse_4s_ease-in-out_infinite]"
        >
          <div className="w-12 h-12 ml-2 rounded-full overflow-hidden border-2 border-white flex-shrink-0">
            <Image 
              src="https://images.unsplash.com/photo-1589156191108-c762ff4b96ab?q=80&w=2786&auto=format&fit=crop" 
              alt="Sophia, Head of Guest Assurance" 
              width={48} 
              height={48}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="px-4 py-2 pr-5">
            <div className="relative">
              <div className="absolute -top-1 -left-3 w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
              <div className="absolute -top-1 -left-3 w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium">Need help booking safely?</span>
            </div>
            <span className="text-xs opacity-90">Talk to Sophia</span>
          </div>
        </button>
      </div>

      {/* Navigation anchors */}
      <div className="fixed right-6 top-1/3 z-40 hidden md:flex flex-col gap-3">
        <div className="group relative flex items-center justify-end">
          <div className="absolute right-full mr-3 bg-white/90 text-neutral-800 rounded-lg px-3 py-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity shadow-md whitespace-nowrap">
            Hero Section
          </div>
          <button 
            onClick={() => scrollToSection(heroRef)}
            className={`w-3 h-12 backdrop-blur-sm rounded-full transition-all ${
              activeSection === "hero" 
                ? "bg-primary-500 shadow-md shadow-primary-500/30" 
                : "bg-white/30 group-hover:bg-primary-500/70"
            }`}
            aria-label="Scroll to Hero section"
          ></button>
        </div>
        <div className="group relative flex items-center justify-end">
          <div className="absolute right-full mr-3 bg-white/90 text-neutral-800 rounded-lg px-3 py-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity shadow-md whitespace-nowrap">
            Guarantees
          </div>
          <button 
            onClick={() => scrollToSection(guaranteesRef)}
            className={`w-3 h-12 backdrop-blur-sm rounded-full transition-all ${
              activeSection === "guarantees" 
                ? "bg-primary-500 shadow-md shadow-primary-500/30" 
                : "bg-white/30 group-hover:bg-primary-500/70"
            }`}
            aria-label="Scroll to Guarantees section"
          ></button>
        </div>
        <div className="group relative flex items-center justify-end">
          <div className="absolute right-full mr-3 bg-white/90 text-neutral-800 rounded-lg px-3 py-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity shadow-md whitespace-nowrap">
            Reviews
          </div>
          <button 
            onClick={() => scrollToSection(reviewsRef)}
            className={`w-3 h-12 backdrop-blur-sm rounded-full transition-all ${
              activeSection === "reviews" 
                ? "bg-primary-500 shadow-md shadow-primary-500/30" 
                : "bg-white/30 group-hover:bg-primary-500/70"
            }`}
            aria-label="Scroll to Reviews section"
          ></button>
        </div>
      </div>
      
      {/* Mobile Navigation - visible only on small screens */}
      {/* <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 md:hidden">
        <div className="flex items-center gap-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-3 shadow-lg border border-neutral-200">
          <button 
            onClick={() => scrollToSection(heroRef)}
            className={`flex flex-col items-center ${activeSection === "hero" ? "text-primary-500" : "text-neutral-500"}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-xs font-medium mt-1">Hero</span>
          </button>
          <button 
            onClick={() => scrollToSection(guaranteesRef)}
            className={`flex flex-col items-center ${activeSection === "guarantees" ? "text-primary-500" : "text-neutral-500"}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-xs font-medium mt-1">Guarantees</span>
          </button>
          <button 
            onClick={() => scrollToSection(reviewsRef)}
            className={`flex flex-col items-center ${activeSection === "reviews" ? "text-primary-500" : "text-neutral-500"}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            <span className="text-xs font-medium mt-1">Reviews</span>
          </button>
        </div>
      </div> */}
      
      {/* Simplified Hero Section */}
      <div ref={heroRef} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-10">
          <ImageSlider 
            images={[
              "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Japan/Niseko/0009/298949230.webp",
              "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Japan/Niseko/0010/Pic01.webp",
              "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Japan/Niseko/0003/Pic01.webp",
              "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Japan/Niseko/0007/Pic01.webp"
            ]}
            interval={3000}
          />
        </div>

        {/* Simple dark overlay */}
        <div className="absolute inset-0 z-20 bg-black/10" style={{ backgroundImage: 'linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent)' }}>
          <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-8 md:mb-12"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 mx-auto">
                <div className="absolute inset-0 rounded-full bg-primary-700/70 animate-ping"></div>
                <div className="relative bg-primary-500 rounded-full shadow-lg border-4 border-white dark:border-primary-900 overflow-hidden w-full h-full flex items-center justify-center z-10">
                  <div className="relative w-full h-full">
                    <Image 
                      src={logo} 
                      alt="Logo" 
                      className="object-cover"
                      fill
                      sizes="(max-width: 640px) 5rem, (max-width: 768px) 6rem, (max-width: 1024px) 8rem, 10rem"
                      priority
                    />
                  </div>
                </div>
              </div>
            </motion.div>
            
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8 max-w-4xl leading-tight tracking-tight">
              Trust Without <span className="text-primary-400">Question</span>
            </h1>
            
            <div className="max-w-2xl mx-auto px-4 sm:px-6">
              <p className="font-sans text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-200 mb-8 sm:mb-10 tracking-wide leading-relaxed">
                <span className="bg-primary-500/20 px-2 py-1 rounded inline-block mb-2 mx-1">Verified listings.</span> 
                <span className="bg-primary-500/20 px-2 py-1 rounded inline-block mb-2 mx-1">Personally vetted properties.</span> 
                <span className="bg-primary-500/20 px-2 py-1 rounded inline-block mb-2 mx-1">No ghost hosts.</span> 
                <span className="block mt-4">Your peace of mind is our highest priority.</span>
              </p>
              
              <a href="/book-now" className="px-6 py-3 sm:px-8 sm:py-4 bg-white text-neutral-900 hover:bg-primary-50 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-base sm:text-lg md:text-xl inline-block">
              Book Without Risk
              </a>
              
              <p className="font-sans text-sm sm:text-base text-neutral-200 mt-4 italic opacity-80">
                No ghost hosts. No surprises. Just villas we've personally walked through.
              </p>
            </div>
          </div>
        </div>
        <div
          className="absolute bottom-20 sm:bottom-12 md:bottom-8 left-0 right-0 flex justify-center gap-3 z-50"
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
              className={`h-2.5 w-2.5 md:h-3 md:w-3 rounded-full transition-all bg-white/70 hover:bg-white shadow-md`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
      
     
      
      {/* Trust Comparison Table Section */}
      <div className="py-24 pt-16 bg-gradient-to-b from-white to-neutral-50 dark:from-neutral-900 dark:to-neutral-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-neutral-900 dark:text-white mb-4 leading-tight tracking-tight">
              The Difference Is in the Details
            </h2>
            <p className="font-sans text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto tracking-wide leading-relaxed">
              See how we compare to mainstream vacation rental platforms when it comes to trust and safety.
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto relative">
            {/* Desktop version */}
            <div className="hidden sm:grid sm:grid-cols-3 gap-4 mb-8">
              <div className="text-lg md:text-xl font-bold text-neutral-900 dark:text-white p-4">
                
              </div>
              <div className="text-lg md:text-xl font-bold text-neutral-900 dark:text-white p-4 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 md:w-24 md:h-24 relative mb-3 bg-white dark:bg-neutral-800 rounded-full shadow-lg overflow-hidden opacity-30">
                    <Image 
                      src="https://www.tramatm.cz/_next/image?url=https%3A%2F%2Ftrama-static.s3.eu-central-1.amazonaws.com%2Fimages%2Fhall-of-fame%2Flogos%2F52-logo.png&w=3840&q=75"
                      alt="Airbnb Logo"
                      fill
                      style={{ objectFit: 'cover' }}
                      className="rounded-full"
                    />
                  </div>
                  <span className="bg-neutral-200 dark:bg-neutral-700 px-4 py-2 rounded-lg text-sm md:text-base">
                    Airbnb / Vrbo
                  </span>
                </div>
              </div>
              <div className="text-lg md:text-xl font-bold text-primary-500 p-4 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 md:w-24 md:h-24 relative mb-3 bg-white dark:bg-neutral-800 rounded-full shadow-lg overflow-hidden opacity-50">
                    <Image 
                      src={logo}
                      alt="The Villa List Logo"
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className="bg-white dark:bg-neutral-800 px-5 py-2 rounded-lg shadow-md text-sm md:text-base">
                    The Villa List
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile platform logos - Sticky header */}
            <div className="sm:hidden sticky top-0 z-30 -mx-4 px-4 py-3 bg-gradient-to-b from-white/95 to-white/90 dark:from-neutral-900/95 dark:to-neutral-900/90 backdrop-blur-md ">
              <div className="flex justify-around items-center space-x-14">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 relative mb-1 bg-white dark:bg-neutral-800 rounded-full shadow-lg overflow-hidden opacity-50">
                    <Image 
                      src="https://www.tramatm.cz/_next/image?url=https%3A%2F%2Ftrama-static.s3.eu-central-1.amazonaws.com%2Fimages%2Fhall-of-fame%2Flogos%2F52-logo.png&w=3840&q=75"
                      alt="Airbnb Logo"
                      fill
                      style={{ objectFit: 'cover' }}
                      className="rounded-full"
                    />
                  </div>
                  <span className="bg-neutral-200 dark:bg-neutral-700 px-2 py-1 rounded-lg text-xs text-center">
                    Airbnb / Vrbo
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 relative mb-1 bg-white dark:bg-neutral-800 rounded-full shadow-lg overflow-hidden opacity-50">
                    <Image 
                      src={logo}
                      alt="The Villa List Logo"
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className="bg-white dark:bg-neutral-800 px-2 py-1 rounded-lg shadow-md text-xs">
                    The Villa List
                  </div>
                </div>
              </div>
            </div>
            
            {/* Mobile Feature Blocks - Visible only on small screens */}
            <div className="sm:hidden space-y-0 pt-4">
              {/* Property Verified */}
              <div className="bg-white dark:bg-neutral-800 rounded-t-xl overflow-hidden border border-neutral-200 dark:border-neutral-700 border-b-0">
                <div className="p-4 flex items-center text-neutral-800 dark:text-neutral-200 font-medium border-b border-neutral-200 dark:border-neutral-700">
                  <div className="bg-neutral-100 dark:bg-neutral-700 p-2 rounded-full mr-4 flex-shrink-0">
                    <FaShieldAlt className="text-xl text-primary-500" />
                  </div>
                  <span className="text-lg">Property Verified</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-neutral-200 dark:divide-neutral-700">
                  <div className="p-4 text-center text-neutral-600 dark:text-neutral-400">
                    <div className="flex flex-col items-center">
                      <FaTimesCircle className="text-2xl text-red-500 mb-2" />
                      <span className="text-sm">No</span>
                    </div>
                  </div>
                  <div className="p-4 text-center text-neutral-800 dark:text-neutral-200 font-semibold">
                    <div className="flex flex-col items-center group relative">
                      <FaCheck className="text-2xl text-green-500 mb-2" />
                      <span className="text-sm">Yes (On-Site Visit)</span>
                      <div className="absolute bottom-full mb-2 bg-primary-500 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-48 pointer-events-none z-50">
                        Every property is personally visited and verified by our team before listing
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Concierge Access */}
              <div className="bg-white dark:bg-neutral-800 overflow-hidden border border-neutral-200 dark:border-neutral-700 border-b-0 border-t-0">
                <div className="p-4 flex items-center text-neutral-800 dark:text-neutral-200 font-medium border-b border-neutral-200 dark:border-neutral-700">
                  <div className="bg-neutral-100 dark:bg-neutral-700 p-2 rounded-full mr-4 flex-shrink-0">
                    <FaUserAlt className="text-xl text-primary-500" />
                  </div>
                  <span className="text-lg">Concierge Access</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-neutral-200 dark:divide-neutral-700">
                  <div className="p-4 text-center text-neutral-600 dark:text-neutral-400">
                    <div className="flex flex-col items-center">
                      <FaTimesCircle className="text-2xl text-red-500 mb-2" />
                      <span className="text-sm">Self-managed</span>
                    </div>
                  </div>
                  <div className="p-4 text-center text-neutral-800 dark:text-neutral-200 font-semibold">
                    <div className="flex flex-col items-center group relative">
                      <FaCheck className="text-2xl text-green-500 mb-2" />
                      <span className="text-sm">24/7 Dedicated Human</span>
                      <div className="absolute bottom-full mb-2 bg-primary-500 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-48 pointer-events-none z-50">
                        Real humans available 24/7 to assist with any needs during your stay
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Host Vetting */}
              <div className="bg-white dark:bg-neutral-800 overflow-hidden border border-neutral-200 dark:border-neutral-700 border-b-0 border-t-0">
                <div className="p-4 flex items-center text-neutral-800 dark:text-neutral-200 font-medium border-b border-neutral-200 dark:border-neutral-700">
                  <div className="bg-neutral-100 dark:bg-neutral-700 p-2 rounded-full mr-4 flex-shrink-0">
                    <FaUserCheck className="text-xl text-primary-500" />
                  </div>
                  <span className="text-lg">Host Vetting</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-neutral-200 dark:divide-neutral-700">
                  <div className="p-4 text-center text-neutral-600 dark:text-neutral-400">
                    <div className="flex flex-col items-center">
                      <FaTimesCircle className="text-2xl text-red-500 mb-2" />
                      <span className="text-sm">None</span>
                    </div>
                  </div>
                  <div className="p-4 text-center text-neutral-800 dark:text-neutral-200 font-semibold">
                    <div className="flex flex-col items-center group relative">
                      <FaCheck className="text-2xl text-green-500 mb-2" />
                      <span className="text-sm">Background Checked</span>
                      <div className="absolute bottom-full mb-2 bg-primary-500 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-48 pointer-events-none z-50">
                        All hosts undergo thorough background checks for your safety and security
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Payment Protection */}
              <div className="bg-white dark:bg-neutral-800 overflow-hidden border border-neutral-200 dark:border-neutral-700 border-b-0 border-t-0">
                <div className="p-4 flex items-center text-neutral-800 dark:text-neutral-200 font-medium border-b border-neutral-200 dark:border-neutral-700">
                  <div className="bg-neutral-100 dark:bg-neutral-700 p-2 rounded-full mr-4 flex-shrink-0">
                    <FaDollarSign className="text-xl text-primary-500" />
                  </div>
                  <span className="text-lg">Payment Protection</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-neutral-200 dark:divide-neutral-700">
                  <div className="p-4 text-center text-neutral-600 dark:text-neutral-400">
                    <div className="flex flex-col items-center">
                      <FaTimesCircle className="text-2xl text-red-500 mb-2" />
                      <span className="text-sm">Basic Refund</span>
                    </div>
                  </div>
                  <div className="p-4 text-center text-neutral-800 dark:text-neutral-200 font-semibold">
                    <div className="flex flex-col items-center group relative">
                      <FaCheck className="text-2xl text-green-500 mb-2" />
                      <span className="text-sm">Escrow, Released After Check-In</span>
                      <div className="absolute bottom-full mb-2 bg-primary-500 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-48 pointer-events-none z-50">
                        Funds held in escrow and only released after you've safely checked in and verified the property
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Photos */}
              <div className="bg-white dark:bg-neutral-800 rounded-b-xl overflow-hidden border border-neutral-200 dark:border-neutral-700 border-t-0">
                <div className="p-4 flex items-center text-neutral-800 dark:text-neutral-200 font-medium border-b border-neutral-200 dark:border-neutral-700">
                  <div className="bg-neutral-100 dark:bg-neutral-700 p-2 rounded-full mr-4 flex-shrink-0">
                    <FaCamera className="text-xl text-primary-500" />
                  </div>
                  <span className="text-lg">Photos</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-neutral-200 dark:divide-neutral-700">
                  <div className="p-4 text-center text-neutral-600 dark:text-neutral-400">
                    <div className="flex flex-col items-center">
                      <FaTimesCircle className="text-2xl text-red-500 mb-2" />
                      <span className="text-sm">User Submitted</span>
                    </div>
                  </div>
                  <div className="p-4 text-center text-neutral-800 dark:text-neutral-200 font-semibold">
                    <div className="flex flex-col items-center group relative">
                      <FaCheck className="text-2xl text-green-500 mb-2" />
                      <span className="text-sm">Verified Photographer</span>
                      <div className="absolute bottom-full mb-2 bg-primary-500 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-48 pointer-events-none z-50">
                        Professional photographers capture accurate, high-quality images of each property
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Desktop Table - Hidden on mobile */}
            <div className="hidden sm:block overflow-x-auto border border-neutral-200 dark:border-neutral-700 rounded-xl">
              <table className="w-full bg-white dark:bg-neutral-800 shadow-xl">
                <tbody>
                  {/* Property Verified Row */}
                  <tr className="border-b border-neutral-200 dark:border-neutral-700">
                    <td className="p-4 sm:p-6 flex items-center text-neutral-800 dark:text-neutral-200 font-medium">
                      <div className="bg-neutral-100 dark:bg-neutral-700 p-2 rounded-full mr-4 flex-shrink-0">
                        <FaShieldAlt className="text-xl text-primary-500" />
                      </div>
                      <span>Property Verified</span>
                    </td>
                    <td className="p-4 sm:p-6 text-center text-neutral-600 dark:text-neutral-400 border-l border-neutral-200 dark:border-neutral-700">
                      <div className="flex flex-col items-center">
                        <FaTimesCircle className="text-2xl text-red-500 mb-2" />
                        <span className="text-sm">No</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-6 text-center text-neutral-800 dark:text-neutral-200 border-l border-neutral-200 dark:border-neutral-700">
                      <div className="flex flex-col items-center group relative">
                        <FaCheck className="text-2xl text-green-500 mb-2" />
                        <span className="text-sm font-bold">Yes (On-Site Visit)</span>
                        <div className="absolute top-full mt-2 bg-primary-500 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-48 pointer-events-none z-50">
                          Every property is personally visited and verified by our team before listing
                        </div>
                      </div>
                    </td>
                  </tr>
                  
                  {/* Concierge Access Row */}
                  <tr className="border-b border-neutral-200 dark:border-neutral-700">
                    <td className="p-4 sm:p-6 flex items-center text-neutral-800 dark:text-neutral-200 font-medium">
                      <div className="bg-neutral-100 dark:bg-neutral-700 p-2 rounded-full mr-4 flex-shrink-0">
                        <FaUserAlt className="text-xl text-primary-500" />
                      </div>
                      <span>Concierge Access</span>
                    </td>
                    <td className="p-4 sm:p-6 text-center text-neutral-600 dark:text-neutral-400 border-l border-neutral-200 dark:border-neutral-700">
                      <div className="flex flex-col items-center">
                        <FaTimesCircle className="text-2xl text-red-500 mb-2" />
                        <span className="text-sm">Self-managed</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-6 text-center text-neutral-800 dark:text-neutral-200 border-l border-neutral-200 dark:border-neutral-700">
                      <div className="flex flex-col items-center group relative">
                        <FaCheck className="text-2xl text-green-500 mb-2" />
                        <span className="text-sm font-bold">24/7 Dedicated Human</span>
                        <div className="absolute bottom-full mb-2 bg-primary-500 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-48 pointer-events-none">
                          Real humans available 24/7 to assist with any needs during your stay
                        </div>
                      </div>
                    </td>
                  </tr>
                  
                  {/* Host Vetting Row */}
                  <tr className="border-b border-neutral-200 dark:border-neutral-700">
                    <td className="p-4 sm:p-6 flex items-center text-neutral-800 dark:text-neutral-200 font-medium">
                      <div className="bg-neutral-100 dark:bg-neutral-700 p-2 rounded-full mr-4 flex-shrink-0">
                        <FaUserCheck className="text-xl text-primary-500" />
                      </div>
                      <span>Host Vetting</span>
                    </td>
                    <td className="p-4 sm:p-6 text-center text-neutral-600 dark:text-neutral-400 border-l border-neutral-200 dark:border-neutral-700">
                      <div className="flex flex-col items-center">
                        <FaTimesCircle className="text-2xl text-red-500 mb-2" />
                        <span className="text-sm">None</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-6 text-center text-neutral-800 dark:text-neutral-200 border-l border-neutral-200 dark:border-neutral-700">
                      <div className="flex flex-col items-center group relative">
                        <FaCheck className="text-2xl text-green-500 mb-2" />
                        <span className="text-sm font-bold">Background Checked</span>
                        <div className="absolute bottom-full mb-2 bg-primary-500 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-48 pointer-events-none">
                          All hosts undergo thorough background checks for your safety and security
                        </div>
                      </div>
                    </td>
                  </tr>
                  
                  {/* Payment Protection Row */}
                  <tr className="border-b border-neutral-200 dark:border-neutral-700">
                    <td className="p-4 sm:p-6 flex items-center text-neutral-800 dark:text-neutral-200 font-medium">
                      <div className="bg-neutral-100 dark:bg-neutral-700 p-2 rounded-full mr-4 flex-shrink-0">
                        <FaDollarSign className="text-xl text-primary-500" />
                      </div>
                      <span>Payment Protection</span>
                    </td>
                    <td className="p-4 sm:p-6 text-center text-neutral-600 dark:text-neutral-400 border-l border-neutral-200 dark:border-neutral-700">
                      <div className="flex flex-col items-center">
                        <FaTimesCircle className="text-2xl text-red-500 mb-2" />
                        <span className="text-sm">Basic Refund</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-6 text-center text-neutral-800 dark:text-neutral-200 border-l border-neutral-200 dark:border-neutral-700">
                      <div className="flex flex-col items-center group relative">
                        <FaCheck className="text-2xl text-green-500 mb-2" />
                        <span className="text-sm font-bold">Escrow, Released After Check-In</span>
                        <div className="absolute bottom-full mb-2 bg-primary-500 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-48 pointer-events-none">
                          Funds held in escrow and only released after you've safely checked in and verified the property
                        </div>
                      </div>
                    </td>
                  </tr>
                  
                  {/* Photos Row */}
                  <tr>
                    <td className="p-4 sm:p-6 flex items-center text-neutral-800 dark:text-neutral-200 font-medium">
                      <div className="bg-neutral-100 dark:bg-neutral-700 p-2 rounded-full mr-4 flex-shrink-0">
                        <FaCamera className="text-xl text-primary-500" />
                      </div>
                      <span>Photos</span>
                    </td>
                    <td className="p-4 sm:p-6 text-center text-neutral-600 dark:text-neutral-400 border-l border-neutral-200 dark:border-neutral-700">
                      <div className="flex flex-col items-center">
                        <FaTimesCircle className="text-2xl text-red-500 mb-2" />
                        <span className="text-sm">User Submitted</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-6 text-center text-neutral-800 dark:text-neutral-200 border-l border-neutral-200 dark:border-neutral-700">
                      <div className="flex flex-col items-center group relative">
                        <FaCheck className="text-2xl text-green-500 mb-2" />
                        <span className="text-sm font-bold">Verified Photographer</span>
                        <div className="absolute bottom-full mb-2 bg-primary-500 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-48 pointer-events-none">
                          Professional photographers capture accurate, high-quality images of each property
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

       {/* Trust Stats Section - Mobile responsive */}
       <div className="bg-white dark:bg-neutral-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 md:p-8 text-center transform transition hover:scale-105 shadow-lg hover:shadow-xl">
              <div className="font-serif text-primary-500 text-4xl md:text-5xl font-bold mb-2">96%  Match Rate</div>
              <p className="text-neutral-600 dark:text-neutral-300 text-sm md:text-lg">
                Guests said the villa looked better in person
              </p>
            </div>
            
            <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 md:p-8 text-center transform transition hover:scale-105 shadow-lg hover:shadow-xl">
              <div className="font-serif text-primary-500 text-4xl md:text-5xl font-bold mb-2">&lt;1% Issue Rate</div>
              <p className="text-neutral-600 dark:text-neutral-300 text-sm md:text-lg">
              Compared to 19% industry average
              </p>
            </div>
            
            <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-6 md:p-8 text-center transform transition hover:scale-105 shadow-lg hover:shadow-xl sm:col-span-2 md:col-span-1">
              <div className="font-serif text-primary-500 text-4xl md:text-5xl font-bold mb-2">100% vetted</div>
              <p className="text-neutral-600 dark:text-neutral-300 text-sm md:text-lg">
              Every property personally inspected by our team
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Vetting Process Section */}
      <div className="py-24 bg-neutral-50 dark:bg-neutral-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-neutral-900 dark:text-white mb-4 leading-tight tracking-tight">
              Our Rigorous Vetting Process
            </h2>
            <p className="font-sans text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto tracking-wide leading-relaxed">
              Unlike typical listing platforms, we personally verify every property through our 5-stage vetting process, ensuring an exceptional experience every time.
            </p>
          </div>
          
          {/* Vetting Steps - Mobile responsive version */}
          <div className="relative max-w-5xl mx-auto">
            {/* Connecting line - only visible on desktop */}
            <div className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-primary-300 via-primary-500 to-primary-700 hidden md:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-y-10 md:gap-x-6">
              {vettingSteps.map((step, index) => (
                <motion.div 
                  key={index} 
                  className="relative flex flex-col items-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  {/* Expandable Icon Circle */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white dark:bg-neutral-700 flex items-center justify-center z-10 shadow-lg mb-4 cursor-pointer relative overflow-hidden"
                    onClick={() => {
                      setExpandedStep(expandedStep === index ? null : index);
                    }}
                  >
                    <motion.div
                      animate={{ scale: expandedStep === index ? 0.8 : 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {step.icon}
                    </motion.div>
                    
                    {/* Notification dot to indicate clickable */}
                    <div className="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
                  </motion.div>
                  
                  {/* Content */}
                  <div className="text-center px-4">
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-300 text-sm">
                      {step.description}
                    </p>
                  </div>
                  
                  {/* Expanded Content */}
                  <AnimatePresence>
                    {expandedStep === index && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
                        onClick={() => setExpandedStep(null)}
                      >
                        <motion.div 
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.9, opacity: 0 }}
                          transition={{ type: "spring", damping: 20 }}
                          className="bg-white dark:bg-neutral-800 rounded-xl max-w-lg w-full overflow-hidden shadow-2xl relative"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {/* Gradient overlay for visual appeal */}
                          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-primary-500/20 pointer-events-none"></div>
                          
                          {/* Header with icon and title - blending original content */}
                          <div className="p-6 flex items-center border-b border-neutral-200 dark:border-neutral-700">
                            <div className="w-16 h-16 flex items-center justify-center mr-4">
                              {step.icon}
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                                {step.title}
                              </h3>
                              <p className="text-neutral-600 dark:text-neutral-300 text-sm mt-1">
                                {step.description}
                              </p>
                            </div>
                            <button 
                              onClick={() => setExpandedStep(null)}
                              className="ml-auto text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </div>
                          
                          <div className="p-6">
                            {/* Photo section */}
                            <div className="mb-6">
                              <div className="aspect-video rounded-lg overflow-hidden relative shadow-md">
                                <Image 
                                  src={
                                    index === 0 ? "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop" :
                                    index === 1 ? "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?q=80&w=1974&auto=format&fit=crop" :
                                    index === 2 ? "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2070&auto=format&fit=crop" :
                                    index === 3 ? "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2070&auto=format&fit=crop" :
                                    "https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?q=80&w=2027&auto=format&fit=crop"
                                  }
                                  alt={`${step.title} Illustration`}
                                  fill
                                  className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                              </div>
                            </div>
                            
                            {/* Original content enhanced */}
                            <div className="mb-6">
                              <h4 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4 flex items-center">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mr-2"></div>
                                Process Overview
                              </h4>
                              <p className="text-neutral-700 dark:text-neutral-300 border-l-2 border-primary-200 dark:border-primary-800 pl-4 py-1 italic">
                                "{step.description}"
                              </p>
                            </div>
                            
                            {/* New detailed content */}
                            <div>
                              <h4 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4 flex items-center">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mr-2"></div>
                                Detailed Verification Steps
                              </h4>
                              
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {/* Left column */}
                                <div className="space-y-3">
                                  <div className="bg-neutral-50 dark:bg-neutral-700/50 rounded-lg p-3">
                                    <h5 className="font-medium text-neutral-900 dark:text-white text-sm mb-2 flex items-center">
                                      <div className="w-1 h-1 bg-primary-500 rounded-full mr-2"></div>
                                      Standard Checks
                                    </h5>
                                    <ul className="text-sm text-neutral-700 dark:text-neutral-300 space-y-2">
                                      {index === 0 && (
                                        <>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Location assessment and exclusivity</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Preliminary accessibility verification</span>
                                          </li>
                                        </>
                                      )}
                                      {index === 1 && (
                                        <>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Identity validation through secure channels</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Response time measurement</span>
                                          </li>
                                        </>
                                      )}
                                      {index === 2 && (
                                        <>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Complete property walkthrough</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Staff interview and assessment</span>
                                          </li>
                                        </>
                                      )}
                                      {index === 3 && (
                                        <>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Service quality assessment</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Surprise scenario testing</span>
                                          </li>
                                        </>
                                      )}
                                      {index === 4 && (
                                        <>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Continuous standard monitoring</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Guest feedback integration</span>
                                          </li>
                                        </>
                                      )}
                                    </ul>
                                  </div>
                                </div>
                                
                                {/* Right column */}
                                <div className="space-y-3">
                                  <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-3">
                                    <h5 className="font-medium text-neutral-900 dark:text-white text-sm mb-2 flex items-center">
                                      <div className="w-1 h-1 bg-primary-500 rounded-full mr-2"></div>
                                      Enhanced Villa List Verification
                                    </h5>
                                    <ul className="text-sm text-neutral-700 dark:text-neutral-300 space-y-2">
                                      {index === 0 && (
                                        <>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Interior space assessment with precise measurements</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Location exclusivity verification</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Preliminary amenity evaluation</span>
                                          </li>
                                        </>
                                      )}
                                      {index === 1 && (
                                        <>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Property deed verification</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Identity document cross-check</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Service history evaluation</span>
                                          </li>
                                        </>
                                      )}
                                      {index === 2 && (
                                        <>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>212-point property evaluation</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Safety and privacy assessment</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Amenity functionality testing</span>
                                          </li>
                                        </>
                                      )}
                                      {index === 3 && (
                                        <>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Chef service quality assessment</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Concierge responsiveness test</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Special request accommodation</span>
                                          </li>
                                        </>
                                      )}
                                      {index === 4 && (
                                        <>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Bi-annual re-verification</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Guest feedback integration</span>
                                          </li>
                                          <li className="flex items-start">
                                            <FaCheck className="text-primary-500 mt-0.5 mr-2 flex-shrink-0" />
                                            <span>Maintenance standard checks</span>
                                          </li>
                                        </>
                                      )}
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="mt-6 flex justify-end">
                              <button 
                                onClick={() => setExpandedStep(null)}
                                className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-md text-sm font-medium transition duration-300 flex items-center"
                              >
                                Close Details
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" viewBox="0 0 20 20" fill="currentColor">
                                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Guarantees Section - Mobile responsive */}
      <div ref={guaranteesRef} id="guarantees" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop"
            alt="Luxury Villa Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-white mb-4 leading-tight tracking-tight">
              Our Ironclad Guarantees
            </h2>
            <p className="font-sans text-xl text-neutral-300 max-w-3xl mx-auto tracking-wide leading-relaxed">
              Peace of mind isn't just a promise—it's backed by our comprehensive guarantees that protect your experience.
            </p>
          <p className="font-sans text-lg text-primary-300 max-w-2xl mx-auto mt-2 tracking-wide leading-relaxed bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg inline-block">
            Your peace of mind isn't a promise, it's a policy.
          </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {guarantees.map((guarantee, index) => (
              <motion.div 
                key={index} 
                className="bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-xl border border-white/20 transition-all duration-300 hover:border-primary-300/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] group"
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.2 } 
                }}
              >
                <div className="flex items-start">
                  <div className="text-4xl mr-4 text-primary-300 group-hover:animate-bounce-subtle">
                    {index === 0 ? '🛡️' : index === 1 ? '⏱️' : index === 2 ? '🔁' : '💰'}
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-primary-300 mb-4 group-hover:text-primary-200">
                      {guarantee.title}
                    </h3>
                    <p className="text-neutral-200 text-base md:text-lg">
                      {guarantee.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Interactive Testimonial Section */}
      <div ref={reviewsRef} id="reviews" className="py-24 bg-white dark:bg-neutral-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-neutral-900 dark:text-white mb-4 leading-tight tracking-tight">
              Trust From Our Guests
            </h2>
            <p className="font-sans text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto tracking-wide leading-relaxed">
              Don't just take our word for it. Hear from guests who've experienced our difference.
            </p>
          </div>
          
          {/* Category Filter Buttons - Desktop */}
          <div className="hidden md:flex justify-center mb-10 space-x-4">
            {testimonialCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center px-5 py-3 rounded-full transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                <span className="font-medium">{category.label}</span>
              </button>
            ))}
          </div>
          
          {/* Category Filter - Mobile Dropdown */}
          <div className="md:hidden mb-8">
            <div className="relative">
              <select
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value)}
                className="w-full appearance-none bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg px-4 py-3 pr-8 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {testimonialCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.icon} {category.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-neutral-500">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {/* Testimonial Card */}
            <div className="relative bg-neutral-100 dark:bg-neutral-900 rounded-2xl p-6 md:p-10 shadow-xl min-h-[450px] sm:min-h-[400px]">
              {filteredTestimonials.map((testimonial, index) => (
                <div 
                  key={index}
                  className={`flex flex-col justify-between transition-opacity duration-500 absolute inset-0 p-6 md:p-10 ${
                    activeTestimonial === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                >
                  <div className="flex-1">
                    <div className="text-6xl text-primary-300 mb-3 md:mb-6 leading-none">"</div>
                    <p className="text-lg md:text-xl text-neutral-700 dark:text-neutral-200 italic mb-6 md:mb-8 leading-relaxed">
                      {testimonial.quote}
                    </p>
                  </div>
                  
                  <div className="flex items-center mt-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full overflow-hidden mr-3 sm:mr-4 flex-shrink-0 border-2 border-primary-200">
                      <Image 
                        src={testimonial.image} 
                        width={64} 
                        height={64} 
                        alt={testimonial.author}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-neutral-900 dark:text-white text-base sm:text-lg">
                        {testimonial.author}
                      </p>
                      <p className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm md:text-base">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Pause/Play Button */}
              <div className="absolute bottom-4 right-4 z-20">
                <button 
                  onClick={() => {
                    // This pause button functionality would be implemented with additional state
                    // Left as placeholder for now
                  }}
                  className="bg-white/80 dark:bg-neutral-700/80 hover:bg-white dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 rounded-full p-2 transition-all duration-300 backdrop-blur-sm"
                  aria-label="Pause autoplay"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>
              </div>
            </div>
            
            {/* Pagination Indicators */}
            <div className="flex justify-center mt-8 space-x-2 overflow-x-auto pb-2">
              {filteredTestimonials.map((_, index) => (
                <button 
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${activeTestimonial === index ? 'bg-primary-500 w-8' : 'bg-neutral-300 dark:bg-neutral-600'}`}
                  aria-label={`View testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            {/* Testimonial Counter */}
            <div className="text-center mt-4 text-neutral-500 dark:text-neutral-400">
              <span className="text-neutral-800 dark:text-neutral-200 font-medium">{activeTestimonial + 1}</span>
              <span> / {filteredTestimonials.length}</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Quality Standards - Mobile responsive */}
      <div className="py-16 md:py-24 bg-neutral-50 dark:bg-neutral-800">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-serif text-4xl font-bold text-neutral-900 dark:text-white mb-4 leading-tight tracking-tight">
                Our Quality Assurance Standards
              </h2>
              <p className="font-sans text-base md:text-lg text-neutral-600 dark:text-neutral-300 mb-6 tracking-wide leading-relaxed">
                Every property in our collection undergoes a rigorous 212-point inspection before being listed. Our standards exceed industry norms in every category.
              </p>
              
              {/* Animated Counter */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6 mt-8 mb-10">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="flex items-baseline"
                >
                  <AnimatedCounter target={212} duration={2.5} />
                  <span className="text-lg text-neutral-600 dark:text-neutral-300 ml-2">Checks</span>
                </motion.div>
                
                <span className="hidden md:block text-neutral-400">•</span>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="flex items-baseline"
                >
                  <AnimatedCounter target={5} duration={1.5} />
                  <span className="text-lg text-neutral-600 dark:text-neutral-300 ml-2">Phases</span>
                </motion.div>
                
                <span className="hidden md:block text-neutral-400">•</span>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="flex items-baseline"
                >
                  <AnimatedCounter target={1} duration={1} />
                  <span className="text-lg text-neutral-600 dark:text-neutral-300 ml-2">Ironclad Promise</span>
                </motion.div>
              </div>
            </div>
            
            {/* Mini Preview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
              {[
                {
                  title: "Safety & Security",
                  icon: <FaShieldAlt className="text-2xl text-primary-500" />,
                  items: ["Secure Entrances", "24/7 Monitoring", "Emergency Support", "Alarm Systems"],
                  color: "from-blue-500/20 to-primary-500/20"
                },
                {
                  title: "Owner Vetting",
                  icon: <FaUserCheck className="text-2xl text-primary-500" />,
                  items: ["Background Checks", "Response Time", "Service History", "Compliance Verification"],
                  color: "from-green-500/20 to-teal-500/20"
                },
                {
                  title: "On-Site Staff Review",
                  icon: <FaUserAlt className="text-2xl text-primary-500" />,
                  items: ["Staff Training", "Service Quality", "Response Times", "Local Knowledge"],
                  color: "from-amber-500/20 to-yellow-500/20"
                },
                {
                  title: "Photo Accuracy & Amenities",
                  icon: <FaCamera className="text-2xl text-primary-500" />,
                  items: ["True-to-Life Photos", "Amenity Testing", "Space Verification", "Feature Accuracy"],
                  color: "from-purple-500/20 to-fuchsia-500/20"
                }
              ].map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`bg-white dark:bg-neutral-700 rounded-xl p-5 shadow-lg border border-neutral-200 dark:border-neutral-600 relative overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-30`}></div>
                  <div className="relative">
                    <div className="flex items-center mb-4">
                      <div className="bg-white dark:bg-neutral-800 p-2 rounded-full mr-3">
                        {card.icon}
                      </div>
                      <h3 className="text-lg font-bold text-neutral-900 dark:text-white">{card.title}</h3>
                    </div>
                    
                    <ul className="space-y-2">
                      {card.items.map((item, idx) => (
                        <li key={idx} className="flex items-start">
                          <FaCheck className="text-sm text-primary-500 mt-1 mr-2 flex-shrink-0" />
                          <span className="text-sm text-neutral-600 dark:text-neutral-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <button 
                      className="mt-4 w-full py-2 bg-neutral-100 dark:bg-neutral-600 hover:bg-primary-500 hover:text-white text-neutral-700 dark:text-neutral-200 rounded-md text-sm font-medium transition duration-300"
                      onClick={() => {
                        setSelectedCategory(card.title);
                        setModalOpen(true);
                      }}
                    >
                      See Details
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Custom User Flow */}
            <div 
              id="preference-section" 
              ref={preferencesSectionRef}
              className="bg-white dark:bg-neutral-700 rounded-xl p-6 md:p-8 shadow-xl relative overflow-hidden border border-neutral-200 dark:border-neutral-600"
            >
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-500/20 rounded-full blur-xl -z-10"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-blue-500/20 rounded-full blur-xl -z-10"></div>
              
              <h3 className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-white mb-6 text-center">
                What Matters Most to You?
              </h3>
              
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8"
              >
                {[
                  { label: "Privacy", icon: "🔒" },
                  { label: "Security", icon: "🛡️" },
                  { label: "Hygiene", icon: "✨" },
                  { label: "Accuracy", icon: "📏" },
                  { label: "Service", icon: "👨‍💼" },
                  { label: "Amenities", icon: "🏊‍♂️" }
                ].map((preference, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handlePreferenceSelect(preference.label)}
                    animate={highlightedButton === index ? 
                      { 
                        scale: [1, 1.05, 1],
                        boxShadow: [
                          "0 0 0 0 rgba(79, 70, 229, 0)",
                          "0 0 0 4px rgba(79, 70, 229, 0.3)",
                          "0 0 0 0 rgba(79, 70, 229, 0)"
                        ]
                      } : {}
                    }
                    transition={{ duration: 0.4 }}
                    className={`${
                      selectedPreference === preference.label 
                        ? 'bg-primary-500 text-white' 
                        : 'bg-neutral-100 dark:bg-neutral-600 text-neutral-700 dark:text-neutral-200 hover:bg-primary-100 dark:hover:bg-neutral-500'
                    } rounded-lg p-3 transition-all duration-300 flex flex-col items-center justify-center h-20`}
                  >
                    <span className="text-2xl mb-1">{preference.icon}</span>
                    <span className="text-sm font-medium">{preference.label}</span>
                  </motion.button>
                ))}
              </motion.div>
              
              <div className="border-t border-neutral-200 dark:border-neutral-600 pt-6">
                {selectedPreference ? (
                  <motion.div 
                    ref={detailsSectionRef}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mb-8 scroll-mt-24 relative" // Added relative for the attention indicator
                  >
                    {/* Mobile attention indicator - only visible on mobile devices */}
                    <motion.div
                      className="absolute -top-5 left-0 right-0 flex justify-center md:hidden"
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: [0, 1, 1, 0], y: [0, -5, -5, -10] }}
                      transition={{ 
                        duration: 1.5, 
                        times: [0, 0.2, 0.8, 1],
                        repeat: 1,
                        delay: 0.5
                      }}
                    >
                      <div className="bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                        Content Below
                      </div>
                    </motion.div>
                    
                    <div className="bg-neutral-50 dark:bg-neutral-800 p-5 rounded-lg mb-6 border-2 border-transparent md:border-transparent motion-safe:animate-[pulse_2s_ease-in-out]">
                      <h4 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2 flex items-center">
                        <span className="mr-2 text-xl">{
                          {
                            "Privacy": "🔒",
                            "Security": "🛡️",
                            "Hygiene": "✨",
                            "Accuracy": "📏",
                            "Service": "👨‍💼",
                            "Amenities": "🏊‍♂️"
                          }[selectedPreference]
                        }</span>
                        {selectedPreference} Checks
                      </h4>
                      <p className="text-neutral-700 dark:text-neutral-300 mb-4">
                        {preferenceDetails[selectedPreference].description}
                      </p>
                      
                      <div className="space-y-3">
                        {preferenceDetails[selectedPreference].checks.map((check, index) => (
                          <motion.div 
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            className="flex items-start"
                          >
                            <div className="bg-primary-500 p-1 rounded-full mr-3 mt-1 flex-shrink-0">
                              <FaCheck className="text-white text-xs" />
                            </div>
                            <span className="text-neutral-700 dark:text-neutral-300">{check}</span>
                          </motion.div>
                        ))}
                      </div>
                      
                      <div className="mt-6 text-neutral-500 dark:text-neutral-400 text-sm">
                        <p>These are just 5 of the {Math.floor(Math.random() * 20) + 30} checks we perform in this category.</p>
                      </div>
                    </div>
                    
                    <div className="flex justify-center">
                      <button 
                        onClick={() => setSelectedPreference(null)} 
                        className="text-primary-500 hover:text-primary-600 font-medium mr-4"
                      >
                        Reset Selection
                      </button>
                      
                      <a href="/TVL 212 Checklist.pdf" download className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-md font-medium transition duration-300 inline-flex items-center">
                        <span>Download Complete 212-Point Checklist</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <div className="bg-neutral-50 dark:bg-neutral-800 p-4 rounded-lg mb-6">
                    <p className="text-neutral-700 dark:text-neutral-300">
                      <span className="font-medium">We cover all of these — here's how. </span> 
                      Select any preference above to see the specific checks we perform.
                    </p>
                  </div>
                )}
                
                {!selectedPreference && (
                  <div className="flex justify-center">
                    <a href="/TVL 212 Checklist.pdf" download className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-md font-medium transition duration-300 inline-flex items-center">
                      <span>Download Complete 212-Point Checklist</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </a>
                  </div>
                )}
              </div>
            </div>
            
            {/* Checklist Modal */}
            <ChecklistModal 
              isOpen={modalOpen} 
              onClose={() => setModalOpen(false)} 
              category={selectedCategory} 
            />
          </div>
        </div>
      </div>
      
      {/* Final CTA Section - Mobile responsive */}
      <div className="py-16 md:py-20 bg-neutral-900 relative overflow-hidden">
        {/* Floating elements - hidden on mobile */}
        <div className="hidden md:block">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-6">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-3">
                Experience Luxury Without Worry
              </h2>
              <p className="font-sans text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto tracking-wide leading-relaxed">
                Book with confidence knowing every villa is personally verified and your experience is guaranteed.
              </p>
            </div>
            
            <div ref={sophiaRef} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden flex-shrink-0 border-2 border-primary-500 shadow-lg">
                  <Image 
                    src="https://images.unsplash.com/photo-1589156191108-c762ff4b96ab?q=80&w=2786&auto=format&fit=crop" 
                    alt="Sophia, Head of Guest Assurance" 
                    width={112} 
                    height={112}
                    className="object-cover w-full h-full"
                  />
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-col md:flex-row items-center md:items-baseline gap-2 mb-3">
                    <h3 className="text-primary-400 font-bold text-xl">Sophia Martinez</h3>
                    <p className="text-neutral-300 text-sm font-medium px-3 py-1 bg-white/10 rounded-full">Head of Guest Assurance</p>
                  </div>
                  <p className="text-neutral-200 text-base md:text-lg italic mb-4">
                    "Hi, I'm Sophia. I've helped over 100 guests feel confident booking their first dream villa. I'm here to make sure yours is perfect — and safe."
                  </p>
                  <button 
                    onClick={() => setIsEmailPopupOpen(true)}
                    className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium transition-all duration-200 text-base shadow-md inline-flex items-center gap-2 hover:scale-105 hover:animate-bounce-subtle group">
                    <span>Let Me Help You Find Your Perfect Villa</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:text-yellow-200" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Email Popup */}
      <EmailPopup
        isOpen={isEmailPopupOpen}
        onClose={() => setIsEmailPopupOpen(false)}
        title="Talk to Sophia - Your Villa Safety Expert"
        description="Share your details and Sophia, our Head of Guest Assurance, will personally help you find a safe and perfect villa for your stay."
      />
    </div>
  );
};

export default TrustAndSafetyPage; 
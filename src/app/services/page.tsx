"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import logo from "@/images/logo.jpg";
import Link from "next/link";
import EmailPopup from "@/components/EmailPopup";

// Define the ImageSlider component copied from corporate-retreats page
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

const ConciergeServicesPage = () => {
  // Add this useState for sparkle animation on hover
  const [hoveredButton, setHoveredButton] = useState<number | null>(null);
  // Add this state for the sticky chat CTA
  const [isStickyChatOpen, setIsStickyChatOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  // Add this state to track scrolling activity
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef(null);
  
  // Replace the expandedCards state with a modal state
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Add state for EmailPopup
  const [isEmailPopupOpen, setIsEmailPopupOpen] = useState(false);
  const [emailPopupServiceTitle, setEmailPopupServiceTitle] = useState("");
  
  // Add states for curated stay and chat popups
  const [isCuratedStayPopupOpen, setIsCuratedStayPopupOpen] = useState(false);
  const [isChatPopupOpen, setIsChatPopupOpen] = useState(false);
  const [isVillaInquiryPopupOpen, setIsVillaInquiryPopupOpen] = useState(false);

  // Function to open the modal with the selected service
  const openServiceModal = (index: number) => {
    setSelectedService(index);
    setIsModalOpen(true);
    // Add a class to prevent body scrolling when modal is open
    document.body.classList.add('overflow-hidden');
  };

  // Function to close the modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
    // Remove the class to allow body scrolling again
    document.body.classList.remove('overflow-hidden');
  };

  // Function to open the email popup
  const openEmailPopup = (serviceTitle: string) => {
    setEmailPopupServiceTitle(serviceTitle);
    setIsEmailPopupOpen(true);
  };

  // Function to close the email popup
  const closeEmailPopup = () => {
    setIsEmailPopupOpen(false);
  };
  
  // Functions for curated stay popup
  const openCuratedStayPopup = () => {
    setIsCuratedStayPopupOpen(true);
  };
  
  const closeCuratedStayPopup = () => {
    setIsCuratedStayPopupOpen(false);
  };
  
  // Functions for chat popup
  const openChatPopup = () => {
    setIsChatPopupOpen(true);
  };
  
  const closeChatPopup = () => {
    setIsChatPopupOpen(false);
  };
  
  // Functions for villa inquiry popup
  const openVillaInquiryPopup = () => {
    setIsVillaInquiryPopupOpen(true);
  };
  
  const closeVillaInquiryPopup = () => {
    setIsVillaInquiryPopupOpen(false);
  };

  // Use ref for scroll position tracking
  const scrollRef = useRef(null);
  const { scrollY } = useScroll();

  // Transform values for the bubble animation based on scroll
  const pulseScale = useTransform(
    scrollY,
    [0, 300, 600, 900, 1200],
    [1, 1.05, 1, 1.05, 1]
  );

  const glowOpacity = useTransform(
    scrollY,
    [0, 500, 1000, 1500],
    [0.3, 0.6, 0.3, 0.6]
  );

  // States for the personalization form
  const [showForm, setShowForm] = useState(true);
  const [selectedExperience, setSelectedExperience] = useState("");
  const [selectedParty, setSelectedParty] = useState("");
  const [selectedTiming, setSelectedTiming] = useState("");
  const [email, setEmail] = useState("");

  const isFormValid = () => {
    return selectedExperience && selectedParty && selectedTiming && email;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (isFormValid()) {
      setShowForm(false);

      // Here you would typically send this data to your backend/email service
      console.log({
        experience: selectedExperience,
        party: selectedParty,
        timing: selectedTiming,
        email,
      });
      setSelectedExperience("");
      setSelectedParty("");
      setSelectedTiming("");

      // Scroll to the top of the card after submission
      setTimeout(() => {
        const cardElement = document.getElementById("personalization-card");
        if (cardElement) {
          cardElement.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  };

  // Add this useEffect for hash navigation
  useEffect(() => {
    // Function to handle hash scrolling
    const handleHashScroll = () => {
      // Get the hash without the # symbol
      const hash = window.location.hash.substring(1);

      if (hash) {
        // Small delay to ensure DOM is fully loaded
        setTimeout(() => {
          const element = document.getElementById(hash);
          if (element) {
            // Scroll to the element
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 500);
      }
    };

    // Call on initial page load
    handleHashScroll();

    // Also handle when hash changes
    window.addEventListener("hashchange", handleHashScroll);

    // Cleanup
    return () => {
      window.removeEventListener("hashchange", handleHashScroll);
    };
  }, []);

  // Update the useEffect for scroll tracking to detect active scrolling
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      // Show button after hero section begins to scroll
      if (scrollPosition > 100 && !hasScrolled) {
        setHasScrolled(true);
      } else if (scrollPosition <= 50 && hasScrolled) {
        setHasScrolled(false);
      }

      // Set scrolling state to true and clear any existing timeout
      setIsScrolling(true);

      // Clear previous timeout if it exists
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      // Set a new timeout to stop the pulse effect after scrolling stops
      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      // Clear timeout on cleanup
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [hasScrolled]);

  const services = [
    {
      title: "Moments of Pure Magic",
      description:
        "Where ordinary celebrations transcend into legendary experiences. Your special moments, elevated beyond imagination.",
      icon: "🎉",
      image:
        "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=2070&auto=format&fit=crop",
      details: [
        "Your dreams, orchestrated to perfection",
        "Every celebration, a masterpiece",
        "Memories that last generations",
        "Magic in every moment",
      ],
      expandedContent: {
        title: "Celebration Excellence",
        description:
          "From intimate gatherings to grand galas, we transform your vision into reality with meticulous attention to detail.",
        features: [
          "Custom event design and styling",
          "Exclusive venue access",
          "Entertainment booking",
          "Photography and videography",
        ],
        cta: "Plan Your Celebration",
        testimonials: [
          {
            quote:
              "Our anniversary celebration exceeded every expectation. Pure magic!",
            author: "Elizabeth & Richard",
            location: "Bali Cliffside Villa",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=2070",
          "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070",
        ],
      },
    },
    {
      title: "Culinary Artistry Unleashed",
      description:
        "Where passion meets plate, and every bite awakens emotions you didn't know existed. Your culinary dreams, transformed into reality.",
      icon: "🍽️",
      image:
        "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1974&auto=format&fit=crop",
      details: [
        "Your desires, anticipated before you speak",
        "Each dish, a masterpiece crafted for you alone",
        "Michelin-starred excellence at your command",
        "Every craving honored, every whim fulfilled",
      ],
      expandedContent: {
        title: "Extraordinary Culinary Journeys",
        description:
          "Experience the pinnacle of gastronomic excellence with our curated dining experiences featuring world-renowned chefs.",
        features: [
          "Private chef experiences in your villa",
          "Exclusive restaurant reservations",
          "Personalized menu creation",
          "Wine and spirits pairing",
        ],
        chefShowcase: [
          {
            name: "Chef Dominique Ansel",
            specialty: "French Contemporary",
            sampleMenu: [
              "Amuse-bouche: Caviar with crème fraîche on brioche",
              "First: Foie gras terrine with truffle and fig compote",
              "Second: Pan-seared scallops with cauliflower purée",
              "Main: Wagyu beef with bordelaise sauce and seasonal vegetables",
              "Dessert: Signature chocolate soufflé with vanilla bean ice cream",
            ],
          },
          {
            name: "Chef Gaggan Anand",
            specialty: "Progressive Indian",
            sampleMenu: [
              "Amuse-bouche: Spherified yogurt with spiced chutney",
              "First: Charcoal prawn with curry leaf oil",
              "Second: Truffle ghee risotto with aged basmati",
              "Main: Tandoori lamb chops with saffron foam",
              "Dessert: Deconstructed betel leaf paan with rose cream",
            ],
          },
        ],
        villaPairings: [
          {
            villa: "Cliffside Sanctuary, Amalfi",
            setting: "Sunset terrace overlooking the Mediterranean",
            specialty: "Fresh seafood and Italian classics",
          },
          {
            villa: "Balinese Retreat, Ubud",
            setting: "Candlelit jungle pavilion by waterfall",
            specialty: "Farm-to-table Indonesian fusion",
          },
          {
            villa: "Alpine Lodge, Courchevel",
            setting: "Fireside dining with mountain views",
            specialty: "Alpine comfort cuisine with French influence",
          },
        ],
        testimonials: [
          {
            quote:
              "The private chef experience was beyond extraordinary. Each course told a story of the region while surprising our palates.",
            author: "Jonathan K., Food Critic",
            location: "Santorini Villa",
          },
          {
            quote:
              "Having a Michelin-starred chef prepare breakfast in our villa kitchen was the highlight of our honeymoon.",
            author: "Sarah & Michael",
            location: "Provence Estate",
          },
        ],
        cta: "Book a Private Dinner",
        gallery: [
          "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070",
          "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070",
          "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070",
        ],
      },
    },
    {
      title: "Time, Reclaimed",
      description:
        "Surrender the burden of planning. Every journey becomes a moment of pure luxury, where time stands still for your pleasure alone.",
      icon: "🚗",
      image:
        "https://ilovemoving.com/wp-content/uploads/2020/11/adobestock_189740072-scaled-1.jpeg",
      details: [
        "Your chariot awaits, always",
        "Invisible service, impeccable attention",
        "Every movement, orchestrated perfection",
        "Freedom to savor life's precious moments",
      ],
      expandedContent: {
        title: "Seamless Luxury Transportation",
        description:
          "From private jets to luxury yachts, experience travel as it should be—effortless, elegant, and exclusively yours.",
        features: [
          "Private jet charters",
          "Luxury vehicle fleet",
          "Yacht and helicopter transfers",
          "VIP airport services",
        ],
        cta: "Arrange Your Journey",
        testimonials: [
          {
            quote:
              "From touchdown to villa arrival was under 30 minutes. No lines, no waiting—just perfection.",
            author: "Alexander T.",
            location: "St. Barts",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=2070",
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070",
        ],
      },
    },
    {
      title: "Sanctuary of Serenity",
      description:
        "Let the world melt away as we craft your personal paradise. Where every touch is a whisper of luxury, and peace finds its true meaning.",
      icon: "💆‍♀️",
      image:
        "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop",
      details: [
        "Surrender to blissful transformation",
        "Your body and soul, renewed",
        "Tranquility, delivered to your doorstep",
        "Every stress dissolved, every tension released",
      ],
      expandedContent: {
        title: "Bespoke Wellness Experiences",
        description:
          "Transform your villa into a private spa sanctuary with our curated wellness experiences.",
        features: [
          "In-villa spa treatments",
          "Private yoga and meditation",
          "Personalized fitness programs",
          "Holistic wellness consultations",
        ],
        cta: "Design Your Wellness Journey",
        testimonials: [
          {
            quote:
              "The daily sunrise yoga followed by massage on our private deck was transformative. I've never felt so centered.",
            author: "Emma L.",
            location: "Maldives Overwater Villa",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=2070",
          "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070",
        ],
      },
    },
    {
      title: "Dreams Made Real",
      description:
        "Where impossible becomes 'already done.' Your wildest adventures, meticulously crafted into unforgettable realities.",
      icon: "🌅",
      image:
        "https://exodus-website.s3.amazonaws.com/uploads/2023/06/Hero-Join-the-Adventure-1024x683.jpg",
      details: [
        "Hidden wonders, yours to discover",
        "Every adventure, personally curated",
        "Memories waiting to be born",
        "The extraordinary, made effortless",
      ],
      expandedContent: {
        title: "Extraordinary Adventures",
        description:
          "From helicopter glacier landings to private island picnics, we specialize in the impossible.",
        features: [
          "Exclusive access experiences",
          "Custom adventure itineraries",
          "Expert guides and instructors",
          "Luxury equipment and gear",
        ],
        cta: "Explore Possibilities",
        testimonials: [
          {
            quote:
              "They arranged a private sunrise visit to Angkor Wat followed by breakfast in the temple ruins. Utterly magical.",
            author: "David & Catherine",
            location: "Cambodia",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?q=80&w=2070",
          "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070",
        ],
      },
    },
    {
      title: "Desires Anticipated",
      description:
        "In the realm of true luxury, wishes don't wait to be spoken. Every detail of your perfect moment, arranged before you even dream it.",
      icon: "🛒",
      image:
        "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?q=80&w=2070&auto=format&fit=crop",
      details: [
        "Your preferences, our obsession",
        "Every detail, meticulously prepared",
        "Perfection in the smallest touches",
        "Anticipation elevated to an art",
      ],
      expandedContent: {
        title: "Bespoke Luxury Services",
        description:
          "From personal shopping to custom experiences, we anticipate your every desire.",
        features: [
          "Personal shopping and styling",
          "Custom gift curation",
          "Special occasion planning",
          "Bespoke experiences",
        ],
        cta: "Share Your Desires",
        testimonials: [
          {
            quote:
              "They remembered my wife loves orchids and filled our villa with rare varieties for our anniversary. We never mentioned it once during planning.",
            author: "Robert J.",
            location: "Thailand",
          },
        ],
        gallery: [
          "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=2070",
          "https://images.unsplash.com/photo-1470309864661-68328b2cd0a5?q=80&w=2070",
        ],
      },
    },
  ];

  // Add new team members data
  const teamMembers = [
    {
      name: "Sofia",
      role: "Wellness Curator",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1000&auto=format&fit=crop",
      description:
        "Crafting transformative wellness experiences that rejuvenate body and soul.",
      expertise: ["Spa Retreats", "Mindfulness", "Holistic Health"],
    },
    {
      name: "Jean",
      role: "Culinary Specialist",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop",
      description:
        "Orchestrating extraordinary dining experiences and culinary journeys.",
      expertise: ["Fine Dining", "Wine Pairing", "Private Chefs"],
    },
    {
      name: "Kamon",
      role: "Culture & Local Liaisons",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
      description:
        "Your bridge to authentic local experiences and hidden cultural treasures.",
      expertise: ["Local Insights", "Cultural Events", "Private Tours"],
    },
  ];

  const testimonials = [
    {
      quote:
        "I've never had anyone anticipate my preferences like this. It was as if they knew what I desired before I even articulated it.",
      author: "James W., Private Banker",
      title: "Private Banker",
      location: "Singapore",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop",
      experienceImage:
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop",
      experience: "Private yacht journey around Phuket",
    },
    {
      quote:
        "Every detail was handled with absolute perfection. From our arrival to departure, not a single moment was left to chance.",
      author: "Michelle L., Executive Director",
      title: "Executive Director",
      location: "Hong Kong",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop",
      experienceImage:
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070&auto=format&fit=crop",
      experience: "Exclusive villa retreat in Bali",
    },
    {
      quote:
        "They transformed our family vacation into an unforgettable journey filled with moments we'll cherish for generations.",
      author: "Takashi R., Business Owner",
      title: "Business Owner",
      location: "Tokyo",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1624797432677-6f803a98acb3?q=80&w=1974&auto=format&fit=crop",
      experienceImage:
        "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop",
      experience: "Multi-generational family adventure in Niseko",
    },
  ];

  return (
    <div
      ref={scrollRef}
      className="min-h-screen bg-gray-50 dark:bg-neutral-900"
    >
      <ToastContainer />
      
      {/* Email Popup for services */}
      <EmailPopup 
        isOpen={isEmailPopupOpen} 
        onClose={closeEmailPopup} 
        title={`Request ${emailPopupServiceTitle} Experience`}
        description={`Share your details to receive personalized information about our ${emailPopupServiceTitle} experience.`}
      />
      
      {/* Email Popup for Curated Stay */}
      <EmailPopup 
        isOpen={isCuratedStayPopupOpen} 
        onClose={closeCuratedStayPopup} 
        title="Request a Curated Stay"
        description="Share your details to begin planning your bespoke luxury villa experience with our dedicated concierge team."
      />
      
      {/* Email Popup for Chat With Concierge */}
      <EmailPopup 
        isOpen={isChatPopupOpen} 
        onClose={closeChatPopup} 
        title="Chat With Your Personal Concierge"
        description="Share your contact information and our concierge team will reach out to discuss your luxury travel needs and preferences."
      />
      
      {/* Email Popup for Villa Inquiry */}
      <EmailPopup 
        isOpen={isVillaInquiryPopupOpen} 
        onClose={closeVillaInquiryPopup} 
        title="Villa Inquiry"
        description="Share your details to receive information about our exclusive villa collection tailored to your preferences."
      />

      {/* Hero Section with Image Slider (copied from corporate-retreats page) */}
      <div className="relative h-screen w-full overflow-hidden">
        {/* Image Slider Background */}
        <div className="absolute inset-0 z-10">
          <ImageSlider
            images={[
              "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Japan/Niseko/0005/Pic01.webp",
              "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Thailand/Phuket/0032/Pic01.webp",
              "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Japan/Niseko/0008/Pic03.webp",
              "https://villaz.b-cdn.net/Bkklucy/Bkklucy/Japan/Niseko/0014/Pic01.jpg",
            ]}
            interval={3000} // 5 seconds per image
          />
        </div>

        {/* Darker backdrop for better contrast */}
        <div
          className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/15 "
          style={{
            backgroundImage:
              "linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent)",
          }}
        >
          {/* Logo section integrated with the centered content */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-indigo-700/70 animate-ping"></div>
              <div className="relative bg-indigo-600 rounded-full shadow-lg border-4 border-white dark:border-indigo-900 overflow-hidden w-full h-full flex items-center justify-center z-10">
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

          {/* Existing concierge hero content */}
          <div className="text-center text-white max-w-4xl px-6">
            <span className="block mb-4 md:mb-6 text-xs md:text-sm font-medium tracking-widest uppercase text-violet-200">
              Everything Handled. Nothing Left to Chance.
            </span>
            <h1 className="font-playfair text-3xl sm:text-4xl md:text-7xl font-bold mb-5 md:mb-8 leading-tight">
              Where desires are Anticipated,
              <br />
              not Asked.
            </h1>
            <p className="text-base sm:text-lg md:text-2xl text-white font-light max-w-3xl mx-auto leading-relaxed mt-2">
              "In the world of true luxury, excellence isn't delivered – it's
              anticipated. Every desire met, every dream fulfilled, before you
              even whisper it."
            </p>
          </div>
        </div>

        {/* Navigation Controls on top of everything with high z-index */}

        {/* Dot Indicators - Above everything */}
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

      {/* Introduction */}
      <div className="relative py-16 md:py-24 bg-neutral-100 dark:bg-neutral-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-playfair text-2xl sm:text-3xl md:text-5xl font-semibold mb-6 md:mb-8 text-neutral-900 dark:text-white leading-tight">
              Beyond Service.
              <br />
              Beyond Luxury.
            </h2>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-medium mb-6 md:mb-8 text-primary-500 dark:text-primary-400 leading-tight">
              A stay where no need goes unspoken. No detail, overlooked.
            </h3>
            <p className="text-base sm:text-lg md:text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed">
              We don't wait for requests – we anticipate desires. In your world
              of perfect moments, nothing is left to chance. Every detail is
              considered, every preference remembered, every experience crafted
              to exceed your wildest dreams. This isn't just service; this is
              the art of anticipation.
            </p>
          </div>
        </div>
      </div>

      {/* Personalization Entry Point - Luxury Edition */}
      <div className="pb-16 md:pb-24 bg-neutral-100 dark:bg-neutral-800">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div
              id="personalization-card"
              className="relative bg-gradient-to-br from-indigo-900/90 to-violet-900/90 rounded-2xl overflow-hidden shadow-2xl"
            >
              {/* Luxury pattern overlay */}
              <div className="absolute inset-0 opacity-5">
                <svg
                  width="100%"
                  height="100%"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern
                      id="luxury-pattern"
                      x="0"
                      y="0"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M0 20h40M20 0v40"
                        stroke="currentColor"
                        strokeWidth="0.5"
                      />
                    </pattern>
                  </defs>
                  <rect
                    width="100%"
                    height="100%"
                    fill="url(#luxury-pattern)"
                  />
                </svg>
              </div>

              {/* Accent line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-400"></div>

              {/* Main content - will be conditionally shown based on submission state */}
              {showForm ? (
                <div className="relative z-10 p-10 md:p-16">
                  <div className="text-center mb-12">
                    <span className="block text-violet-300 text-sm tracking-widest uppercase mb-3">
                      Exclusively For You
                    </span>
                    <h3 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-6">
                      Curate Your Bespoke Escape
                    </h3>
                    <div className="w-24 h-px bg-gradient-to-r from-indigo-400 to-violet-400 mx-auto mb-6"></div>
                    <p className="text-lg md:text-xl text-indigo-100 mb-2 font-light">
                      Not Sure Where to Begin?
                    </p>
                    <p className="text-base md:text-lg text-indigo-200/80 max-w-2xl mx-auto">
                      Let us craft your ideal villa experience based on your
                      distinct preferences and travel dreams.
                    </p>
                  </div>

                  {/* Quiz Component - 3 Steps */}
                  <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                    <form
                      id="preference-form"
                      onSubmit={handleFormSubmit}
                      className="space-y-6"
                    >
                      <div>
                        <label className="block text-violet-200 mb-2 text-lg">
                          1. What type of escape are you planning?
                        </label>
                        <div className="flex justify-between space-x-1">
                          {[
                            { label: "Couples", icon: "👩‍❤️‍👨" },
                            { label: "Family", icon: "👨‍👩‍👧‍👦" },
                            { label: "Wellness", icon: "🧘" },
                            { label: "Executive", icon: "🧑‍💼" },
                            { label: "Celebration", icon: "🍾" },
                          ].map((option) => (
                            <label
                              key={option.label}
                              className={`flex flex-row items-center px-2 py-1.5 rounded-lg cursor-pointer transition-all border min-w-0 flex-1 text-center justify-center
                                ${
                                  selectedExperience === option.label
                                    ? "bg-white/20 border-violet-300"
                                    : "bg-white/10 border-white/10 hover:bg-white/15"
                                }`}
                              onClick={() =>
                                setSelectedExperience(option.label)
                              }
                            >
                              <div className="text-lg mr-1 flex-shrink-0">
                                {option.icon}
                              </div>
                              <div
                                className={`h-3 w-3 rounded-full border border-violet-300/50 mr-1 flex items-center justify-center flex-shrink-0
                                ${
                                  selectedExperience === option.label
                                    ? "bg-violet-300"
                                    : ""
                                }`}
                              ></div>
                              <span className="text-white text-xs">
                                {option.label}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-violet-200 mb-2 text-lg">
                          2. What vibe suits you best?
                        </label>
                        <div className="flex justify-between space-x-1">
                          {[
                            "Peaceful",
                            "Glamorous",
                            "Cultural",
                            "Indulgent",
                          ].map((option) => (
                            <label
                              key={option}
                              className={`flex flex-row items-center p-3 rounded-lg cursor-pointer transition-all border min-w-0 flex-1
                                ${
                                  selectedParty === option
                                    ? "bg-white/20 border-violet-300"
                                    : "bg-white/10 border-white/10 hover:bg-white/15"
                                }`}
                              onClick={() => setSelectedParty(option)}
                            >
                              <div
                                className={`h-4 w-4 rounded-full border-2 mr-3 flex items-center justify-center flex-shrink-0
                                ${
                                  selectedParty === option
                                    ? "border-violet-300"
                                    : "border-violet-300/50"
                                }`}
                              >
                                {selectedParty === option && (
                                  <div className="h-2 w-2 rounded-full bg-violet-300"></div>
                                )}
                              </div>
                              <span className="text-white truncate">
                                {option}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-violet-200 mb-3 text-lg">
                          3. When are you traveling?
                        </label>
                        <div className="flex justify-between gap-2 overflow-x-auto pb-2">
                          {["30 days", "90 days", "flexible"].map((option) => (
                            <label
                              key={option}
                              className={`flex flex-row items-center p-3 rounded-lg cursor-pointer transition-all border min-w-0 flex-1
                                ${
                                  selectedTiming === option
                                    ? "bg-white/20 border-violet-300"
                                    : "bg-white/10 border-white/10 hover:bg-white/15"
                                }`}
                              onClick={() => setSelectedTiming(option)}
                            >
                              <div
                                className={`h-4 w-4 rounded-full border-2 mr-3 flex items-center justify-center flex-shrink-0
                                ${
                                  selectedTiming === option
                                    ? "border-violet-300"
                                    : "border-violet-300/50"
                                }`}
                              >
                                {selectedTiming === option && (
                                  <div className="h-2 w-2 rounded-full bg-violet-300"></div>
                                )}
                              </div>
                              <span className="text-white truncate">
                                {option}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10">
                        <label className="block text-violet-200 mb-3 text-lg">
                          Where shall we send your personalized recommendations?
                        </label>
                        <div className="flex flex-col sm:flex-row gap-4">
                          <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-grow bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-indigo-200/50 focus:outline-none focus:ring-2 focus:ring-violet-300/40 focus:border-transparent"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                          />
                          <button
                            type="submit"
                            disabled={!isFormValid()}
                            className={`relative overflow-hidden group px-6 py-3 font-medium rounded-lg shadow-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap hover:scale-[1.02] transition-transform duration-300 ease-in-out
                              ${
                                isFormValid()
                                  ? "bg-gradient-to-r from-indigo-600 to-violet-500 text-white hover:shadow-indigo-300/30"
                                  : "bg-gray-600 text-gray-300 cursor-not-allowed"
                              }`}
                          >
                            {isFormValid() && (
                              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
                            )}
                            <span className="text-base font-semibold">
                              Curate My Experience
                            </span>
                            <span className="relative group-hover:translate-x-1 transition-transform duration-300">
                              ➤
                            </span>
                          </button>
                        </div>
                        <p className="mt-4 text-indigo-200/60 text-sm">
                          We'll craft a bespoke selection of villas and
                          experiences tailored to your preferences.
                        </p>
                      </div>
                    </form>
                  </div>
                </div>
              ) : (
                /* Success message displayed after form submission */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="relative z-10 p-10 md:p-16 flex flex-col items-center justify-center min-h-[500px]"
                >
                  <div className="mb-6 text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.2, 1] }}
                      transition={{ duration: 0.7, delay: 0.2 }}
                      className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-indigo-400 to-violet-500 mb-8"
                    >
                      <svg
                        className="w-12 h-12 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                          d="M5 13l4 4L19 7"
                        ></path>
                      </svg>
                    </motion.div>

                    <motion.h3
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      className="text-3xl md:text-4xl font-bold text-white mb-4"
                    >
                      Your Journey Begins
                    </motion.h3>

                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "5rem" }}
                      transition={{ duration: 0.5, delay: 0.7 }}
                      className="h-px bg-gradient-to-r from-indigo-400 to-violet-400 mx-auto mb-6"
                    ></motion.div>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.9 }}
                      className="text-lg md:text-xl text-indigo-100 mb-4 font-light max-w-2xl mx-auto"
                    >
                      Thank you for entrusting us with your dreams. Within
                      moments, our dedicated concierge team will begin crafting
                      an experience uniquely yours.
                    </motion.p>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 1.1 }}
                      className="text-base text-indigo-200/80 mb-10"
                    >
                      Your personalized recommendations are on their way to{" "}
                      <span className="text-violet-300">{email}</span>
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 1.3 }}
                    >
                      <button
                        onClick={() => setShowForm(true)}
                        className="px-6 py-3 bg-transparent border border-violet-300 text-violet-300 rounded-lg hover:bg-violet-300/10 transition-all hover:scale-[1.02] transition-transform duration-300 ease-in-out"
                      >
                        Curate Another Experience
                      </button>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div
        id="weddings"
        className="py-12 md:py-20 bg-neutral-100 dark:bg-neutral-800"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-white dark:bg-neutral-900 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 flex flex-col"
              >
                {/* Animated border overlay */}
                <div className="absolute inset-0 rounded-2xl border-2 border-indigo-500/0 group-hover:border-indigo-500/80 transition-colors duration-700"></div>

                {/* Animated corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 rounded-tl-2xl border-transparent group-hover:border-violet-400 transition-all duration-700 delay-100"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 rounded-tr-2xl border-transparent group-hover:border-violet-400 transition-all duration-700 delay-200"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 rounded-bl-2xl border-transparent group-hover:border-violet-400 transition-all duration-700 delay-300"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 rounded-br-2xl border-transparent group-hover:border-violet-400 transition-all duration-700 delay-400"></div>

                {/* Shimmering border effect */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-400/0 via-indigo-400/30 to-indigo-400/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1500"></div>
                </div>

                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="font-playfair text-2xl font-semibold mb-4 text-neutral-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300 mb-6 text-lg">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-auto">
                    {service.details.map((detail, idx) => (
                      <li
                        key={idx}
                        className="flex items-center text-sm text-neutral-500 dark:text-neutral-400"
                      >
                        <span className="mr-2 text-primary-500">✦</span>
                        {detail}
                      </li>
                    ))}
                  </ul>

                  {/* Learn More Button - Now opens the modal */}
                  <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-700">
                    <button
                      onClick={() => openServiceModal(index)}
                      className="w-full mb-4 group relative overflow-hidden py-3 bg-transparent text-indigo-600 dark:text-violet-400 font-medium text-sm rounded-lg border border-indigo-500 dark:border-violet-400 hover:bg-indigo-50 dark:hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform duration-300 ease-in-out"
                    >
                      <span className="text-sm">✦</span>
                      <span>Learn More</span>
                      <span className="relative transform transition-transform duration-300">
                        ↓
                      </span>

                      {/* Subtle shimmer effect on hover */}
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-100/0 via-indigo-100/20 to-indigo-100/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </button>

                    {/* Request This Experience button */}
                    <button 
                      onClick={() => openEmailPopup(service.title)}
                      className="w-full group relative overflow-hidden py-3 bg-transparent text-indigo-600 dark:text-violet-400 font-medium text-sm rounded-lg border border-indigo-500 dark:border-violet-400 hover:bg-indigo-50 dark:hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform duration-300 ease-in-out"
                    >
                      <span className="text-sm">✦</span>
                      <span>Request This Experience</span>
                      <span className="relative group-hover:translate-x-1 transition-transform duration-300">
                        →
                      </span>

                      {/* Subtle shimmer effect on hover */}
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-100/0 via-indigo-100/20 to-indigo-100/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Service Details Modal */}
      <AnimatePresence>
        {isModalOpen && selectedService !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={closeModal}
          >
            <div className="relative w-full max-w-4xl mx-auto">
              {/* Modal Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 md:top-6 md:right-6 bg-white dark:bg-white rounded-full p-2 md:p-2.5 text-black shadow-lg hover:scale-110 transition-transform duration-200 z-50 border border-gray-100"
                aria-label="Close modal"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 md:h-5 md:w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl w-full max-h-[80vh] overflow-y-auto overflow-x-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Service details content */}
                {services[selectedService] && (
                  <div className="flex flex-col">
                    {/* Header Section with Image */}
                    <div className="relative h-64 md:h-80 overflow-hidden rounded-t-2xl">
                      <Image
                        src={services[selectedService].image}
                        alt={services[selectedService].title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white">
                        <span className="block text-4xl mb-2">
                          {services[selectedService].icon}
                        </span>
                        <h3 className="font-playfair text-2xl md:text-4xl font-semibold mb-2">
                          {services[selectedService].title}
                        </h3>
                      </div>
                    </div>

                    {/* Main Content */}
                    <div className="p-6 md:p-8">
                      {/* Main Expanded Content */}
                      <div className="mb-8">
                        <h4 className="font-playfair text-2xl font-semibold mb-4 text-neutral-900 dark:text-white">
                          {services[selectedService].expandedContent?.title || services[selectedService].title}
                        </h4>
                        <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-6">
                          {services[selectedService].expandedContent?.description || services[selectedService].description}
                        </p>

                        {/* Features List */}
                        {services[selectedService].expandedContent?.features && (
                          <div className="mb-8">
                            <h5 className="text-xl font-medium mb-4 text-neutral-800 dark:text-neutral-200">
                              Signature Offerings
                            </h5>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {services[selectedService].expandedContent.features.map(
                                (feature, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-center text-base text-neutral-600 dark:text-neutral-400 bg-indigo-50 dark:bg-neutral-800/50 p-3 rounded-lg"
                                  >
                                    <span className="mr-3 text-indigo-500 text-lg">
                                      ✧
                                    </span>
                                    {feature}
                                  </li>
                                )
                              )}
                            </ul>
                          </div>
                        )}

                        {/* Chef Showcase - Special case for Culinary */}
                        {services[selectedService].expandedContent?.chefShowcase && (
                          <div className="mb-8">
                            <h5 className="text-xl font-medium mb-4 text-neutral-800 dark:text-neutral-200">
                              Featured Chefs
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {services[selectedService].expandedContent.chefShowcase.map(
                                (chef, idx) => (
                                  <div
                                    key={idx}
                                    className="p-4 bg-white dark:bg-neutral-800 rounded-lg shadow-sm border border-indigo-100 dark:border-neutral-700"
                                  >
                                    <h6 className="font-medium text-lg text-neutral-800 dark:text-neutral-200 mb-2">
                                      {chef.name}{" "}
                                      <span className="text-indigo-500">
                                        •
                                      </span>{" "}
                                      {chef.specialty}
                                    </h6>
                                    <div className="mt-3">
                                      <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                                        Sample Menu:
                                      </p>
                                      <ul className="space-y-2">
                                        {chef.sampleMenu.map(
                                          (item, itemIdx) => (
                                            <li
                                              key={itemIdx}
                                              className="text-sm text-neutral-600 dark:text-neutral-400 italic pl-3 border-l-2 border-indigo-300 dark:border-indigo-700"
                                            >
                                              {item}
                                            </li>
                                          )
                                        )}
                                      </ul>
                                    </div>
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        )}

                        {/* Villa Pairings - Special case for Culinary */}
                        {services[selectedService].expandedContent?.villaPairings && (
                          <div className="mb-8">
                            <h5 className="text-xl font-medium mb-4 text-neutral-800 dark:text-neutral-200">
                              Perfect Villa Pairings
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {services[selectedService].expandedContent.villaPairings.map(
                                (pairing, idx) => (
                                  <div
                                    key={idx}
                                    className="p-4 bg-white dark:bg-neutral-800 rounded-lg shadow-sm border border-indigo-100 dark:border-neutral-700"
                                  >
                                    <h6 className="font-medium text-base text-neutral-800 dark:text-neutral-200 mb-2">
                                      {pairing.villa}
                                    </h6>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                                      <span className="font-medium text-indigo-600 dark:text-indigo-400">Setting:</span> {pairing.setting}
                                    </p>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                      <span className="font-medium text-indigo-600 dark:text-indigo-400">Specialty:</span> {pairing.specialty}
                                    </p>
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        )}

                        {/* Testimonials */}
                        {services[selectedService].expandedContent?.testimonials && (
                          <div className="mb-8 bg-indigo-50 dark:bg-neutral-800/50 rounded-xl p-6">
                            <h5 className="text-xl font-medium mb-4 text-neutral-800 dark:text-neutral-200">
                              Guest Experiences
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {services[selectedService].expandedContent.testimonials.map(
                                (testimonial, idx) => (
                                  <div key={idx} className="bg-white dark:bg-neutral-900/50 p-4 rounded-lg shadow-sm">
                                    <p className="text-neutral-600 dark:text-neutral-300 italic text-base mb-3">
                                      "{testimonial.quote}"
                                    </p>
                                    <p className="text-indigo-600 dark:text-indigo-400 text-sm">
                                      — {testimonial.author},{" "}
                                      <span className="text-neutral-500 dark:text-neutral-400">
                                        {testimonial.location}
                                      </span>
                                    </p>
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        )}

                        {/* Gallery */}
                        {services[selectedService].expandedContent?.gallery && (
                          <div className="mb-8">
                            <h5 className="text-xl font-medium mb-4 text-neutral-800 dark:text-neutral-200">
                              Gallery
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {services[selectedService].expandedContent.gallery.map(
                                (image, idx) => (
                                  <div
                                    key={idx}
                                    className="relative h-48 rounded-lg overflow-hidden shadow-md group"
                                  >
                                    <Image
                                      src={image}
                                      alt={`${services[selectedService].title} gallery image ${idx + 1}`}
                                      fill
                                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* CTA Buttons */}
                      <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
                        <button 
                          onClick={() => openEmailPopup(services[selectedService]?.title || "")}
                          className="flex-1 group relative overflow-hidden py-4 bg-gradient-to-r from-indigo-600 to-violet-500 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 hover:scale-[1.02] duration-300 ease-in-out"
                        >
                          <span className="relative flex items-center gap-2">
                            <span className="text-lg">✦</span>
                            <span>Request This Experience</span>
                          </span>
                          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        </button>
                        <button 
                          onClick={closeModal}
                          className="flex-1 py-4 bg-transparent text-indigo-600 dark:text-violet-400 font-medium rounded-lg border border-indigo-500 dark:border-violet-400 hover:bg-indigo-50 dark:hover:bg-neutral-800/50 transition-all flex items-center justify-center gap-2 hover:scale-[1.02] duration-300 ease-in-out"
                        >
                          Close Details
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Meet Your Concierge Team Section */}
      <div className="py-16 md:py-24 bg-neutral-100 dark:bg-neutral-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl md:text-5xl font-semibold mb-6 text-neutral-900 dark:text-white">
              Meet Your Concierge Team
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto mb-8"></div>
            <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              Dedicated specialists committed to crafting your perfect moments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative group h-full"
              >
                <div className="relative overflow-hidden rounded-2xl bg-white p-6 h-full flex flex-col">
                  {/* Elegant pulsing border animation */}
                  <div className="absolute inset-0 rounded-2xl border border-indigo-300/0 group-hover:border-indigo-300/70 transition-colors duration-500"></div>

                  {/* Subtle corner animations */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-t border-l rounded-tl-2xl border-indigo-400/0 group-hover:border-indigo-400/70 transition-all duration-700 delay-100 group-hover:w-10 group-hover:h-10"></div>
                  <div className="absolute top-0 right-0 w-6 h-6 border-t border-r rounded-tr-2xl border-indigo-400/0 group-hover:border-indigo-400/70 transition-all duration-700 delay-200 group-hover:w-10 group-hover:h-10"></div>
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l rounded-bl-2xl border-indigo-400/0 group-hover:border-indigo-400/70 transition-all duration-700 delay-300 group-hover:w-10 group-hover:h-10"></div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r rounded-br-2xl border-indigo-400/0 group-hover:border-indigo-400/70 transition-all duration-700 delay-400 group-hover:w-10 group-hover:h-10"></div>

                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>

                  {/* Avatar */}
                  <div className="relative w-32 h-32 mx-auto mb-6 shrink-0">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 animate-pulse"></div>
                    <div className="relative rounded-full overflow-hidden border-4 border-white dark:border-neutral-700 shadow-lg w-full h-full">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 768px) 128px, 128px"
                        className="object-cover"
                        priority
                        style={{ position: "absolute" }}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center flex flex-col flex-grow relative z-10">
                    <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2 flex items-center justify-center gap-2">
                      {member.name}
                      <span className="text-xl">
                        {member.role === "Wellness Curator" && "🌿"}
                        {member.role === "Culinary Specialist" && "🍽️"}
                        {member.role === "Culture & Local Liaisons" && "🌎"}
                        {" ✨"}
                      </span>
                    </h3>
                    <div className="text-indigo-600 font-medium mb-4">
                      {member.role}
                    </div>
                    <p className="text-gray-600 dark:text-neutral-300 mb-6 flex-grow">
                      {member.description}
                    </p>

                    {/* Testimonial for the first team member */}
                    {index === 0 && (
                      <div className="mb-6 p-4 bg-indigo-50 dark:bg-neutral-800/50 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
                        <p className="text-gray-600 dark:text-neutral-300 italic text-sm">
                          "I've never had anyone anticipate my preferences like this."
                        </p>
                        <p className="text-indigo-600 dark:text-indigo-400 text-xs mt-1">
                          – James Wu, Private Banker
                        </p>
                      </div>
                    )}

                    {/* Testimonial for the second team member */}
                    {index === 1 && (
                      <div className="mb-6 p-4 bg-indigo-50 dark:bg-neutral-800/50 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
                        <p className="text-gray-600 dark:text-neutral-300 italic text-sm">
                          "The dining experiences they arranged were absolutely extraordinary."
                        </p>
                        <p className="text-indigo-600 dark:text-indigo-400 text-xs mt-1">
                          – Michelle Lee, Executive Director
                        </p>
                      </div>
                    )}

                    {/* Testimonial for the third team member */}
                    {index === 2 && (
                      <div className="mb-6 p-4 bg-indigo-50 dark:bg-neutral-800/50 rounded-lg border border-indigo-100 dark:border-indigo-900/30">
                        <p className="text-gray-600 dark:text-neutral-300 italic text-sm">
                          "Kamon showed us hidden gems we would never have found ourselves."
                        </p>
                        <p className="text-indigo-600 dark:text-indigo-400 text-xs mt-1">
                          – Takashi Ryu, Business Owner
                        </p>
                      </div>
                    )}

                    {/* Expertise Tags */}
                    <div className="flex flex-wrap gap-2 justify-center mt-auto">
                      {member.expertise.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 text-sm bg-indigo-500/10 text-indigo-600 dark:text-violet-400 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Guest Testimonials Section - Enhanced with soft border animations */}
      <div className="pb-16 md:pb-24 bg-gradient-to-b from-neutral-100 to-white dark:from-neutral-800 dark:to-neutral-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl md:text-5xl font-semibold mb-6 text-neutral-900 dark:text-white">
              Voices of Luxury
            </h2>
            <div className="w-24 h-1 bg-indigo-500 mx-auto mb-8"></div>
            <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              Authentic stories from guests who experienced the art of
              anticipation
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group relative h-full"
              >
                <div className="relative bg-white dark:bg-neutral-900 rounded-xl overflow-hidden shadow-xl h-full flex flex-col transform group-hover:scale-[1.02] transition-transform duration-300 ease-in-out">
                  {/* Elegant border animation on hover */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                    <div className="absolute inset-0 rounded-xl border border-indigo-400/40 scale-100 group-hover:scale-95 transition-all duration-1000"></div>
                    <div className="absolute inset-0 rounded-xl border border-violet-400/40 scale-105 group-hover:scale-100 transition-all duration-1000 delay-100"></div>
                  </div>

                  {/* Animated corner accents */}
                  <div className="absolute top-0 left-0 w-10 h-10 pointer-events-none">
                    <div className="absolute top-0 left-0 w-0 h-1 bg-gradient-to-r from-indigo-600 to-violet-500 group-hover:w-full transition-all duration-700 delay-150"></div>
                    <div className="absolute top-0 left-0 w-1 h-0 bg-gradient-to-b from-indigo-600 to-violet-500 group-hover:h-full transition-all duration-700 delay-150"></div>
                  </div>
                  <div className="absolute top-0 right-0 w-10 h-10 pointer-events-none">
                    <div className="absolute top-0 right-0 w-0 h-1 bg-gradient-to-l from-indigo-600 to-violet-500 group-hover:w-full transition-all duration-700 delay-300"></div>
                    <div className="absolute top-0 right-0 w-1 h-0 bg-gradient-to-b from-indigo-600 to-violet-500 group-hover:h-full transition-all duration-700 delay-300"></div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-10 h-10 pointer-events-none">
                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-indigo-600 to-violet-500 group-hover:w-full transition-all duration-700 delay-450"></div>
                    <div className="absolute bottom-0 left-0 w-1 h-0 bg-gradient-to-t from-indigo-600 to-violet-500 group-hover:h-full transition-all duration-700 delay-450"></div>
                  </div>
                  <div className="absolute bottom-0 right-0 w-10 h-10 pointer-events-none">
                    <div className="absolute bottom-0 right-0 w-0 h-1 bg-gradient-to-l from-indigo-600 to-violet-500 group-hover:w-full transition-all duration-700 delay-600"></div>
                    <div className="absolute bottom-0 right-0 w-1 h-0 bg-gradient-to-t from-indigo-600 to-violet-500 group-hover:h-full transition-all duration-700 delay-600"></div>
                  </div>

                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    {/* Quote ornaments */}
                    <div className="relative">
                      <svg
                        className="absolute -top-6 -left-2 h-12 w-12 text-indigo-300/20 dark:text-violet-400/20"
                        fill="currentColor"
                        viewBox="0 0 32 32"
                      >
                        <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                      </svg>

                      {/* Rating Stars - Adding subtle animation */}
                      <div className="flex gap-1 mb-4 ml-6">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <motion.span
                            key={i}
                            className="text-indigo-500"
                            initial={{ opacity: 0.7 }}
                            whileHover={{ scale: 1.2 }}
                            animate={
                              index === 0
                                ? {
                                    opacity: [0.7, 1, 0.7],
                                    scale: [1, 1.1, 1],
                                    transition: {
                                      duration: 2,
                                      repeat: Infinity,
                                      delay: i * 0.3,
                                    },
                                  }
                                : {}
                            }
                          >
                            ★
                          </motion.span>
                        ))}
                      </div>

                      {/* Quote */}
                      <blockquote className="relative text-lg md:text-xl font-light text-neutral-700 dark:text-neutral-300 mb-8 ml-6">
                        {testimonial.quote}
                      </blockquote>
                    </div>

                    {/* Accent line with animation */}
                    <div className="relative">
                      <div className="w-16 h-px bg-gradient-to-r from-indigo-600 to-violet-500 mb-6"></div>
                      <div className="absolute top-0 left-0 w-0 h-px bg-gradient-to-r from-indigo-500/70 to-violet-400/70 group-hover:w-24 transition-all duration-1000 delay-300 mb-6"></div>
                    </div>

                    {/* Author with image */}
                    <div className="flex items-center mt-auto">
                      <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-indigo-300/30 group-hover:border-violet-400/70 transition-colors duration-700 mr-4 shadow-lg">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.author}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                        {/* Subtle pulse animation on the image border */}
                        <div className="absolute inset-0 rounded-full border-2 border-indigo-300/0 group-hover:border-violet-400/30 group-hover:scale-110 transition-all duration-1500"></div>
                      </div>
                      <div>
                        <div className="font-semibold text-lg text-neutral-900 dark:text-white">
                          {testimonial.author}
                        </div>
                        <div className="text-sm text-indigo-600 dark:text-violet-400">
                          {testimonial.title}
                        </div>
                        <div className="text-xs text-neutral-500 dark:text-neutral-400">
                          {testimonial.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Subtle border accent with improved animation */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 overflow-hidden">
                    <div className="h-full w-full bg-gradient-to-r from-indigo-500/0 via-violet-500 to-indigo-500/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1500 ease-in-out"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Aspirational Bold Call-to-Action Section */}
      <div className="text-center mb-16">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-900/30 dark:to-violet-900/30 rounded-2xl p-10 md:p-16 shadow-xl">
            <h2 className="font-playfair text-3xl md:text-5xl font-bold mb-6 text-neutral-900 dark:text-white">
              Ready to Stop Planning and Start Experiencing?
            </h2>
            <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-300 mb-10">
              Speak to your personal concierge today and let us begin crafting
              the unforgettable.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={openCuratedStayPopup}
                className="w-full sm:w-auto group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-indigo-600 to-violet-500 text-white font-medium rounded-xl shadow-lg hover:shadow-indigo-300/30 hover:shadow-lg transition-all ease-in-out duration-150 transform hover:scale-[1.02]"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <span className="relative flex items-center justify-center gap-2">
                  <span className="text-xl">✨</span>
                  <span className="font-semibold">
                    Request a Curated Stay
                  </span>
                </span>
              </button>
              <button
                onClick={openChatPopup}
                className="w-full sm:w-auto group relative overflow-hidden px-8 py-4 bg-transparent text-indigo-600 dark:text-violet-400 font-medium rounded-xl border-2 border-indigo-500 dark:border-violet-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:shadow-lg transition-all ease-in-out duration-150 transform hover:scale-[1.02]"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-50/0 via-indigo-50/30 to-indigo-50/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <span className="relative flex items-center justify-center gap-2">
                  <span className="text-xl">💬</span>
                  <span className="font-semibold">Chat With Concierge</span>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Sticky CTA - Only visible on mobile */}
        <div className="sm:hidden fixed bottom-0 left-0 w-full bg-white dark:bg-neutral-900 shadow-lg z-40 p-3 border-t border-gray-200 dark:border-neutral-700">
          <Link href="mailto:concierge@thevillalist.com?subject=Mobile%20Inquiry">
            <button className="w-full group relative overflow-hidden py-3 bg-gradient-to-r from-indigo-600 to-violet-500 text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all ease-in-out duration-150">
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span className="relative flex items-center justify-center gap-2">
                <span className="text-lg">✨</span>
                <span className="font-semibold">Contact Your Concierge</span>
              </span>
            </button>
          </Link>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="relative py-10 md:py-14">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop"
            alt="Luxury Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* CTA Buttons moved inside testimonial section */}
            <div>
              <h3 className="font-playfair text-2xl sm:text-3xl font-bold mb-4">
                Tell Us Your Dream. We'll Handle the Details.
              </h3>
              <p className="text-base sm:text-lg mb-8">
                Every journey begins with a conversation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div
                  onHoverStart={() => setHoveredButton(0)}
                  onHoverEnd={() => setHoveredButton(null)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative"
                >
                  <button 
                    onClick={openCuratedStayPopup}
                    className="relative overflow-hidden group px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-indigo-600 to-violet-500 text-white font-medium rounded-xl shadow-lg hover:shadow-indigo-300/30 transition-all flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform duration-300 ease-in-out"
                  >
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    <span className="text-lg md:text-xl">📜</span>
                    <span className="text-base md:text-lg font-semibold">
                      Begin Your Custom Itinerary
                    </span>
                    {hoveredButton === 0 && (
                      <motion.span
                        className="absolute text-xl"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                          x: [0, 15, 30],
                          y: [0, -15, -5],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          repeatType: "loop",
                        }}
                      >
                        ✨
                      </motion.span>
                    )}
                  </button>
                </motion.div>

                <motion.div
                  onHoverStart={() => setHoveredButton(1)}
                  onHoverEnd={() => setHoveredButton(null)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative"
                >
                  <button
                    onClick={openChatPopup}
                    className="relative overflow-hidden group px-6 py-3 md:px-8 md:py-4 bg-transparent text-white font-medium rounded-xl border-2 border-white hover:bg-white/10 transition-all flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform duration-300 ease-in-out"
                  >
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    <span className="text-lg md:text-xl">💬</span>
                    <span className="text-base md:text-lg font-semibold">
                      Speak to Your Concierge
                    </span>
                    {hoveredButton === 1 && (
                      <motion.span
                        className="absolute text-xl"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                          x: [0, 15, 30],
                          y: [0, -15, -5],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          repeatType: "loop",
                        }}
                      >
                        ✨
                      </motion.span>
                    )}
                  </button>
                </motion.div>
              </div>
            </div>
            <br />
            <blockquote className="text-xl mt-12 sm:text-2xl md:text-4xl font-light italic leading-relaxed">
              "<strong>Everything Handled. Nothing Left to Chance.</strong>
              Because in the realm of true luxury, certainty is the ultimate
              indulgence."
            </blockquote>
            <p className="mt-6 md:mt-8 text-lg md:text-xl text-violet-200">
              — Your Personal Concierge Team
            </p>
          </div>
        </div>
      </div>

      {/* Sticky Chat CTA - Refined Floating Bubble */}
      <AnimatePresence>
        {hasScrolled && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="fixed right-6 z-50 bottom-20 sm:bottom-6"
          >
            <motion.div
              className="relative"
              style={isScrolling ? {} : { scale: pulseScale }}
              animate={
                isScrolling
                  ? {
                      scale: [1, 1.15, 1],
                      transition: {
                        duration: 0.5,
                        ease: "easeInOut",
                      },
                    }
                  : {}
              }
            >
              {/* Animated glow effect that intensifies during scrolling */}
              <motion.div
                className="absolute inset-0 rounded-full blur-md"
                animate={
                  isScrolling
                    ? {
                        backgroundColor: [
                          "rgba(67, 56, 202, 0.2)",
                          "rgba(167, 139, 250, 0.4)",
                          "rgba(67, 56, 202, 0.2)",
                        ],
                        scale: [1, 1.3, 1],
                        transition: { duration: 0.5 },
                      }
                    : {
                        backgroundColor: "rgba(67, 56, 202, 0.2)",
                        scale: [1, 1.2, 1],
                        transition: {
                          duration: 3,
                          repeat: Infinity,
                          repeatType: "reverse",
                          ease: "easeInOut",
                        },
                      }
                }
              />

              {/* Main button with updated gradient styling */}
              <motion.button
                onClick={() => setIsStickyChatOpen(!isStickyChatOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-600 to-violet-500 text-white rounded-full shadow-lg overflow-hidden hover:scale-[1.02] transition-transform duration-300 ease-in-out"
              >
                {/* Subtle shimmer effect */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 -translate-x-full animate-shimmer"></div>

                {/* Sparkling star icon with enhanced animation during scrolling */}
                <motion.span
                  className="text-xl"
                  animate={
                    isScrolling
                      ? {
                          rotate: [0, 20, -20, 0],
                          scale: [1, 1.3, 1],
                          transition: { duration: 0.5 },
                        }
                      : {
                          rotate: [0, 15, -15, 0],
                          scale: [1, 1.2, 1],
                          transition: {
                            duration: 2,
                            repeat: Infinity,
                            repeatType: "loop",
                          },
                        }
                  }
                >
                  ✨
                </motion.span>

                {/* Text only visible on larger screens */}
                <span className="font-medium hidden sm:inline">
                  Talk to My Concierge
                </span>

                {/* Border accent that glows during scrolling */}
                <motion.div
                  className="absolute inset-x-0 bottom-0 h-0.5"
                  animate={
                    isScrolling
                      ? {
                          backgroundColor: [
                            "rgba(167, 139, 250, 0.3)",
                            "rgba(167, 139, 250, 0.8)",
                            "rgba(167, 139, 250, 0.3)",
                          ],
                          transition: { duration: 0.5 },
                        }
                      : {
                          background:
                            "linear-gradient(to right, rgba(167, 139, 250, 0), rgba(167, 139, 250, 0.6), rgba(167, 139, 250, 0))",
                        }
                  }
                />
              </motion.button>
            </motion.div>

            {/* Popup that appears when the bubble is clicked */}
            <AnimatePresence>
              {isStickyChatOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-16 right-0 w-72 sm:w-80 bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl overflow-hidden"
                >
                  {/* Luxury top accent */}
                  <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500"></div>

                  <div className="p-5">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Personal Concierge
                      </h4>
                      <button
                        onClick={() => setIsStickyChatOpen(false)}
                        className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                      >
                        ✕
                      </button>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      How may we assist with your luxury experience today?
                    </p>

                    <div className="space-y-2">
                      <button 
                        onClick={() => {
                          setIsStickyChatOpen(false);
                          openVillaInquiryPopup();
                        }}
                        className="w-full bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900/40 dark:to-gray-800/40 hover:from-indigo-50 hover:to-violet-50 dark:hover:from-indigo-900/20 dark:hover:to-violet-800/20 text-indigo-800 dark:text-violet-300 py-2 px-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-violet-700 transition-colors duration-300 text-left hover:scale-[1.02] transition-transform duration-300 ease-in-out"
                      >
                        I'm looking for a specific villa
                      </button>

                      <button 
                        onClick={() => {
                          setIsStickyChatOpen(false);
                          openCuratedStayPopup();
                        }}
                        className="w-full bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900/40 dark:to-gray-800/40 hover:from-indigo-50 hover:to-violet-50 dark:hover:from-indigo-900/20 dark:hover:to-violet-800/20 text-indigo-800 dark:text-violet-300 py-2 px-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-violet-700 transition-colors duration-300 text-left hover:scale-[1.02] transition-transform duration-300 ease-in-out"
                      >
                        I need help planning my experience
                      </button>

                      <button 
                        onClick={() => {
                          setIsStickyChatOpen(false);
                          openChatPopup();
                        }}
                        className="w-full bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900/40 dark:to-gray-800/40 hover:from-indigo-50 hover:to-violet-50 dark:hover:from-indigo-900/20 dark:hover:to-violet-800/20 text-indigo-800 dark:text-violet-300 py-2 px-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-violet-700 transition-colors duration-300 text-left hover:scale-[1.02] transition-transform duration-300 ease-in-out"
                      >
                        I have a special request
                      </button>
                    </div>
                  </div>

                  {/* Luxury footer accent */}
                  <div className="bg-gradient-to-r from-indigo-50/50 via-violet-50/50 to-indigo-50/50 dark:from-indigo-900/10 dark:via-violet-800/10 dark:to-indigo-900/10 p-3 text-center border-t border-indigo-100 dark:border-violet-800/30">
                    <p className="text-xs text-indigo-700 dark:text-violet-400">
                      Your luxury journey awaits
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add the shimmer animation to your global styles or here as a style tag */}
      <style jsx global>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>

      {/* Add animation styles */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ConciergeServicesPage;

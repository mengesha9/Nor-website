'use client';

import React, { useEffect, useState } from "react";
import BgGlassmorphism from "@/components/BgGlassmorphism";
import SectionSliderNewCategories from "@/components/SectionSliderNewCategories";
import SectionHowItWork from "@/components/SectionHowItWork";
import SectionVideos from "@/components/SectionVideos";
import Footer from "@/components/Footer";
import FloatingActionButton from "./FloatingButton";
import SectionHero from "./(additional-components)/SectionHero";
import WhyChooseNor from "@/components/WhyBookWithUs";
import Iall from "@/images/all.jpg";
import Iniseko from "@/images/niesoko.jpg";
import Navbar from "@/components/Navbar";
import IntentBasedCTASection from "@/components/IntentBasedCTASection";
import ReviewsSection from "@/components/ReviewsSection";
import ProjectConsultationButton from "@/components/PlanTripButton";

import Heading from "@/shared/Heading";
import Image from "next/image";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingElements from "@/components/FloatingElements";
import SmoothScrollToTop from "@/components/SmoothScrollToTop";
import CustomCursor from "@/components/CustomCursor";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";
import { toast } from "react-toastify";
import axios from "axios";

const PROJECTS: any[] = [
  {
    id: "1",
    href: "https://thevillalist.com",
    name: "The Villalist",
    subtext: "Luxury villa rental platform across Asia—handpicked and verified villas from Phuket to Niseko",
    taxonomy: "project",
    count: 50,
    thumbnail: "https://villaz.b-cdn.net/Bkklucy/room_types/Indonesia/Bali/0083/1.%205-Bed%205.5-Bath%20Pool%20Villa/Main_3.webm",
    isVideo: true,
  },
  {
    id: "2", 
    href: "#",
    name: "Afro Chat",
    subtext: "Community-first AI tools tackling Africa's AI gap, born under A2SV's incubation program",
    taxonomy: "project",
    count: 25,
    thumbnail: "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Indonesia/Bali/0086/Main.mp4",
    isVideo: true,
  },
  {
    id: "3",
    href: "#",
    name: "Bazar",
    subtext: "Simplifying car and home deals in Addis Ababa—making trusted transactions easier to find",
    taxonomy: "project", 
    count: 30,
    thumbnail: "https://villaz.b-cdn.net/Bkklucy/Bkklucy/Indonesia/Bali/0091/contents/tg_image_1397994312.png",
    isVideo: false,
  },
  {
    id: "4",
    href: "#",
    name: "Pcaso",
    subtext: "Turn complex data into interactive visuals—upload CSV and explore your datascape in seconds",
    taxonomy: "project",
    count: 15,
    thumbnail: "https://villaz.b-cdn.net/Bkklucy-webp/Bkklucy/Indonesia/Bali/0091/feature-4.mp4",
    isVideo: true,
  },
];

const BLOG_POSTS = [
  {
    id: 1,
    title: "From Ideas to Reality: The NOR Way",
    excerpt: "How we transform bold visions into scalable digital solutions at lightning speed...",
    date: "2024-01-15",
    readTime: "4 min read",
    image: Iall
  },
  {
    id: 2,
    title: "Building The Villalist: A Case Study",
    excerpt: "Behind the scenes of creating Asia's premier luxury villa rental platform...",
    date: "2024-01-10",
    readTime: "6 min read",
    image: Iniseko
  },
  {
    id: 3,
    title: "Why We Say 'Nor/ኖር' Before Every Project",
    excerpt: "The philosophy behind our approach to giving life to ideas and keeping them real...",
    date: "2024-01-05",
    readTime: "3 min read",
    image: Iall
  }
];

export default function PageHome() {
  const { scrollY, scrollProgress } = useScrollAnimations();
  const [currentProjectPage, setCurrentProjectPage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  
  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Check for mobile screen size and reset pagination when screen size changes
  useEffect(() => {
    const checkScreenSize = () => {
      const wasMobile = isMobile;
      const nowMobile = window.innerWidth < 768;
      setIsMobile(nowMobile);
      
      // Reset to first page when switching between mobile and desktop
      if (wasMobile !== nowMobile) {
        setCurrentProjectPage(0);
      }
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, [isMobile]);
  
  const projectsPerPage = isMobile ? 1 : 3;
  const totalProjectPages = Math.ceil(PROJECTS.length / projectsPerPage);

  const getCurrentProjects = () => {
    const startIndex = currentProjectPage * projectsPerPage;
    return PROJECTS.slice(startIndex, startIndex + projectsPerPage);
  };

  // Contact form handlers
  const handleContactFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContactFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await axios.post('/api/contact', contactForm);
      
      if (response.data.success) {
        toast.success('Message sent successfully! We\'ll get back to you soon.');
        setContactForm({ name: '', email: '', message: '' });
      } else {
        toast.error(response.data.message || 'Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <FloatingElements />
      <SmoothScrollToTop />
      <Navbar />
      <main className="nc-PageHome relative overflow-hidden">
        {/* GLASSMOPHIN */}
        <BgGlassmorphism />

        {/* Hero Section */}
        <SectionHero />

        <div className="container relative mb-8 lg:mb-12">
          <ProjectConsultationButton />
        </div>

        {/* Our Work in Action Section - Right after Hero */}
        <section id="services" className="pt-8 pb-24 bg-white section-smooth w-full">
          <div className="container mx-auto px-4">
            <div className="pb-8 sm:pb-12 w-full">
              <div className="scroll-fade-in">
                <Heading className="px-4 mb-4 sm:mb-6 text-center sm:text-left" desc="Bold ideas we kept real. Checkout some of the projects where we turned imagination into reality.">
                  Our Work in Action
                </Heading>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 px-4 md:px-0">
                {getCurrentProjects().map((project, index) => (
                  <div key={project.id} className={`group cursor-pointer scroll-scale-in stagger-${index + 1}`}>
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group-hover:scale-[1.02]">
                      <div className="relative overflow-hidden">
                        <div className="w-full h-48 sm:h-56 md:h-64 overflow-hidden">
                          {project.isVideo ? (
                            <video
                              src={project.thumbnail}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <img
                              src={project.thumbnail}
                              alt={project.name}
                              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                            />
                          )}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
                          <span className="bg-[#4338ca] text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium">
                            Project #{project.id}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block bg-white text-[#4338ca] px-3 py-2 sm:px-4 sm:py-2 rounded-full font-semibold hover:bg-[#4338ca] hover:text-white transition-all duration-300 text-xs sm:text-sm"
                          >
                            View Project →
                          </a>
                        </div>
                      </div>
                      <div className="p-4 sm:p-6">
                        <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 font-display text-gray-900">
                          {project.name}
                        </h3>
                        <p className="text-gray-600 mb-3 sm:mb-4 font-body text-sm sm:text-base leading-relaxed">
                          {project.subtext}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs sm:text-sm text-gray-500 font-medium">
                            {project.taxonomy}
                          </span>
                          <a 
                            href={
                              project.name === "The Villalist" ? "/projects/villalist" :
                              project.name === "Afro Chat" ? "/projects/afro-chat" :
                              project.name === "Bazar" ? "/projects/bazar" :
                              project.name === "Pcaso" ? "/projects/pcaso" :
                              `/projects/${project.name.toLowerCase().replace(/\s+/g, '-')}`
                            }
                            className="flex items-center text-[#4338ca] hover:text-[#3730a3] transition-colors"
                          >
                            <span className="text-xs sm:text-sm font-medium mr-1">Learn More</span>
                            <svg className="w-3 h-3 sm:w-4 sm:h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Pagination - Mobile Optimized */}
              {totalProjectPages > 1 && (
                <div className="flex justify-center items-center space-x-2 sm:space-x-4 mt-6 sm:mt-8 px-4">
                  <button
                    onClick={() => setCurrentProjectPage(Math.max(0, currentProjectPage - 1))}
                    disabled={currentProjectPage === 0}
                    className={`p-2 sm:p-3 rounded-full transition-all duration-300 ${
                      currentProjectPage === 0
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white text-[#4338ca] hover:bg-[#4338ca] hover:text-white shadow-md hover:shadow-lg'
                    }`}
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  
                  <div className="flex space-x-1 sm:space-x-2">
                    {Array.from({ length: totalProjectPages }, (_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentProjectPage(index)}
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 ${
                          currentProjectPage === index
                            ? 'bg-[#4338ca] text-white shadow-lg'
                            : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-[#4338ca] shadow-md'
                        }`}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>
                  
                  <button
                    onClick={() => setCurrentProjectPage(Math.min(totalProjectPages - 1, currentProjectPage + 1))}
                    disabled={currentProjectPage === totalProjectPages - 1}
                    className={`p-2 sm:p-3 rounded-full transition-all duration-300 ${
                      currentProjectPage === totalProjectPages - 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white text-[#4338ca] hover:bg-[#4338ca] hover:text-white shadow-md hover:shadow-lg'
                    }`}
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="container relative">
          <div className="scroll-fade-in section-spacing">
            <IntentBasedCTASection />
          </div>

          <div className="scroll-fade-in section-spacing">
            <SectionHowItWork className="mt-24 mb-24 section-gradient section-curve-top section-smooth" />
          </div>

          <div className="scroll-fade-in section-spacing">
            <WhyChooseNor />
          </div>
        </div>
          
        <div className="mt-24" />

        <div className="scroll-fade-in section-spacing w-full">
          <ReviewsSection />
        </div>
          <div className="mt-24" />

        {/* About Section - Full Width */}
        <section id="about" className="py-24 section-gradient section-curve-top section-smooth w-full">
            <div className="max-w-6xl mx-auto px-4">
              <div className="scroll-fade-in">
                <Heading className="text-center mb-16" desc="Learn more about our team and mission">
                  About Us
                </Heading>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="scroll-slide-left">
                  <h3 className="text-3xl font-bold mb-6 font-display">Welcome to NOR</h3>
                  <p className="text-lg text-gray-600 mb-6 font-body">
                    At NOR, we say "Nor/ኖር" before giving life to your ideas, welcoming bold visions, 
                    turning them real, and keeping them real. We began as a small Upwork agency, 
                    now we're building powerful platforms across industries.
                  </p>
                  <p className="text-lg text-gray-600 mb-8 font-body">
                    From client services to independent ventures, we're scaling fast and pushing boundaries. 
                    Ideas in. Magic out. Built insanely fast. Experiences that matter.
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#4338ca] mb-2 font-display">4+</div>
                      <div className="text-gray-600 font-body">Major Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#4338ca] mb-2 font-display">20+</div>
                      <div className="text-gray-600 font-body">Happy Clients</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#4338ca] mb-2 font-display">3+</div>
                      <div className="text-gray-600 font-body">Years Building</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#4338ca] mb-2 font-display">Fast</div>
                      <div className="text-gray-600 font-body">Lightning Speed</div>
                    </div>
                  </div>
                </div>
                <div className="scroll-slide-right">
                  <Image
                    src={Iall}
                    alt="Our Team"
                    className="rounded-2xl shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </section>



        {/* Blog Section - Full Width */}
        <section id="blog" className="py-24 section-gradient section-curve-top section-smooth w-full">
            <div className="max-w-6xl mx-auto px-4">
              <div className="scroll-fade-in">
                <Heading className="text-center mb-16" desc="Insights, tutorials, and industry updates">
                  Latest from Our Blog
                </Heading>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {BLOG_POSTS.map((post, index) => (
                  <article key={post.id} className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 scroll-scale-in stagger-${index + 1}`}>
                    <div className="relative h-48">
                      <Image
                        src={post.image}
                        alt={post.title}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center text-sm text-gray-500 mb-3 font-mono">
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                        <span className="mx-2">•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="text-xl font-bold mb-3 font-display">{post.title}</h3>
                      <p className="text-gray-600 mb-4 font-body">{post.excerpt}</p>
                      <button className="text-[#4338ca] font-semibold hover:text-[#3730a3] transition-colors button-gradient px-6 py-2 rounded-full">
                        Read More →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

        {/* Contact Section - Full Width */}
        <section id="contact" className="py-24 bg-gray-50 section-curve-top section-curve-bottom section-smooth w-full">
            <div className="max-w-4xl mx-auto px-4">
              <div className="scroll-fade-in">
                <Heading className="text-center mb-16" desc="Ready to start your project? Let's talk">
                  Get In Touch
                </Heading>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="scroll-slide-left">
                  <h3 className="text-2xl font-bold mb-6 font-display">Bring your vision to life</h3>
                  <p className="text-lg text-gray-600 mb-8 font-body">
                    Ready to turn your bold idea into reality? We're here to welcome your vision, 
                    build it fast, and keep it real. Let's start the conversation.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-[#4338ca] rounded-full flex items-center justify-center mr-4">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold font-body">Email</div>
                        <div className="text-gray-600 font-mono">contact@nortech.dev</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-[#4338ca] rounded-full flex items-center justify-center mr-4">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold font-body">Phone</div>
                        <div className="text-gray-600 font-mono">Available on Request</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="scroll-slide-right">
                  <div className="bg-white p-8 rounded-2xl shadow-lg">
                    <form onSubmit={handleContactFormSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 font-body">
                          Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={contactForm.name}
                          onChange={handleContactFormChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4338ca]/50 focus:border-[#4338ca] font-body"
                          placeholder="Your name"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 font-body">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={contactForm.email}
                          onChange={handleContactFormChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4338ca]/50 focus:border-[#4338ca] font-body"
                          placeholder="your.email@company.com"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 font-body">
                          Message
                        </label>
                        <textarea
                          name="message"
                          value={contactForm.message}
                          onChange={handleContactFormChange}
                          rows={4}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4338ca]/50 focus:border-[#4338ca] font-body"
                          placeholder="Tell us about your project..."
                          required
                        ></textarea>
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#4338ca] text-white py-3 px-6 rounded-full font-semibold hover:bg-[#3730a3] transition-colors button-gradient disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </section>
      </main>
      <Footer />
    </>
  );
}

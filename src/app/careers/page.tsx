"use client";

import { useState, useEffect, useRef } from "react";
import Footer from "@/components/Footer";
import ScriptLoader from "@/components/ScriptLoader";

// Job data structure
interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string; // Full-time, Part-time, Contract, Internship
  level: string; // Junior, Mid, Senior, Lead
  description: string;
  requirements: string[];
  responsibilities: string[];
  salary?: string;
  posted: string;
  remote: boolean;
}

// Sample job data
const JOBS: Job[] = [
  {
    id: 1,
    title: "Senior Full-Stack Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    level: "Senior",
    description: "Join our core development team to build cutting-edge web applications using Next.js, TypeScript, and modern cloud technologies.",
    requirements: [
      "5+ years of full-stack development experience",
      "Expert knowledge of React, Next.js, TypeScript",
      "Experience with Node.js, PostgreSQL, Prisma",
      "Strong understanding of cloud platforms (AWS/Vercel)",
      "Experience with modern CI/CD practices"
    ],
    responsibilities: [
      "Architect and develop scalable web applications",
      "Lead technical discussions and code reviews",
      "Mentor junior developers",
      "Collaborate with design and product teams"
    ],
    salary: "$120k - $180k",
    posted: "2024-01-15",
    remote: true
  },
  {
    id: 2,
    title: "AI/ML Engineer",
    department: "AI",
    location: "Addis Ababa, Ethiopia",
    type: "Full-time",
    level: "Mid",
    description: "Build innovative AI solutions and integrate machine learning models into our client projects and internal tools.",
    requirements: [
      "3+ years of ML/AI development experience",
      "Strong Python programming skills",
      "Experience with TensorFlow, PyTorch, or similar",
      "Knowledge of NLP, computer vision, or recommendation systems",
      "Understanding of MLOps and model deployment"
    ],
    responsibilities: [
      "Develop and deploy ML models",
      "Research and implement new AI technologies",
      "Collaborate with engineering teams on AI integrations",
      "Optimize model performance and scalability"
    ],
    salary: "$130k - $200k",
    posted: "2024-01-12",
    remote: false
  },
  {
    id: 3,
    title: "UI/UX Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    level: "Mid",
    description: "Create beautiful, intuitive user experiences for web and mobile applications that delight our clients and their users.",
    requirements: [
      "3+ years of UI/UX design experience",
      "Proficiency in Figma, Adobe Creative Suite",
      "Strong portfolio showcasing web and mobile designs",
      "Understanding of design systems and accessibility",
      "Experience with user research and testing"
    ],
    responsibilities: [
      "Design user interfaces for web and mobile apps",
      "Create and maintain design systems",
      "Conduct user research and usability testing",
      "Collaborate closely with development teams"
    ],
    salary: "$90k - $140k",
    posted: "2024-01-10",
    remote: true
  },
  {
    id: 4,
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Addis Ababa, Ethiopia",
    type: "Full-time",
    level: "Senior",
    description: "Build and maintain our cloud infrastructure, CI/CD pipelines, and ensure our applications run smoothly at scale.",
    requirements: [
      "4+ years of DevOps/Infrastructure experience",
      "Expert knowledge of AWS, Docker, Kubernetes",
      "Experience with Infrastructure as Code (Terraform)",
      "Strong scripting skills (Bash, Python)",
      "Knowledge of monitoring and observability tools"
    ],
    responsibilities: [
      "Design and maintain cloud infrastructure",
      "Build and optimize CI/CD pipelines",
      "Implement monitoring and alerting systems",
      "Ensure security and compliance standards"
    ],
    salary: "$140k - $190k",
    posted: "2024-01-08",
    remote: false
  },
  {
    id: 5,
    title: "Frontend Developer Intern",
    department: "Engineering",
    location: "Remote",
    type: "Internship",
    level: "Junior",
    description: "Join our team as an intern and gain hands-on experience building modern web applications with React and Next.js.",
    requirements: [
      "Currently pursuing Computer Science or related degree",
      "Basic knowledge of HTML, CSS, JavaScript",
      "Familiarity with React or similar frameworks",
      "Strong desire to learn and grow",
      "Available for 3-6 month internship"
    ],
    responsibilities: [
      "Develop components for client projects",
      "Learn modern web development practices",
      "Participate in code reviews and team meetings",
      "Contribute to open-source projects"
    ],
    salary: "$25 - $35/hour",
    posted: "2024-01-05",
    remote: true
  },
  {
    id: 6,
    title: "Product Manager",
    department: "Product",
    location: "Remote",
    type: "Full-time",
    level: "Mid",
    description: "Drive product strategy and execution for our suite of digital products, working closely with clients and internal teams.",
    requirements: [
      "3+ years of product management experience",
      "Experience with SaaS or digital products",
      "Strong analytical and communication skills",
      "Understanding of user research and data analysis",
      "Experience with Agile development processes"
    ],
    responsibilities: [
      "Define product roadmaps and strategies",
      "Gather and analyze user feedback",
      "Coordinate with engineering and design teams",
      "Monitor product metrics and KPIs"
    ],
    salary: "$110k - $160k",
    posted: "2024-01-03",
    remote: false
  }
];

// Filter categories
const DEPARTMENTS = ["Engineering", "Design", "AI", "Product"];
const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"];
const LEVELS = ["Junior", "Mid", "Senior", "Lead"];
const LOCATIONS = ["Remote", "Addis Ababa, Ethiopia"];

export default function CareersPage() {
  const [jobs, setJobs] = useState<Job[]>(JOBS);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>(JOBS);
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  
  // Pagination settings
  const jobsPerPage = 5;
  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / jobsPerPage));
  
  // Get current jobs for the active page
  const getCurrentJobs = () => {
    if (filteredJobs.length === 0) return [];
    const startIndex = currentPage * jobsPerPage;
    const endIndex = startIndex + jobsPerPage;
    return filteredJobs.slice(startIndex, endIndex);
  };

  // Filter jobs based on selected filters
  useEffect(() => {
    let filtered = jobs;

    if (selectedDepartments.length > 0) {
      filtered = filtered.filter(job => selectedDepartments.includes(job.department));
    }
    if (selectedTypes.length > 0) {
      filtered = filtered.filter(job => selectedTypes.includes(job.type));
    }
    if (selectedLevels.length > 0) {
      filtered = filtered.filter(job => selectedLevels.includes(job.level));
    }
    if (selectedLocations.length > 0) {
      filtered = filtered.filter(job => selectedLocations.includes(job.location));
    }

    setFilteredJobs(filtered);
    
    // Reset to first page when filters change, ensure page is valid
    const newTotalPages = Math.max(1, Math.ceil(filtered.length / jobsPerPage));
    setCurrentPage(0);
  }, [jobs, selectedDepartments, selectedTypes, selectedLevels, selectedLocations]);

  // Helper functions for multi-select
  const toggleSelection = (value: string, selected: string[], setter: (values: string[]) => void) => {
    if (selected.includes(value)) {
      setter(selected.filter(item => item !== value));
    } else {
      setter([...selected, value]);
    }
  };

  const clearAllFilters = () => {
    try {
      setSelectedDepartments([]);
      setSelectedTypes([]);
      setSelectedLevels([]);
      setSelectedLocations([]);
    } catch (error) {
      console.error('Error clearing filters:', error);
    }
  };

  const handleViewDetails = (job: Job) => {
    setSelectedJob(job);
    setIsDetailsModalOpen(true);
  };

  const handleApplyNow = (job: Job) => {
    setSelectedJob(job);
    setIsApplyModalOpen(true);
  };

  const closeModals = () => {
    setIsDetailsModalOpen(false);
    setIsApplyModalOpen(false);
    setSelectedJob(null);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Multi-select dropdown component
  const MultiSelectDropdown = ({ 
    label, 
    options, 
    selected, 
    onToggle 
  }: {
    label: string;
    options: string[];
    selected: string[];
    onToggle: (value: string) => void;
  }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
          setIsOpen(false);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, []);

    return (
      <div className="relative z-50" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full bg-white/80 dark:bg-neutral-800/80 backdrop-filter backdrop-blur-sm border border-white/30 dark:border-neutral-600/30 rounded-xl px-4 py-3 text-left text-neutral-700 dark:text-neutral-300 hover:bg-white/90 dark:hover:bg-neutral-700/90 transition-all duration-300 flex items-center justify-between shadow-lg hover:shadow-xl"
        >
          <span className="font-medium">
            {label}
            {selected.length > 0 && (
              <span className="ml-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                {selected.length}
              </span>
            )}
          </span>
          <svg 
            className={`w-5 h-5 transition-transform duration-300 text-primary-500 ${isOpen ? 'rotate-180' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 dark:bg-neutral-800/95 backdrop-filter backdrop-blur-lg border border-white/30 dark:border-neutral-600/30 rounded-xl shadow-2xl z-[100] max-h-48 overflow-y-auto">
            {options.map((option) => (
              <label
                key={option}
                className="flex items-center px-4 py-3 hover:bg-primary-50/50 dark:hover:bg-primary-900/20 cursor-pointer transition-all duration-200 group"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(option)}
                  onChange={() => onToggle(option)}
                  className="mr-3 rounded border-neutral-300 text-primary-500 focus:ring-primary-500 focus:ring-2"
                />
                <span className="text-neutral-700 dark:text-neutral-300 group-hover:text-primary-700 dark:group-hover:text-primary-300 transition-colors duration-200">
                  {option}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen section-gradient">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-primary-200/30 to-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-tr from-amber-200/20 to-primary-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-blue-200/10 to-purple-200/10 rounded-full blur-2xl"></div>
      </div>

      {/* Simple Header */}
      <div className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => window.location.href = '/'}
              className="flex items-center text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300 group"
            >
              <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="font-medium">Back to Home</span>
            </button>
            
            <h1 className="text-xl font-serif font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              Careers at NOR
            </h1>
            
            {/* Language Selector */}
            <div className="flex items-center">
              <div
                id="google_translate_element"
                className="relative transform transition-all duration-200 hover:scale-105"
              ></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Jobs Section */}
      <div className="pt-20 pb-16 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">


          {/* Filters */}
          <div className="mb-12 relative z-50">
            <div className="glass-card p-6 md:p-8 mb-8">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <MultiSelectDropdown
                    label="Department"
                    options={DEPARTMENTS}
                    selected={selectedDepartments}
                    onToggle={(value) => toggleSelection(value, selectedDepartments, setSelectedDepartments)}
                  />
                </div>
                <div className="flex-1">
                  <MultiSelectDropdown
                    label="Job Type"
                    options={JOB_TYPES}
                    selected={selectedTypes}
                    onToggle={(value) => toggleSelection(value, selectedTypes, setSelectedTypes)}
                  />
                </div>
                <div className="flex-1">
                  <MultiSelectDropdown
                    label="Experience Level"
                    options={LEVELS}
                    selected={selectedLevels}
                    onToggle={(value) => toggleSelection(value, selectedLevels, setSelectedLevels)}
                  />
                </div>
                <div className="flex-1">
                  <MultiSelectDropdown
                    label="Location"
                    options={LOCATIONS}
                    selected={selectedLocations}
                    onToggle={(value) => toggleSelection(value, selectedLocations, setSelectedLocations)}
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={clearAllFilters}
                    className="px-6 py-3 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-300 text-sm font-medium whitespace-nowrap rounded-lg hover:bg-white/50 dark:hover:bg-neutral-700/50"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Job Listings */}
          <div className="space-y-6">
            {filteredJobs.length === 0 ? (
              <div className="glass-card p-16 text-center">
                <div className="text-8xl mb-6 opacity-70">🔍</div>
                <h3 className="text-2xl font-serif font-bold bg-gradient-to-r from-neutral-600 to-neutral-800 dark:from-neutral-300 dark:to-neutral-100 bg-clip-text text-transparent mb-4">
                  No Opportunities Found
                </h3>
                <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
                  Try adjusting your filters to discover more exciting career opportunities with us.
                </p>
              </div>
            ) : (
              getCurrentJobs().map((job, index) => (
                <div
                  key={job.id}
                  className="glass-card overflow-hidden group relative"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Gradient overlay for department colors */}
                  <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${
                    job.department === 'Engineering' ? 'from-blue-400/20 to-blue-600/20' :
                    job.department === 'Design' ? 'from-purple-400/20 to-pink-600/20' :
                    job.department === 'AI' ? 'from-green-400/20 to-emerald-600/20' :
                    'from-orange-400/20 to-red-600/20'
                  }`}></div>
                  
                  <div className="p-6 md:p-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                          <span className={`px-4 py-2 rounded-full text-xs font-semibold shadow-md backdrop-blur-sm ${
                            job.department === 'Engineering' ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' :
                            job.department === 'Design' ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white' :
                            job.department === 'AI' ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' :
                            'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                          }`}>
                            {job.department}
                          </span>
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/50 dark:bg-neutral-700/50 text-neutral-700 dark:text-neutral-300 backdrop-blur-sm">
                            {job.type}
                          </span>
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/50 dark:bg-neutral-700/50 text-neutral-700 dark:text-neutral-300 backdrop-blur-sm">
                            {job.level}
                          </span>
                          {job.remote && (
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow-md">
                              Remote
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl md:text-2xl font-serif font-bold bg-gradient-to-r from-neutral-800 to-neutral-900 dark:from-neutral-100 dark:to-neutral-200 bg-clip-text text-transparent mb-3">
                          {job.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                          <div className="flex items-center bg-white/30 dark:bg-neutral-700/30 px-3 py-1 rounded-lg backdrop-blur-sm">
                            <svg className="w-4 h-4 mr-2 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {job.location}
                          </div>
                          {job.salary && (
                            <div className="flex items-center bg-white/30 dark:bg-neutral-700/30 px-3 py-1 rounded-lg backdrop-blur-sm">
                              <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                              </svg>
                              {job.salary}
                            </div>
                          )}
                          <div className="flex items-center bg-white/30 dark:bg-neutral-700/30 px-3 py-1 rounded-lg backdrop-blur-sm">
                            <svg className="w-4 h-4 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a1 1 0 011 1v10a1 1 0 01-1 1H5a1 1 0 01-1-1V8a1 1 0 011-1h3z" />
                            </svg>
                            Posted {formatDate(job.posted)}
                          </div>
                        </div>
                        <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-4">
                          {job.description}
                        </p>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row md:flex-col gap-3 mt-4 md:mt-0 md:ml-8">
                        <button 
                          onClick={() => handleApplyNow(job)}
                          className="button-gradient px-8 py-3 font-semibold whitespace-nowrap transform hover:scale-105 transition-all duration-300"
                        >
                          Apply Now
                        </button>
                        <button 
                          onClick={() => handleViewDetails(job)}
                          className="bg-white/50 dark:bg-neutral-700/50 backdrop-blur-sm border border-white/30 dark:border-neutral-600/30 text-neutral-700 dark:text-neutral-300 hover:bg-white/70 dark:hover:bg-neutral-700/70 hover:text-primary-600 dark:hover:text-primary-400 px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2 sm:space-x-4 mt-16 px-4">
              <button
                onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
                className={`p-3 sm:p-4 rounded-full transition-all duration-300 backdrop-blur-sm ${
                  currentPage === 0
                    ? 'bg-white/30 text-neutral-400 cursor-not-allowed'
                    : 'bg-white/70 dark:bg-neutral-700/70 text-primary-600 hover:bg-gradient-to-r hover:from-primary-500 hover:to-primary-600 hover:text-white shadow-lg hover:shadow-xl hover:scale-110'
                }`}
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <div className="flex space-x-2 sm:space-x-3">
                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index)}
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full font-bold text-sm sm:text-base transition-all duration-300 backdrop-blur-sm transform hover:scale-110 ${
                      currentPage === index
                        ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-xl'
                        : 'bg-white/70 dark:bg-neutral-700/70 text-neutral-700 dark:text-neutral-300 hover:bg-white/90 dark:hover:bg-neutral-600/90 hover:text-primary-600 shadow-lg hover:shadow-xl'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                disabled={currentPage === totalPages - 1}
                className={`p-3 sm:p-4 rounded-full transition-all duration-300 backdrop-blur-sm ${
                  currentPage === totalPages - 1
                    ? 'bg-white/30 text-neutral-400 cursor-not-allowed'
                    : 'bg-white/70 dark:bg-neutral-700/70 text-primary-600 hover:bg-gradient-to-r hover:from-primary-500 hover:to-primary-600 hover:text-white shadow-lg hover:shadow-xl hover:scale-110'
                }`}
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}

          {/* Results Summary */}
          {filteredJobs.length > 0 && (
            <div className="mt-8 text-center">
              <p className="text-neutral-600 dark:text-neutral-400">
                Showing {Math.min((currentPage * jobsPerPage) + getCurrentJobs().length, filteredJobs.length)} of {filteredJobs.length} positions
                {jobs.length !== filteredJobs.length && ` (${jobs.length} total)`}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-24 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-50/50 to-purple-50/50 dark:from-primary-900/20 dark:to-purple-900/20"></div>
        <div className="absolute top-10 left-20 w-72 h-72 bg-gradient-to-br from-primary-300/20 to-purple-300/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-64 h-64 bg-gradient-to-tl from-amber-300/20 to-primary-300/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="glass-card p-12 md:p-16 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif font-bold bg-gradient-to-r from-primary-600 via-primary-700 to-purple-600 bg-clip-text text-transparent mb-8">
              Don't See the Perfect Role?
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto mb-12 leading-relaxed">
              We're always seeking exceptional talent who share our vision. Send us your resume and tell us how you'd like to contribute to NOR's mission of digital innovation.
            </p>
            <button className="button-gradient px-12 py-4 font-bold text-lg transform hover:scale-105 transition-all duration-300 shadow-2xl">
              Send Us Your Resume
            </button>
          </div>
        </div>
      </div>

      {/* Job Details Modal */}
      {isDetailsModalOpen && selectedJob && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 md:p-8">
              {/* Modal Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className={`px-4 py-2 rounded-full text-xs font-semibold shadow-md backdrop-blur-sm ${
                      selectedJob.department === 'Engineering' ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white' :
                      selectedJob.department === 'Design' ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white' :
                      selectedJob.department === 'AI' ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' :
                      'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                    }`}>
                      {selectedJob.department}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/50 dark:bg-neutral-700/50 text-neutral-700 dark:text-neutral-300 backdrop-blur-sm">
                      {selectedJob.type}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/50 dark:bg-neutral-700/50 text-neutral-700 dark:text-neutral-300 backdrop-blur-sm">
                      {selectedJob.level}
                    </span>
                    {selectedJob.remote && (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow-md">
                        Remote
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold bg-gradient-to-r from-neutral-800 to-neutral-900 dark:from-neutral-100 dark:to-neutral-200 bg-clip-text text-transparent mb-4">
                    {selectedJob.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400 mb-6">
                    <div className="flex items-center bg-white/30 dark:bg-neutral-700/30 px-3 py-1 rounded-lg backdrop-blur-sm">
                      <svg className="w-4 h-4 mr-2 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {selectedJob.location}
                    </div>
                    {selectedJob.salary && (
                      <div className="flex items-center bg-white/30 dark:bg-neutral-700/30 px-3 py-1 rounded-lg backdrop-blur-sm">
                        <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                        </svg>
                        {selectedJob.salary}
                      </div>
                    )}
                    <div className="flex items-center bg-white/30 dark:bg-neutral-700/30 px-3 py-1 rounded-lg backdrop-blur-sm">
                      <svg className="w-4 h-4 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a1 1 0 011 1v10a1 1 0 01-1 1H5a1 1 0 01-1-1V8a1 1 0 011-1h3z" />
                      </svg>
                      Posted {formatDate(selectedJob.posted)}
                    </div>
                  </div>
                </div>
                <button
                  onClick={closeModals}
                  className="ml-4 p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors duration-200"
                >
                  <svg className="w-6 h-6 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Job Description */}
              <div className="mb-8">
                <h3 className="text-lg font-serif font-bold text-neutral-900 dark:text-white mb-4">About This Role</h3>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {selectedJob.description}
                </p>
              </div>

              {/* Requirements */}
              <div className="mb-8">
                <h3 className="text-lg font-serif font-bold text-neutral-900 dark:text-white mb-4">Requirements</h3>
                <ul className="space-y-2">
                  {selectedJob.requirements.map((req, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-neutral-700 dark:text-neutral-300">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Responsibilities */}
              <div className="mb-8">
                <h3 className="text-lg font-serif font-bold text-neutral-900 dark:text-white mb-4">Responsibilities</h3>
                <ul className="space-y-2">
                  {selectedJob.responsibilities.map((resp, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-neutral-700 dark:text-neutral-300">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-neutral-200 dark:border-neutral-700">
                <button 
                  onClick={() => {
                    closeModals();
                    handleApplyNow(selectedJob);
                  }}
                  className="button-gradient px-8 py-3 font-semibold flex-1 transform hover:scale-105 transition-all duration-300"
                >
                  Apply for This Position
                </button>
                <button
                  onClick={closeModals}
                  className="bg-white/50 dark:bg-neutral-700/50 backdrop-blur-sm border border-white/30 dark:border-neutral-600/30 text-neutral-700 dark:text-neutral-300 hover:bg-white/70 dark:hover:bg-neutral-700/70 px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Application Modal */}
      {isApplyModalOpen && selectedJob && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 md:p-8">
              {/* Modal Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-serif font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent mb-2">
                    Apply for {selectedJob.title}
                  </h2>
                  <p className="text-neutral-600 dark:text-neutral-400">
                    {selectedJob.department} • {selectedJob.location}
                  </p>
                </div>
                <button
                  onClick={closeModals}
                  className="ml-4 p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors duration-200"
                >
                  <svg className="w-6 h-6 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Application Form */}
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-white/80 dark:bg-neutral-800/80 backdrop-filter backdrop-blur-sm border border-white/30 dark:border-neutral-600/30 rounded-xl px-4 py-3 text-neutral-700 dark:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300"
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-white/80 dark:bg-neutral-800/80 backdrop-filter backdrop-blur-sm border border-white/30 dark:border-neutral-600/30 rounded-xl px-4 py-3 text-neutral-700 dark:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full bg-white/80 dark:bg-neutral-800/80 backdrop-filter backdrop-blur-sm border border-white/30 dark:border-neutral-600/30 rounded-xl px-4 py-3 text-neutral-700 dark:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full bg-white/80 dark:bg-neutral-800/80 backdrop-filter backdrop-blur-sm border border-white/30 dark:border-neutral-600/30 rounded-xl px-4 py-3 text-neutral-700 dark:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                    Resume/CV *
                  </label>
                  <div className="w-full bg-white/80 dark:bg-neutral-800/80 backdrop-filter backdrop-blur-sm border border-white/30 dark:border-neutral-600/30 rounded-xl p-4 transition-all duration-300 hover:bg-white/90 dark:hover:bg-neutral-700/90">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      required
                      className="w-full text-neutral-700 dark:text-neutral-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-500 file:text-white hover:file:bg-primary-600 file:transition-colors file:duration-200"
                    />
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">
                      Accepted formats: PDF, DOC, DOCX (Max 10MB)
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                    Cover Letter
                  </label>
                  <textarea
                    rows={4}
                    className="w-full bg-white/80 dark:bg-neutral-800/80 backdrop-filter backdrop-blur-sm border border-white/30 dark:border-neutral-600/30 rounded-xl px-4 py-3 text-neutral-700 dark:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300 resize-none"
                    placeholder="Tell us why you're perfect for this role..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                    LinkedIn Profile (Optional)
                  </label>
                  <input
                    type="url"
                    className="w-full bg-white/80 dark:bg-neutral-800/80 backdrop-filter backdrop-blur-sm border border-white/30 dark:border-neutral-600/30 rounded-xl px-4 py-3 text-neutral-700 dark:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300"
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-neutral-200 dark:border-neutral-700">
                  <button 
                    type="submit"
                    className="button-gradient px-8 py-3 font-semibold flex-1 transform hover:scale-105 transition-all duration-300"
                  >
                    Submit Application
                  </button>
                  <button
                    type="button"
                    onClick={closeModals}
                    className="bg-white/50 dark:bg-neutral-700/50 backdrop-blur-sm border border-white/30 dark:border-neutral-600/30 text-neutral-700 dark:text-neutral-300 hover:bg-white/70 dark:hover:bg-neutral-700/70 px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <ScriptLoader />
      <Footer />
    </div>
  );
} 
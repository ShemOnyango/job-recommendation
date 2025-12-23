import React, { useState, useMemo } from "react";
import {
  Search,
  TrendingUp,
  Users,
  AlertTriangle,
  BookOpen,
  ExternalLink,
  Award,
  ArrowRight,
  Menu,
  X,
  ChevronRight,
  Shield,
  BarChart3,
  Target,
  Zap,
  Clock,
  CheckCircle,
  Star,
  Sparkles,
  Briefcase,
} from "lucide-react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import RiskDashboard from "./components/RiskDashboard";
import CourseRecommendations from "./components/CourseRecommendations";
import { kenyanJobs } from "./data/kenyanJobs";
import { courses } from "./data/courses";
import { getRecommendedCourses } from "./utils/courseMatching";

// Generate random numbers for risk percentages once at module load
// (avoids calling Math.random during component render which ESLint flags)
const INITIAL_RISK_PERCENTAGES = Array.from(
  { length: 4 },
  () => Math.floor(Math.random() * 80) + 10
);

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const filteredJobs = useMemo(() => {
    if (!searchTerm) return kenyanJobs.slice(0, 6);
    return kenyanJobs.filter((job) =>
      job.area.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  // Use module-level initial values so we do not call Math.random during render
  const riskPercentages = INITIAL_RISK_PERCENTAGES;

  const handleJobSelect = (job) => {
    setIsLoading(true);
    setSelectedJob(job);
    setTimeout(() => {
      setShowResults(true);
      setIsLoading(false);
      document.getElementById("results-section")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 800);
  };

  const handleReset = () => {
    setShowResults(false);
    setSearchTerm("");
    setSelectedJob(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const recommendedCourses = selectedJob
    ? getRecommendedCourses(selectedJob, courses)
    : [];

  const popularCategories = [
    { name: "Finance & Accounting", icon: <BarChart3 />, count: "45 jobs" },
    { name: "IT & Technology", icon: <Zap />, count: "67 jobs" },
    { name: "Healthcare", icon: <Shield />, count: "38 jobs" },
    { name: "Education", icon: <BookOpen />, count: "42 jobs" },
    { name: "Manufacturing", icon: <TrendingUp />, count: "29 jobs" },
    { name: "Retail & Sales", icon: <Users />, count: "51 jobs" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      <Header
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <main className="grow">
        {!showResults && (
          <section className="relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5"></div>
            <div className="absolute top-20 left-10 w-80 h-80 bg-blue-300 rounded-full blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute -bottom-20 right-20 w-96 h-96 bg-purple-300 rounded-full blur-3xl opacity-15 animate-blob animation-delay-2000"></div>
            <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-pink-300 rounded-full blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
            <div
              className="absolute top-24 right-12 text-6xl opacity-10 animate-bounce"
              style={{ animationDelay: "0.2s" }}
            >
              ⚡
            </div>
            <div
              className="absolute bottom-32 left-16 text-5xl opacity-10 animate-bounce"
              style={{ animationDelay: "0.4s" }}
            >
              🚀
            </div>
            <div
              className="absolute top-40 left-1/4 text-7xl opacity-5 animate-bounce"
              style={{ animationDelay: "0.6s" }}
            >
              🤖
            </div>

            <div className="relative max-w-6xl mx-auto px-4 py-32 lg:py-48 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 mb-8 animate-slide-up">
                <Sparkles size={16} />
                <span className="text-sm font-semibold">
                  AI-Powered Career Analysis
                </span>
              </div>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-gray-900 mb-4 leading-tight tracking-tight">
                Will a Robot Take
                <span className="block text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 mt-3 pb-2">
                  Your Job?
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed font-light text-center">
                Discover automation risks for Kenyan careers and get
                <span className="font-semibold text-blue-600 block md:inline text-center">
                  {" "}
                  personalized upskilling recommendations
                </span>
                <span className="block text-center">
                  to future-proof your career.
                </span>
              </p>

              <div className="max-w-5xl mx-auto mb-20">
                <div className="bg-white/50 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-white/80 hover:shadow-3xl transition-shadow duration-300">
                  <SearchBar
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    filteredJobs={filteredJobs}
                    onJobSelect={handleJobSelect}
                    showResults={showResults}
                  />
                  {!searchTerm && (
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                      <span className="text-sm font-semibold text-gray-700">
                        Try:
                      </span>
                      {[
                        "Accountant",
                        "Software Developer",
                        "Nurse",
                        "Teacher",
                        "Marketing",
                      ].map((job) => (
                        <button
                          key={job}
                          onClick={() => setSearchTerm(job)}
                          className="text-sm px-5 py-2 bg-white border border-gray-300 rounded-full hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600 hover:-translate-y-0.5 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
                        >
                          {job}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
        <br />

        {!showResults && (
          <section className="max-w-7xl mx-auto px-4 pb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                How It Works in 3 Simple Steps
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Get instant insights about your career's future and actionable
                recommendations
              </p>
            </div>
            <br />
            <br />

            <div className="relative mb-16">
              {/* Connector line between steps (visible on md+) */}
              <div className="hidden md:block absolute inset-x-0 top-1/2 transform -translate-y-1/2">
                <div className="h-1 bg-linear-to-r from-blue-200 via-purple-200 to-teal-200 rounded-full opacity-60" />
                <div className="absolute left-1/6 -top-2 w-3 h-3 bg-white border-2 border-blue-400 rounded-full animate-pulse" />
                <div className="absolute left-1/2 -top-2 w-3 h-3 bg-white border-2 border-purple-400 rounded-full animate-pulse animation-delay-2000" />
                <div className="absolute right-1/6 -top-2 w-3 h-3 bg-white border-2 border-teal-400 rounded-full animate-pulse animation-delay-4000" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                {/* Step 1 */}
                <div
                  className="group relative bg-white rounded-2xl p-6 md:p-8 border border-gray-100 hover:shadow-xl transform transition-all duration-300"
                  style={{ borderLeft: "6px solid #4361ee" }}
                >
                  <div className="absolute -top-6 left-6 bg-white text-sm font-bold text-[#4361ee] rounded-full px-3 py-1 shadow">
                    01
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div
                      className="p-4 rounded-full mb-4"
                      style={{ background: "#e9f0ff" }}
                    >
                      <Search className="w-10 h-10 text-[#4361ee]" />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold text-[#1e293b] mb-2">
                      Search Your Career
                    </h3>
                    <p className="text-sm text-[#64748b] mb-4 text-center">
                      Find your profession from our comprehensive database
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div
                  className="group relative bg-white rounded-2xl p-6 md:p-8 border border-gray-100 hover:shadow-xl transform transition-all duration-300"
                  style={{ borderLeft: "6px solid #8b5cf6" }}
                >
                  <div className="absolute -top-6 left-6 bg-white text-sm font-bold text-[#8b5cf6] rounded-full px-3 py-1 shadow">
                    02
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div
                      className="p-3 rounded-full mb-4"
                      style={{ background: "#f0ebff" }}
                    >
                      <BarChart3 className="w-10 h-10 text-[#8b5cf6]" />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold text-[#1e293b] mb-2">
                      Get Risk Analysis
                    </h3>
                    <p className="text-sm text-[#64748b] mb-4 text-center">
                      Receive detailed automation risk assessment
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2 w-full">
                      {["Manufacturing", "Services", "Retail", "IT"].map(
                        (cat, index) => (
                          <div
                            key={cat}
                            className="p-2 bg-gray-50 rounded-lg text-xs flex items-center justify-between hover:bg-purple-50 transition-colors cursor-pointer"
                          >
                            <span>{cat}</span>
                            <span className="text-sm font-semibold text-[#8b5cf6]">
                              {riskPercentages[index]}%
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div
                  className="group relative bg-white rounded-2xl p-6 md:p-8 border border-gray-100 hover:shadow-xl transform transition-all duration-300"
                  style={{ borderLeft: "6px solid #06d6a0" }}
                >
                  <div className="absolute -top-6 left-6 bg-white text-sm font-bold text-[#06d6a0] rounded-full px-3 py-1 shadow">
                    03
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div
                      className="p-3 rounded-full mb-4"
                      style={{ background: "#e9fff5" }}
                    >
                      <Target className="w-10 h-10 text-[#06d6a0]" />
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold text-[#1e293b] mb-2">
                      Discover Courses
                    </h3>
                    <p className="text-sm text-[#64748b] mb-4 text-center">
                      Get personalized upskilling recommendations
                    </p>

                    <div className="flex flex-wrap gap-2 justify-center mb-3">
                      {["Analytics", "AI", "Cloud", "Leadership"].map((c) => (
                        <span
                          key={c}
                          className="text-xs px-3 py-1 rounded-full bg-teal-50 text-[#06d6a0]"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-[#06d6a0] to-[#10b981] text-white rounded-full font-semibold hover:shadow-lg transition-all"
                    >
                      View All Courses <ArrowRight />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <br />

            <div className="bg-linear-to-r from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Popular Career Categories
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto text-center">
                  Explore automation risks across different sectors
                </p>
              </div>
              <br />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {popularCategories.map(({ name, icon, count }) => (
                  <button
                    key={name}
                    onClick={() => setSearchTerm(name.split(" ")[0])}
                    className="group bg-white rounded-xl p-4 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="text-2xl mb-2 flex justify-center group-hover:scale-110 transition-transform">
                      {icon}
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-gray-900 text-sm">
                        {name}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{count}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        <br />

        {isLoading && (
          <div className="max-w-4xl mx-auto px-4 py-24 text-center">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mb-6"></div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Analyzing Automation Risks ...
            </h3>
            <p className="text-gray-600">
              Our AI is evaluating future-proof skills for your career
            </p>
          </div>
        )}

        {showResults && selectedJob && !isLoading && (
          <section id="results-section" className="animate-fade-in">
            <div className="bg-linear-to-r from-blue-600 to-purple-600 text-white">
              <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Briefcase className="w-6 h-6" />
                    <span className="text-blue-100">
                      Career Analysis Results
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold">
                    {selectedJob.area}
                  </h2>
                  <p className="text-blue-100 mt-2">
                    Automation risk assessment and skill recommendations
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 group"
                >
                  <Search size={20} />
                  Search Another Career
                </button>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-8 grid gap-8">
              <RiskDashboard job={selectedJob} />

              <div className="bg-linear-to-br from-blue-50 to-white rounded-2xl p-6 border border-blue-100">
                <div className="flex items-center gap-3 mb-6">
                  <Zap className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-gray-900">
                    Key Insights
                  </h3>
                </div>
                <div className="grid gap-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5" />
                    <div>
                      <div className="font-semibold text-gray-900">
                        Top Automation Risk
                      </div>
                      <div className="text-gray-600 text-sm">
                        {selectedJob.automationRisk > 70
                          ? "High probability of automation in next 5 years"
                          : selectedJob.automationRisk > 40
                          ? "Partial automation expected with human collaboration"
                          : "Low automation risk with focus on human skills"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-purple-500 mt-0.5" />
                    <div>
                      <div className="font-semibold text-gray-900">
                        Time to Future-Proof
                      </div>
                      <div className="text-gray-600 text-sm">
                        Recommended upskilling timeline: 6–12 months
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <div className="font-semibold text-gray-900">
                        Recommended Action
                      </div>
                      <div className="text-gray-600 text-sm">
                        Focus on developing complementary technical and soft
                        skills
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <CourseRecommendations
                courses={recommendedCourses}
                job={selectedJob}
                allCourses={courses}
              />

              <div className="bg-white rounded-2xl p-6 border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Your Field
                </h3>
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">
                      {selectedJob.area}
                    </div>
                    <p className="text-gray-600 text-sm mt-2">
                      We analysed this field and curated tailored actions you
                      can take next.
                    </p>
                    <br />

                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div
                        className="bg-white p-4 rounded-xl shadow-md border-l-4"
                        style={{ borderLeftColor: "#4361ee" }}
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-blue-50 text-[#4361ee]">
                            <ExternalLink className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-gray-900">
                              Find Recommendations
                            </div>
                            <div className="text-xs text-gray-600 mt-1">
                              Drop your resume to get tailored job
                              recommendations and matches.
                            </div>
                            <a
                              href="http://jobs.predictiveanalytics.co.ke/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 mt-3 text-sm font-medium text-[#4361ee]"
                            >
                              Drop Resume
                              <ArrowRight className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                      </div>

                      <div
                        className="bg-white p-4 rounded-xl shadow-md border-l-4"
                        style={{ borderLeftColor: "#06d6a0" }}
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-teal-50 text-[#06d6a0]">
                            <BookOpen className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-semibold text-gray-900">
                              Self-Paced Learning
                            </div>
                            <div className="text-xs text-gray-600 mt-1">
                              Consider self-paced learning to upskill on-demand
                              with curated roadmaps.
                            </div>
                            <a
                              href="https://roadmap.sh/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 mt-3 text-sm font-medium text-[#06d6a0]"
                            >
                              Explore Roadmaps
                              <ArrowRight className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="bg-linear-to-br from-purple-50 to-pink-50 rounded-3xl p-12 border border-purple-200 max-w-2xl w-full text-center shadow-lg">
                  <Award className="w-24 h-24 text-purple-600 mx-auto mb-8" />
                  <h3 className="text-4xl font-bold text-gray-900 mb-6">
                    Get Certified
                  </h3>
                  <p className="text-gray-700 text-lg mb-10 leading-relaxed max-w-xl mx-auto text-center">
                    Complete our recommended courses and earn recognized
                    certifications to advance your career
                  </p>
                  <a
                    href="https://predictiveanalyticslab.ai/data-science-courses/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-12 py-4 bg-linear-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300 group hover:scale-105"
                  >
                    View All Certifications
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-16 pt-10 border-t border-gray-200">
                <button
                  onClick={handleReset}
                  className="px-8 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Search size={20} />
                  Analyze Another Career
                </button>
                <a
                  href="https://predictiveanalyticslab.ai/data-science-courses/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <BookOpen size={20} />
                  Browse All Courses
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </a>
                <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-xl font-semibold transition-all duration-300">
                  Download Full Report
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;

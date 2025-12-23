// ============================================
// FILE: src/components/Footer.jsx
// ============================================
import React from "react";
import { Mail, Phone, MapPin, Send, ChevronRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "Twitter",
      url: "https://x.com/PredictiveLabKe",
      icon: "𝕏",
      color: "hover:bg-blue-500",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/predictive-analytics-lab/",
      icon: "in",
      color: "hover:bg-blue-700",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/predictiveanalyticske",
      icon: "f",
      color: "hover:bg-blue-600",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/predictiveanalyticslabkenya/",
      icon: "📷",
      color: "hover:bg-pink-600",
    },
  ];

  const clients = [
    { name: "Kenya Revenue Authority", url: "#" },
    { name: "NNPC Nigeria", url: "#" },
    { name: "DERISK Technologies", url: "#" },
    { name: "Association of Kenya Insurers", url: "#" },
    { name: "College of Chartered Accountants", url: "#" },
  ];

  const quickLinks = [
    { name: "About Us", url: "#" },
    { name: "Blog", url: "#" },
    { name: "Events", url: "#" },
    { name: "Courses", url: "#" },
    { name: "Services", url: "#" },
  ];

  return (
    <footer className="bg-linear-to-br from-gray-900 via-[#0a0a2a] to-gray-900 text-gray-300 mt-24 border-t border-primary-800/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-primary-500 to-transparent opacity-50"></div>
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 relative z-10">
        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-5 gap-12 lg:gap-16 mb-16">
          {/* BRAND & CONTACT - Takes 2 columns */}
          <div className="xl:col-span-2">
            <div className="bg-linear-to-br from-gray-800/50 to-gray-900/50 p-8 rounded-2xl border border-gray-800/50 backdrop-blur-sm">
              <a
                href="https://predictiveanalyticslab.ai/"
                className="inline-block mb-8 group"
              >
                <div className="relative">
                  <img
                    src="https://predictiveanalyticslab.ai/wp-content/uploads/2023/09/Predictive-analytics-Lab-Logo-2.png"
                    alt="Predictive Analytics Lab"
                    className="h-16 transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary-500/10 rounded-lg blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                </div>
              </a>

              <p className="text-gray-400 mb-8 leading-relaxed text-lg font-light">
                Empowering Kenyan professionals with data-driven insights and
                <span className="text-primary-300 font-semibold">
                  {" "}
                  automation risk analysis
                </span>
                .
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="p-3 bg-primary-900/30 rounded-xl group-hover:bg-primary-500/20 transition-colors">
                    <Phone className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">
                      Monday – Friday | 08am – 9pm
                    </div>
                    <div className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors">
                      +254 768 095 500
                    </div>
                  </div>
                </div>

                <a
                  href="mailto:info@predictiveanalyticslab.co.ke"
                  className="flex items-center gap-4 group"
                >
                  <div className="p-3 bg-primary-900/30 rounded-xl group-hover:bg-primary-500/20 transition-colors">
                    <Mail className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">
                      Email us at
                    </div>
                    <div className="text-lg font-semibold text-white group-hover:text-primary-300 transition-colors">
                      info@predictiveanalyticslab.co.ke
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary-900/30 rounded-xl">
                    <MapPin className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-2">
                      Our Location
                    </div>
                    <div className="text-gray-300 leading-relaxed">
                      The Westery | Suite 2C
                      <br />
                      Mpesi Lane – Off Muthithi Road
                      <br />
                      Westlands, Nairobi – Kenya
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* QUICK LINKS & CLIENTS - Takes 3 columns total */}
          <div className="xl:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* QUICK LINKS */}
              <div>
                <h4 className="text-2xl font-bold text-white mb-6 pb-3 border-b border-primary-800/30 inline-block">
                  Quick Links
                </h4>
                <ul className="space-y-3">
                  {quickLinks.map((link, index) => (
                    <li key={index} className="group">
                      <a
                        href={link.url}
                        className="flex items-center gap-3 text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2"
                      >
                        <ChevronRight className="w-4 h-4 text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="text-base">{link.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* FEATURED PROJECTS */}
              <div>
                <h4 className="text-2xl font-bold text-white mb-6 pb-3 border-b border-primary-800/30 inline-block">
                  Featured Projects
                </h4>
                <ul className="space-y-3">
                  {clients.map((client, index) => (
                    <li key={index} className="group">
                      <a
                        href={client.url}
                        className="flex items-center gap-3 text-gray-400 hover:text-white transition-all duration-300"
                      >
                        <div className="w-2 h-2 bg-primary-500 rounded-full group-hover:scale-150 transition-transform"></div>
                        <span className="text-base group-hover:translate-x-1 transition-transform">
                          {client.name}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* NEWSLETTER */}
              <div className="md:col-span-2 lg:col-span-1">
                <div className="bg-linear-to-br from-gray-800/40 to-gray-900/40 p-6 rounded-2xl border border-gray-800/50 backdrop-blur-sm">
                  <h4 className="text-2xl font-bold text-white mb-4">
                    Stay Updated
                  </h4>
                  <p className="text-gray-400 mb-6 text-sm">
                    Get the latest on courses, projects, and industry insights.
                  </p>

                  <form
                    className="space-y-4"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="Enter your email"
                        className="w-full px-5 py-4 bg-gray-900/70 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                      />
                    </div>
                    <button className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-linear-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-xl hover:from-primary-700 hover:to-primary-800 active:scale-[0.98] transition-all duration-300 shadow-lg hover:shadow-primary-500/25">
                      <Send className="w-4 h-4" />
                      Subscribe Now
                    </button>
                  </form>

                  <div className="mt-8 pt-6 border-t border-gray-800/50">
                    <h5 className="text-lg font-semibold text-white mb-4">
                      Follow Our Journey
                    </h5>
                    <div className="flex items-center gap-3">
                      {socialLinks.map((social) => (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-12 h-12 rounded-xl bg-gray-800/70 flex items-center justify-center text-white text-lg hover:text-white transition-all duration-300 hover:scale-110 ${social.color} border border-gray-700/50 hover:border-transparent shadow-sm hover:shadow-lg`}
                          title={social.name}
                        >
                          {social.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-8 border-t border-gray-800/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-gray-500 text-sm">
                &copy; {currentYear} Predictive Analytics Lab. All rights
                reserved.
              </p>
              <p className="text-gray-600 text-xs mt-1">
                Empowering businesses through data intelligence.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors text-sm font-medium"
              >
                Privacy Policy
              </a>
              <span className="text-gray-700">•</span>
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors text-sm font-medium"
              >
                Terms & Conditions
              </a>
              <span className="text-gray-700">•</span>
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors text-sm font-medium"
              >
                Contact
              </a>
              <span className="text-gray-700">•</span>
              <a
                href="#"
                className="text-gray-400 hover:text-primary-400 transition-colors text-sm font-medium"
              >
                Careers
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

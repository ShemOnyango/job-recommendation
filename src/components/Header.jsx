import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const Header = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const navigationItems = [
    { label: "About Us", href: "https://predictiveanalyticslab.ai/about-us/" },
    {
      label: "Products",
      submenu: [
        {
          label: "Consulting",
          href: "https://predictiveanalyticslab.ai/consulting-services/",
        },
        {
          label: "Software",
          href: "https://predictiveanalyticslab.ai/consulting-services/",
        },
        {
          label: "Technology Partners",
          href: "https://predictiveanalyticslab.ai/consulting-services/",
        },
      ],
    },
    {
      label: "Courses",
      href: "https://predictiveanalyticslab.ai/data-science-courses/",
    },
    { label: "Projects", href: "https://predictiveanalyticslab.ai/projects/" },
    {
      label: "Resources",
      submenu: [
        { label: "Blog", href: "https://predictiveanalyticslab.ai/blog/" },
        { label: "Events", href: "https://predictiveanalyticslab.ai/blog/" },
      ],
    },
  ];

  const socialLinks = [
    { name: "Twitter", url: "https://x.com/PredictiveLabKe", icon: "𝕏" },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/predictive-analytics-lab/",
      icon: "in",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/predictiveanalyticske",
      icon: "f",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/predictiveanalyticslabkenya/",
      icon: "📷",
    },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <a
            href="https://predictiveanalyticslab.ai/"
            className="flex items-center"
          >
            <img
              src="/logob.png"
              alt="Predictive Analytics Lab"
              className="h-12 w-auto"
            />
          </a>
          {/* Desktop Navigation - centered */}
          <div className="absolute left-1/2 transform -translate-x-1/2 hidden lg:block">
            <nav className="flex items-center gap-8">
              {navigationItems.map((item, idx) => (
                <div key={idx} className="relative group">
                  {item.submenu ? (
                    <>
                      <button className="text-gray-800 hover:text-gray-900 font-medium flex items-center gap-1 transition-colors">
                        {item.label}
                        <ChevronDown size={16} />
                      </button>
                      <div className="absolute left-0 mt-0 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                        {item.submenu.map((sub, subIdx) => (
                          <a
                            key={subIdx}
                            href={sub.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 first:rounded-t-lg last:rounded-b-lg transition-colors"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    </>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        item.label === "Courses"
                          ? "text-red-600 font-semibold"
                          : "text-gray-800 hover:text-gray-900 font-medium transition-colors"
                      }
                    >
                      {item.label}
                    </a>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* Social Links (right) */}
          <div className="hidden lg:flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-800 hover:text-white flex items-center justify-center transition-colors text-sm"
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t">
            <nav className="space-y-3 pt-4">
              {navigationItems.map((item, idx) => (
                <div key={idx}>
                  {item.submenu ? (
                    <>
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg flex justify-between items-center transition-colors"
                      >
                        {item.label}
                        <ChevronDown
                          size={16}
                          className={`transform transition-transform ${
                            openDropdown === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {openDropdown === item.label && (
                        <div className="pl-4 space-y-2">
                          {item.submenu.map((sub, subIdx) => (
                            <a
                              key={subIdx}
                              href={sub.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                            >
                              {sub.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                    >
                      {item.label}
                    </a>
                  )}
                </div>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

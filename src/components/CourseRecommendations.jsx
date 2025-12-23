import React from "react";
import { ExternalLink, ArrowRight, BookOpen } from "lucide-react";

const CourseRecommendations = ({ courses = [], job = null }) => {
  if (!job) return null;

  const accent = {
    professional: {
      color: "#4361ee",
      tint: "rgba(67,97,238,0.06)",
      badge: "rgba(67,97,238,0.12)",
    },
    technical: {
      color: "#7209b7",
      tint: "rgba(114,9,183,0.06)",
      badge: "rgba(114,9,183,0.12)",
    },
    industry: {
      color: "#06d6a0",
      tint: "rgba(6,214,160,0.06)",
      badge: "rgba(6,214,160,0.12)",
    },
  };

  return (
    <div className="bg-[#f8fafc] rounded-3xl p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#4361ee]">
            Recommended Courses
          </h3>
          <p className="text-sm text-[#64748b] mt-1 leading-6">
            Personalized picks to help you future-proof your career in{" "}
            <span className="font-semibold text-[#1e293b]">{job.area}</span>.
          </p>
        </div>
        <a
          href="https://predictiveanalyticslab.ai/data-science-courses/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-[#4361ee] font-medium inline-flex items-center gap-2"
        >
          Browse all
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {courses && courses.length > 0 ? (
          courses.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl p-4 transform transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
              style={{
                background: `linear-gradient(135deg, ${
                  accent[c.category.toLowerCase()]?.tint ||
                  "rgba(226,232,240,0.04)"
                } 0%, #ffffff 50%)`,
                boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
                borderLeft: `4px solid ${
                  accent[c.category.toLowerCase()]?.color || "#e2e8f0"
                }`,
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="mb-2">
                    <span
                      className="inline-flex items-center course-badge"
                      style={{
                        background:
                          accent[c.category.toLowerCase()]?.badge ||
                          "rgba(148,163,184,0.08)",
                        color:
                          accent[c.category.toLowerCase()]?.color || "#64748b",
                        borderRadius: 20,
                        padding: "4px 12px",
                      }}
                    >
                      <span
                        className="inline-block mr-2"
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 9999,
                          background:
                            accent[c.category.toLowerCase()]?.color ||
                            "#cbd5e1",
                        }}
                      />
                      {c.category}
                    </span>
                  </div>
                  <div className="font-semibold text-[#1e293b] mb-2 text-lg">
                    {c.title}
                  </div>
                  <div
                    className="text-sm text-[#94a3b8] mb-3"
                    style={{ lineHeight: 1.55 }}
                  >
                    {c.description}
                  </div>
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#4361ee] font-medium hover:underline"
                  >
                    View course <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="flex items-center ml-3">
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-white border border-gray-200 hover:bg-white"
                    title={`Open ${c.title}`}
                    style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }}
                  >
                    <BookOpen className="w-5 h-5 text-[#4361ee]" />
                  </a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="md:col-span-3 text-center text-gray-500 py-6">
            No recommended courses found. Try browsing the catalog.
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseRecommendations;

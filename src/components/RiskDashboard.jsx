// ============================================
// FILE: src/components/RiskDashboard.jsx
// ============================================
import React from "react";
import { TrendingUp, Users, Award, AlertTriangle } from "lucide-react";

// Simple SVG Donut chart (no external deps)
const DonutChart = ({
  size = 120,
  stroke = 14,
  percentage = 30,
  colors = ["#60a5fa", "#e5e7eb"],
}) => {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const center = size / 2;

  return (
    <svg width={size} height={size} className="mx-auto">
      <defs>
        <linearGradient id="donutGrad" x1="0%" x2="100%">
          <stop offset="0%" stopColor={colors[0]} />
          <stop offset="100%" stopColor={colors[1]} />
        </linearGradient>
      </defs>
      <circle
        cx={center}
        cy={center}
        r={radius}
        stroke="#f3f4f6"
        strokeWidth={stroke}
        fill="none"
      />
      <circle
        cx={center}
        cy={center}
        r={radius}
        stroke="url(#donutGrad)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        fill="none"
        transform={`rotate(-90 ${center} ${center})`}
      />
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        className="text-xl font-bold fill-current text-gray-900"
        style={{ fontSize: size * 0.2 }}
      >
        {percentage}%
      </text>
    </svg>
  );
};

// Simple bar chart (horizontal) for gender distribution
const GenderBarChart = ({ male = 70, female = 30 }) => {
  const max = Math.max(male, female, 100);
  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm text-gray-600">Male</span>
          <span className="text-sm font-semibold">{male}%</span>
        </div>
        <div className="bg-gray-200 rounded-full h-3">
          <div
            className="bg-blue-500 h-3 rounded-full transition-all"
            style={{ width: `${(male / max) * 100}%` }}
          />
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm text-gray-600">Female</span>
          <span className="text-sm font-semibold">{female}%</span>
        </div>
        <div className="bg-gray-200 rounded-full h-3">
          <div
            className="bg-pink-500 h-3 rounded-full transition-all"
            style={{ width: `${(female / max) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

const RiskDashboard = ({ job }) => {
  const getRiskLevel = (risk) => {
    if (risk < 30)
      return {
        label: "Low",
        color: "text-green-600",
        bg: "bg-green-100",
        barColor: "bg-green-500",
      };
    if (risk < 60)
      return {
        label: "Medium",
        color: "text-yellow-600",
        bg: "bg-yellow-100",
        barColor: "bg-yellow-500",
      };
    return {
      label: "High",
      color: "text-red-600",
      bg: "bg-red-100",
      barColor: "bg-red-500",
    };
  };

  const riskInfo = getRiskLevel(job.risk);
  const malePercentage = ((job.male / job.total) * 100).toFixed(1);
  const femalePercentage = ((job.female / job.total) * 100).toFixed(1);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
      {/* Automation Risk Card (gradient header + white body) */}
      <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
        <div className="bg-linear-to-br from-indigo-500 to-purple-500 p-3">
          <div className="flex items-center justify-between">
            <h3 className="text-white text-lg font-semibold">
              Automation Risk
            </h3>
            <TrendingUp className="text-white" size={20} />
          </div>
        </div>
        <div className="bg-white p-6">
          <div className="flex flex-col items-center md:items-start md:flex-row md:gap-6">
            <div className="w-full md:w-1/3">
              <DonutChart
                size={120}
                percentage={job.risk}
                colors={["#60a5fa", "#8b5cf6"]}
              />
            </div>
            <div className="flex-1 mt-4 md:mt-0">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full"
                style={{ backgroundColor: "#f8fafc" }}
              >
                <AlertTriangle size={16} className={riskInfo.color} />
                <span className={`font-semibold ${riskInfo.color}`}>
                  {riskInfo.label} Risk
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-3">
                {job.risk < 30
                  ? "✓ Safe for now"
                  : job.risk < 60
                  ? "⚠ Start upskilling"
                  : "⚡ Urgent action needed"}
              </p>
              <div className="mt-4 hidden md:block">
                <div className="text-xs text-gray-500">Progress bar</div>
                <div className="mt-2 bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 ${riskInfo.barColor}`}
                    style={{ width: `${job.risk}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Workforce Statistics */}
      <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
        <div className="bg-linear-to-br from-pink-500 to-purple-400 p-3">
          <div className="flex items-center justify-between">
            <h3 className="text-white text-lg font-semibold">Workforce</h3>
            <Users className="text-white" size={20} />
          </div>
        </div>
        <div className="bg-white p-6">
          <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {(job.total / 1000).toFixed(0)}k+
          </div>
          <GenderBarChart
            male={parseFloat(malePercentage)}
            female={parseFloat(femalePercentage)}
          />
        </div>
      </div>

      {/* Career Field */}
      <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
        <div className="bg-linear-to-br from-green-400 to-emerald-500 p-3">
          <div className="flex items-center justify-between">
            <h3 className="text-white text-lg font-semibold">Your Field</h3>
            <Award className="text-white" size={20} />
          </div>
        </div>
        <div className="bg-white p-6">
          <div className="text-lg font-semibold text-gray-900 leading-tight mb-4">
            {job.area}
          </div>

          <div className="text-sm text-gray-600 space-y-2">
            {job.risk < 30 ? (
              <>
                <p>✓ Great choice!</p>
                <p>This field has low automation risk.</p>
              </>
            ) : job.risk < 60 ? (
              <>
                <p>⚠ Moderate risk</p>
                <p>Consider upskilling to stay competitive.</p>
              </>
            ) : (
              <>
                <p>⚡ High risk field</p>
                <p>Urgent upskilling recommended!</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskDashboard;

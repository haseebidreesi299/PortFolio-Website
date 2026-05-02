import React, { useEffect, useRef } from "react";

function Journey() {
  const timeline = [
    {
      year: "2025",
      title: "Next-Gen Platform Launch",
      description:
        "Revolutionary features that transform how teams work together",
      features: ["AI Integration", "Voice Commands", "Smart Automation"],
      color: "bg-gradient-to-r from-blue-500 to-cyan-500",
    },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Reaching millions of users across 50+ countries worldwide",
      features: [
        "Multi-language Support",
        "Local Data Centers",
        "Regional Compliance",
      ],
      color: "bg-gradient-to-r from-emerald-500 to-green-500",
    },
    {
      year: "2023",
      title: "Enterprise Ready",
      description:
        "Built for scale with enterprise-grade security and reliability",
      features: ["SSO Integration", "Advanced Security", "SLA Guarantee"],
      color: "bg-gradient-to-r from-purple-500 to-pink-500",
    },
    {
      year: "2022",
      title: "The Beginning",
      description: "Started with a simple idea to make work more efficient",
      features: ["MVP Launch", "First 1000 Users", "Seed Funding"],
      color: "bg-gradient-to-r from-orange-500 to-amber-500",
    },
  ];

  const cardRefs = useRef([]);
  const timelineRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");

            const dots = entry.target.querySelectorAll(".timeline-dot");
            dots.forEach((dot, index) => {
              setTimeout(() => {
                dot.classList.add("animate-dot");
              }, index * 300);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    cardRefs.current.forEach((card) => card && observer.observe(card));
    if (timelineRef.current) observer.observe(timelineRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 w-full bg-linear-to-br from-gray-900 via-emerald-900/30 to-teal-900 overflow-hidden">
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes growHeight {
          from {
            height: 0;
          }
          to {
            height: 100%;
          }
        }

        @keyframes popIn {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          70% {
            transform: scale(1.1);
            opacity: 1;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-line {
          animation: growHeight 1s ease-out forwards;
        }

        .animate-dot {
          animation: popIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
        }

        .timeline-card {
          opacity: 0;
        }

        .visible .timeline-card:nth-child(odd) {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .visible .timeline-card:nth-child(even) {
          animation: slideInRight 0.8s ease-out forwards;
        }

        .feature-item {
          opacity: 0;
          transform: translateX(-20px);
        }

        .visible .feature-item {
          animation: slideInLeft 0.5s ease forwards;
        }

        .visible .feature-item:nth-child(1) {
          animation-delay: 0.4s;
        }
        .visible .feature-item:nth-child(2) {
          animation-delay: 0.6s;
        }
        .visible .feature-item:nth-child(3) {
          animation-delay: 0.8s;
        }

        .visible {
          opacity: 1 !important;
        }

        .animate-title {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 animate-title">
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-linear-to-r from-emerald-500 to-teal-500 blur-2xl opacity-30 rounded-full"></div>
            <h2 className="relative text-5xl md:text-6xl font-bold text-white mb-4">
              Our{" "}
              <span className="bg-linear-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                Journey
              </span>
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Building the future, one milestone at a time
          </p>
        </div>

        <div ref={timelineRef} className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-linear-to-b from-transparent via-blue-500 to-transparent animate-line"></div>

          {timeline.map((item, index) => (
            <div
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className={`relative flex items-center mb-20 ${
                index % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`w-full md:w-5/12 timeline-card ${
                  index % 2 === 0 ? "md:pr-8" : "md:pl-8"
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="group relative">
                  <div className="absolute -inset-1 bg-linear-to-r from-blue-500/20 to-emerald-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative bg-linear-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm border border-gray-800 p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1">
                    <div
                      className={`inline-block px-4 py-2 rounded-full text-white text-sm font-semibold mb-6 ${item.color} shadow-lg`}
                    >
                      {item.year}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-emerald-300 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="space-y-3">
                      {item.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="feature-item flex items-center"
                        >
                          <div className="w-2 h-2 rounded-full bg-linear-to-r from-emerald-400 to-teal-400 mr-3 shrink-0"></div>
                          <span className="text-gray-200">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-emerald-500 rounded-full blur-md opacity-70"></div>
                  <div
                    className={`relative w-6 h-6 rounded-full border-4 border-white shadow-lg ${item.color} flex items-center justify-center timeline-dot`}
                  >
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-24">
          <p className="text-xl text-gray-300 mb-8">
            And this is just the beginning...
          </p>
          <button className="group relative overflow-hidden px-10 py-4 bg-linear-to-r from-blue-600 via-purple-600 to-emerald-600 hover:from-blue-700 hover:via-purple-700 hover:to-emerald-700 text-white font-semibold rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300">
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <span className="relative z-10 flex items-center">
              Join Our Journey
              <svg
                className="w-5 h-5 ml-3 transform group-hover:translate-x-2 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Journey;

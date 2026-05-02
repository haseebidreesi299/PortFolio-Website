import React, { useEffect, useRef } from "react";

function Feature() {
  const features = [
    {
      title: "Streamlined Workflow",
      subtitle: "Boost Productivity",
      description:
        "Optimize your daily tasks with our intelligent automation tools. Save hours of manual work and focus on what matters most to your business growth.",
      points: [
        "Automated task scheduling",
        "Smart notifications",
        "Team collaboration tools",
      ],
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&auto=format&fit=crop",
    },
    {
      title: "Advanced Analytics",
      subtitle: "Data-Driven Insights",
      description:
        "Make informed decisions with comprehensive analytics and reporting. Track metrics that matter and visualize your progress in real-time.",
      points: [
        "Custom dashboards",
        "Real-time reporting",
        "Predictive analytics",
      ],
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w-600&auto=format&fit=crop",
      reverse: true,
    },
    {
      title: "Enterprise Security",
      subtitle: "Peace of Mind",
      description:
        "Rest easy knowing your data is protected by bank-level security. We employ the latest encryption and security protocols to keep your information safe.",
      points: [
        "End-to-end encryption",
        "Two-factor authentication",
        "Regular security audits",
      ],
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&auto=format&fit=crop",
    },
  ];

  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    cardRefs.current.forEach((card) => card && observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 bg-linear-to-r from-zinc-900 via-emerald-900 to-teal-900  overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">Why Choose Us</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover the features that set us apart from the competition
          </p>
        </div>

        <div className="space-y-32">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className={`flex flex-col lg:flex-row items-center gap-12 ${
                feature.reverse ? "lg:flex-row-reverse" : ""
              } opacity-0 transition-all duration-700 transform translate-y-10`}
              style={{
                transitionDelay: `${index * 200}ms`,
              }}
            >
              <div className="flex-1 space-y-6">
                <div>
                  <span className="inline-block px-4 py-2 bg-linear-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold rounded-full mb-4">
                    {feature.subtitle}
                  </span>
                  <h3 className="text-3xl font-bold text-white mt-2">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-lg text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
                <ul className="space-y-3">
                  {feature.points.map((point, pointIndex) => (
                    <li
                      key={pointIndex}
                      className="flex items-start opacity-0 transform translate-x[-20px] transition-all duration-500"
                    >
                      <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center mr-3 mt-1 shrink-0">
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-gray-200">{point}</span>
                    </li>
                  ))}
                </ul>
                <button className="inline-flex items-center px-6 py-3 bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-medium rounded-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl">
                  Learn More
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex-1">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-linear-to-r from-emerald-500 to-teal-500 rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-300"></div>
                  <div className="relative rounded-xl overflow-hidden shadow-2xl transform transition duration-300 group-hover:scale-105">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      width={600}
                      height={400}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }

        .visible ul li {
          opacity: 1 !important;
          transform: translateX(0) !important;
        }

        .visible ul li:nth-child(1) {
          transition-delay: 300ms;
        }

        .visible ul li:nth-child(2) {
          transition-delay: 400ms;
        }

        .visible ul li:nth-child(3) {
          transition-delay: 500ms;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .visible > div:nth-child(2) > div {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

export default Feature;

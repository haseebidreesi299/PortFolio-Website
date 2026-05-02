import React from "react";

const profiles = [
  {
    name: "Alexandra Smith",
    role: "Verified Buyer",
    image: "https://images.unsplash.com/photo-1464863979621-258859e62245?w=500",
    review:
      "Outstanding service and premium quality! Everything was delivered on time and exceeded my expectations. Highly professional and reliable."
  },
  {
    name: "Robert Johnson",
    role: "Happy Client",
    image: "https://images.unsplash.com/photo-1554651802-57f1d69a4944?w=500",
    review:
      "Absolutely amazing experience. The communication was smooth, the quality was top-notch, and I would definitely recommend this service."
  },
  {
    name: "Maria Garcia",
    role: "Repeat Customer",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500",
    review:
      "Very impressed with the professionalism and attention to detail. The final result was exactly what I was looking for."
  }
];

const ReviewsSection = () => {
  return (
    <section className="   bg-linear-to-r from-zinc-900 via-emerald-900 to-teal-900 mt-10 rounded py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-14">
          Trusted by Happy Customers
        </h2>

        <div className="relative overflow-hidden">
          <div className="flex gap-10 animate-scroll">
            {[...profiles, ...profiles].map((profile, index) => (
              <div
                key={index}
                className="min-w-105 bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
           
                <div className="flex items-center gap-5 mb-5">
                  <img
                    src={profile.image}
                    className="w-16 h-16 rounded-full object-cover ring-4 ring-gray-200"
                    alt={profile.name}
                  />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">
                      {profile.name}
                    </h4>
                    <p className="text-sm text-green-600 font-medium">
                      {profile.role}
                    </p>
                  </div>
                </div>

                <p className="text-gray-700 text-base leading-relaxed">
                  “{profile.review}”
                </p>

             
                <div className="flex gap-1 mt-5 text-yellow-400">
                  ★★★★★
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scroll 30s linear infinite;
          }
        `}
      </style>
    </section>
  );
};

export default ReviewsSection;

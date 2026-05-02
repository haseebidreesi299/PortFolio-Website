import React, { useMemo, useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";


const Breakfast = ({ searchTerm }) => {
  const navigate = useNavigate();
  const [loadingId, setLoadingId] = useState(null);
  const cardRefs = useRef([]);

  const items = [
    {
      id: 1,
      name: "Healthy Eggs",
      price: 200,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-eggs-61e95ac1ae97f.jpeg",
    },
    {
      id: 2,
      name: "Crunch Cereals",
      price: 230,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-cereals-659694a9314cf.jpeg",
    },
    {
      id: 3,
      name: "Soft and Tasty Buns",
      price: 230,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-bread-buns-pita-68e3bba2a1875.png",
    },
    {
      id: 4,
      name: "Brown Bread",
      price: 230,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-golden-bite-jow-flourporridge-1kg-693336ea14a68.jpeg",
    },
  ];

  const filteredItems = useMemo(() => {
    if (!searchTerm) return items;
    return items.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleDetailsClick = (item) => {
    setLoadingId(item.id);
    setTimeout(() => {
      navigate(`/product/${item.id}`, { state: { product: item } });
    }, 800);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-cardFade");
          } else {
            entry.target.classList.remove("animate-cardFade");
          }
        });
      },
      {
        root: null,
        threshold: 0,
        rootMargin: "-20% 0px -20% 0px",
      }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, [filteredItems]);

  return (
    <>
      <style>{`
        @keyframes cardFade {
          from {
            opacity: 0;
            transform: translateY(60px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .animate-cardFade {
          animation: cardFade 0.8s ease-out forwards;
        }
      `}</style>

      <section className="px-6 py-10 bg-linear-to-r from-zinc-900 via-emerald-900 to-teal-900 mx-10 rounded-2xl mt-19">
        <div className="bg-linear-to-r from-zinc-700 via-emerald-700 to-teal-700 rounded-xl p-6 shadow-md">
          <h2 className="text-2xl font-bold text-white">Breakfast</h2>
          <p className="text-sm text-emerald-100 mt-1">
            Eggs, breads and all types of breakfast
          </p>
        </div>

        {/* ❌ yahan se hover remove kiya */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.length ? (
            filteredItems.map((item, index) => (
              <div
                key={item.id}
                ref={(el) => (cardRefs.current[index] = el)}
                onClick={() => handleDetailsClick(item)}
                className={`opacity-0 bg-zinc-50 rounded-xl p-4 border border-zinc-200 shadow-md cursor-pointer transition-all duration-500 active:scale-95
                  ${
                    index % 4 === 0
                      ? "hover:-translate-y-4"
                      : index % 4 === 1
                      ? "hover:translate-x-4"
                      : index % 4 === 2
                      ? "hover:translate-y-4"
                      : "hover:-translate-x-4"
                  }
                  hover:scale-[1.03] hover:shadow-2xl
                `}
              >
                <div className="relative overflow-hidden rounded-lg mb-4 bg-zinc-200 h-44">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>

                <span className="inline-block px-3 py-1 text-xs font-semibold bg-emerald-600/10 text-emerald-700 rounded-full mb-2">
                  Breakfast
                </span>

                <h3 className="text-lg font-semibold text-zinc-800">
                  {item.name}
                </h3>

                <p className="text-teal-700 font-bold text-lg mt-1 mb-4">
                  Rs.{item.price}
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDetailsClick(item);
                  }}
                  disabled={loadingId === item.id}
                  className="w-full py-2 rounded-lg bg-linear-to-r from-zinc-900 via-emerald-900 to-teal-900 text-white font-medium transition-all duration-300 hover:from-emerald-700 hover:to-teal-700 active:scale-95 flex items-center justify-center"
                >
                  {loadingId === item.id ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-r-transparent"></div>
                  ) : (
                    "More Details"
                  )}
                </button>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-zinc-400">
              No item found
            </p>
          )}
        </div>
      </section>
    </>
  );
};

export default Breakfast;


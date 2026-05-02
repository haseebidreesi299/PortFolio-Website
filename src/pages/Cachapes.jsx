import React, { useMemo, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const Cachapes = ({ searchTerm }) => {
  const cardRefs = useRef([]);

  const items = [
    {
      id: 1,
      name: "Ketchups & Sauces",
      price: 200,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-ketchup-6710abb9592d9.jpeg",
    },
    {
      id: 2,
      name: "Chilli Sauces",
      price: 230,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-chilli-sauces-6710aaf9514b9.jpeg",
    },
    {
      id: 3,
      name: "Pure Mayonnaise",
      price: 230,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-mayonnaise-6710abce50b23.jpeg",
    },
    {
      id: 4,
      name: "Vinegar & Lemon Juice",
      price: 230,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-vinegar-lemon-juice-6710ad2c738e3.jpeg",
    },
    {
      id: 5,
      name: "Dried Herbs",
      price: 230,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-dried-herbs-671371f3519dc.jpeg",
    },
    {
      id: 6,
      name: "Achaar & Chutneys",
      price: 230,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-achaar-chutneys-6710aaac4ac22.jpeg",
    },
    {
      id: 7,
      name: "Cooking Pastes",
      price: 230,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-cooking-pastes-6710ab5c03cee.jpeg",
    },
    {
      id: 8,
      name: "Salsa & Dips",
      price: 230,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-salsa-dips-6710ac37c988f.jpeg",
    },
  ];

  const filteredItems = useMemo(() => {
    const term = searchTerm?.trim().toLowerCase();
    if (!term) return items;
    return items.filter((item) => item.name.toLowerCase().includes(term));
  }, [searchTerm]);

  const highlightText = (text, term) => {
    if (!term) return text;
    const regex = new RegExp(`(${term})`, "gi");
    return text.split(regex).map((part, i) =>
      part.toLowerCase() === term.toLowerCase() ? (
        <span key={i} className="text-emerald-600 font-semibold">
          {part}
        </span>
      ) : (
        part
      )
    );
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
    <section className="px-6 py-10 bg-linear-to-r from-zinc-900 via-emerald-900 to-teal-900 mx-10 rounded-2xl mt-6">
      <style>{`
        @keyframes cardFade {
          from { opacity: 0; transform: translateY(60px) scale(0.9); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-cardFade { animation: cardFade 0.8s ease-out forwards; }
      `}</style>

      <div className="bg-linear-to-r from-zinc-700 via-emerald-700 to-teal-700 rounded-xl p-6 shadow-md">
        <h2 className="text-2xl font-bold text-white">Sauces & Pastes</h2>
        <p className="text-sm text-emerald-100 mt-1">
          Ketchup, Achaar, Pastes & Dressings
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredItems.length ? (
          filteredItems.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => (cardRefs.current[index] = el)}
              className="opacity-0 bg-zinc-50 p-4 rounded-xl border border-zinc-200 shadow hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <Link to={`/product/${item.id}`} state={{ product: item }}>
                <div className="relative overflow-hidden rounded-lg mb-4 bg-zinc-200">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-44 object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>

                <span className="inline-block px-3 py-1 text-xs font-semibold bg-emerald-600/10 text-emerald-700 rounded-full mb-2">
                  Sauces
                </span>

                <h2 className="text-lg font-semibold text-zinc-800 mb-1">
                  {highlightText(item.name, searchTerm)}
                </h2>

                <p className="text-teal-700 font-bold text-lg mb-4">
                  Rs.{item.price}
                </p>

                <button className="w-full py-2 rounded-lg bg-linear-to-r from-zinc-900 via-emerald-900 to-teal-900 text-white font-medium hover:from-emerald-700 hover:to-teal-700 transition-all">
                  More Details
                </button>
              </Link>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-zinc-500">
            No items found
          </p>
        )}
      </div>
    </section>
  );
};

export default Cachapes;

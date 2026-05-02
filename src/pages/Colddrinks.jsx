import React, { useMemo, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Colddrinks = ({ searchTerm }) => {
  const { addToCart } = useCart();
  const cardRefs = useRef([]);

  const items = [
    {
      id: 1,
      name: "Tea",
      price: 300,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-tea-67b6cc3757d2a.jpeg",
    },
    {
      id: 2,
      name: "Sherbats & Squash",
      price: 200,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-sharbat-61e9656956dc2.jpeg",
    },
    {
      id: 3,
      name: "Cold Drinks",
      price: 400,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-cold-drinks-61e9657698c4d.jpeg",
    },
    {
      id: 4,
      name: "Juices",
      price: 350,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-juices-659695122120a.jpeg",
    },
    {
      id: 5,
      name: "Energy Drinks",
      price: 600,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-energy-drinks-61e966c8c0953.jpeg",
    },
    {
      id: 6,
      name: "Mineral Water",
      price: 800,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-mineral-soda-water-6596951939315.jpeg",
    },
    {
      id: 7,
      name: "Tang Drinks",
      price: 230,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-instant-drinks-64e3632c5d076.jpeg",
    },
    {
      id: 8,
      name: "Coffee",
      price: 120,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-coffee-64e368b4df350.jpeg",
    },
  ];

  const filteredItems = useMemo(() => {
    const term = searchTerm?.trim().toLowerCase();
    if (!term) return items;
    return items.filter((item) => item.name.toLowerCase().includes(term));
  }, [searchTerm, items]);

  const highlight = (text, term) => {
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
        <h2 className="text-2xl font-bold text-white">
          Tea, Cold Drinks & Juices
        </h2>
        <p className="text-sm text-emerald-100 mt-1">
          Tea, Juices, Energy Drinks & More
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
                  Cold Drinks
                </span>

                <h2 className="text-lg font-semibold text-zinc-800 mb-1">
                  {highlight(item.name, searchTerm)}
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
            No cold drinks found
          </p>
        )}
      </div>
    </section>
  );
};

export default Colddrinks;

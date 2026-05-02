import React, { useMemo, useEffect, useRef } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Bakry = ({ searchTerm }) => {
  const { addToCart } = useCart();
  const cardRefs = useRef([]);

  const items = [
    {
      id: 1,
      name: "Fresh Fries",
      price: 200,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-french-fries-chips-61e96b1574b5c.jpeg",
    },
    {
      id: 2,
      name: "Prathy & Naan",
      price: 230,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-frozen-parathay-61e96b29bd20f.jpeg",
    },
    {
      id: 3,
      name: "Topping",
      price: 400,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-sausages-toppings-65df2b422433d.jpeg",
    },
    {
      id: 4,
      name: "Kabbab & Koftas",
      price: 300,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-kabab-kofta-65df04562e6f1.jpeg",
    },
    {
      id: 5,
      name: "Burgers & Patties",
      price: 250,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-burger-patties-61e96bb769dae.jpeg",
    },
    {
      id: 6,
      name: "Nuggets & Snacks",
      price: 180,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-nuggets-snacks-65df04a6253fb.jpeg",
    },
    {
      id: 7,
      name: "Samosa & Rolls",
      price: 220,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-samosa-rolls-65df050274ae1.jpeg",
    },
    {
      id: 8,
      name: "Frozen Fruits",
      price: 150,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-frozen-fruits-vegetables-61e96bf496f14.jpeg",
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
        <h2 className="text-2xl font-bold text-white">
          Frozen & Chilled Bakery
        </h2>
        <p className="text-sm text-emerald-100 mt-1">
          All kinds of kabab, burgers, pizzas etc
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
                  Frozen Bakery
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
            No item found
          </p>
        )}
      </div>
    </section>
  );
};

export default Bakry;

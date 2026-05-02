import React, { useMemo, useState, useEffect, useRef } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Dairy = ({ searchTerm }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [loadingId, setLoadingId] = useState(null);
  const cardRefs = useRef([]);

  const items = [
    {
      id: 1,
      name: "Cow’s Milk with Nutrients",
      price: 200,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-raw-fresh-milk-64dca9154de75.jpeg",
    },
    {
      id: 2,
      name: "(UHT) Premium Milk",
      price: 240,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-uht-milk-66a9ff2168a65.jpeg",
    },
    {
      id: 3,
      name: "Dried Milk Powder",
      price: 300,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-powdered-milk-671371a902357.jpeg",
    },
    {
      id: 4,
      name: "Fresh Cream Butter",
      price: 400,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-butter-64dcb70cb7167.jpeg",
    },
    {
      id: 5,
      name: "Smooth Milk Cream",
      price: 300,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-cream-66a9ff421215c.jpeg",
    },
    {
      id: 6,
      name: "Milk Cream Cheese",
      price: 500,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-cheese-61e95b2a01068.jpeg",
    },
    {
      id: 7,
      name: "Yogurt & Lassi",
      price: 450,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-yogurt-lassi-64dca9b2193ae.jpeg",
    },
    {
      id: 8,
      name: "Flavoured Milk",
      price: 340,
      img: "https://pictures.grocerapps.com/lgthumb/grocerapp-flavoured-milk-659694e3e5087.jpeg",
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

  const handleDetailsClick = (item) => {
    setLoadingId(item.id);
    setTimeout(() => {
      navigate(`/product/${item.id}`, { state: { product: item } });
    }, 3000);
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
        <h2 className="text-2xl font-bold text-white">Milk & Dairy</h2>
        <p className="text-sm text-emerald-100 mt-1">
          Milk, Cream, Cheese & Yogurt
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredItems.length ? (
          filteredItems.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => (cardRefs.current[index] = el)}
              onClick={() => handleDetailsClick(item)}
              disabled={loadingId === item.id}
              className="opacity-0 bg-zinc-50 p-4 rounded-xl border border-zinc-200 shadow hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative overflow-hidden rounded-lg mb-4 bg-zinc-200 h-44">
                <img
                  onClick={() => handleDetailsClick(item)}
                  disabled={loadingId === item.id}
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105 cursor-pointer"
                />
              </div>

              <span className="inline-block px-3 py-1 text-xs font-semibold bg-emerald-600/10 text-emerald-700 rounded-full mb-2">
                Dairy
              </span>

              <h2 className="text-lg font-semibold text-zinc-800 mb-1">
                {highlight(item.name, searchTerm)}
              </h2>

              <p className="text-teal-700 font-bold text-lg mb-4">
                Rs.{item.price}
              </p>

              <button
                onClick={() => handleDetailsClick(item)}
                disabled={loadingId === item.id}
                className="w-full py-2 rounded-lg bg-linear-to-r from-zinc-900 via-emerald-900 to-teal-900 text-white font-medium hover:from-emerald-700 hover:to-teal-700 transition-all flex items-center justify-center gap-2"
              >
                {loadingId === item.id ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-r-transparent"></div>
                    <span>Loading...</span>
                  </>
                ) : (
                  "More Details"
                )}
              </button>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-zinc-500">
            No dairy items found
          </p>
        )}
      </div>
    </section>
  );
};

export default Dairy;

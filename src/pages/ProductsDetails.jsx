import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { state } = useLocation();
  const { addToCart } = useCart();
  const product = state?.product;

  const [isAdding, setIsAdding] = useState(false); // loader state

  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "Tahir Shami",
      rating: 3,
      comment: "Excellent quality, very fresh!",
    },
    {
      id: 2,
      name: "Hasi Idreesi",
      rating: 4,
      comment: "Good taste & fast delivery.",
    },
    {
      id: 3,
      name: "Muhammad Ali",
      rating: 5,
      comment: "Good quality at reasonable price.",
    },
  ]);

  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  if (!product) {
    return <p className="text-center mt-20 text-zinc-500">No product found</p>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setReviews([{ id: Date.now(), name, rating, comment }, ...reviews]);
    setName("");
    setRating(5);
    setComment("");
  };

  const handleAddToCart = () => {
    setIsAdding(true);

    setTimeout(() => {
      addToCart(product);
      setIsAdding(false);
    }, 1000);
  };

  const profiles = [
    {
      name: "Alexandra Smith",
      role: "Verified Buyer",
      image:
        "https://images.unsplash.com/photo-1464863979621-258859e62245?w=500",
      review:
        "Outstanding service and premium quality! Everything was delivered on time and exceeded my expectations. Highly professional and reliable.",
    },
    {
      name: "Robert Johnson",
      role: "Happy Client",
      image: "https://images.unsplash.com/photo-1554651802-57f1d69a4944?w=500",
      review:
        "Absolutely amazing experience. The communication was smooth, the quality was top-notch, and I would definitely recommend this service.",
    },
    {
      name: "Maria Garcia",
      role: "Repeat Customer",
      image:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500",
      review:
        "Very impressed with the professionalism and attention to detail. The final result was exactly what I was looking for.",
    },
  ];

  return (
    <section className="mt-10 px-10 py-12 bg-zinc-100 space-y-14  bg-linear-to-r from-zinc-900 via-emerald-900 to-teal-900 ">
      <div className="bg-gray-200 rounded-3xl shadow-xl p-8 grid md:grid-cols-2 gap-10 mx-auto">
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-extrabold text-zinc-800">
              {product.name}
            </h1>

            <p className="text-3xl font-bold text-teal-700 mt-2">
              Rs. {product.price}
            </p>

            <p className="text-emerald-600 font-semibold mt-1">
              In Stock • 12 Pieces
            </p>

            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="mt-6 px-8 py-3 rounded-xl text-white font-semibold
             bg-linear-to-r from-zinc-900 via-emerald-900 to-teal-900
              hover:from-emerald-700 hover:to-teal-700
              transition shadow-lg
              flex items-center justify-center gap-2"
            >
              {isAdding ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-r-transparent"></div>
                  <span>Loading...</span>
                </>
              ) : (
                "Add to Cart"
              )}
            </button>
          </div>

          <div className="space-y-3 text-zinc-600 italic border-l-4 border-emerald-500 pl-4">
            <p>“Fresh aur pure taste — ghar jaisa maza.”</p>
            <p>“Quality bilkul top hai, daily kitchen use ke liye best.”</p>
            <p>“Bilkul fresh aur hygienic, family ke liye safe choice.”</p>
            <p>“Trusted quality, worth every rupee.”</p>
            <p>“Overall experience bohat acha raha.”</p>
          </div>
        </div>

        <div className="flex justify-center items-center">
          <img
            src={product.img || product.image}
            alt={product.name}
            className="w-80 h-80 object-contain rounded-2xl
            hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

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

                  <div className="flex gap-1 mt-5 text-yellow-400">★★★★★</div>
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

      <div className="flex  gap-10">
        <div className="bg-white rounded-3xl shadow-xl p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-zinc-800 mb-6">
            Add a Review
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border
            focus:ring-2 focus:ring-emerald-500 outline-none"
            />

            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border
            focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
              <option value="4">⭐⭐⭐⭐ Very Good</option>
              <option value="3">⭐⭐⭐ Good</option>
              <option value="2">⭐⭐ Fair</option>
              <option value="1">⭐ Poor</option>
            </select>

            <textarea
              placeholder="Write your review..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows="4"
              required
              className="w-full px-4 py-3 rounded-xl border
            focus:ring-2 focus:ring-emerald-500 outline-none wrap-break-word"
            />

            <button
              type="submit"
              className="w-full py-3 rounded-xl text-white font-semibold
            bg-linear-to-r from-zinc-900 via-emerald-900 to-teal-900
            hover:from-emerald-700 hover:to-teal-700 transition"
            >
              Submit Review
            </button>
          </form>
        </div>
        <div className="flex-3  gap-20">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-6 shadow-md
            hover:shadow-xl transition mt-3"
            >
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-zinc-800">{review.name}</h4>
                <span className="text-emerald-600 text-sm">
                  {"★".repeat(review.rating)}
                  <span className="text-zinc-300">
                    {"★".repeat(5 - review.rating)}
                  </span>
                </span>
              </div>

              <p className="text-zinc-600 text-sm">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;

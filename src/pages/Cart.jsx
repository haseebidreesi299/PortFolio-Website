import { useState } from "react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, totalPrice } = useCart();


  const [loadingId, setLoadingId] = useState(null);

  const handleRemove = (id) => {
    setLoadingId(id);

    setTimeout(() => {
      removeFromCart(id);
      setLoadingId(null);
    }, 1000); 
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h2
        className="text-3xl font-extrabold mb-8
        bg-linear-to-r from-emerald-400 to-teal-400
        bg-clip-text text-transparent"
      >
        Checkout 🛒
      </h2>

      {cart.length === 0 ? (
        <div
          className="bg-zinc-900 border border-zinc-700
          rounded-2xl p-10 text-center text-zinc-400 shadow-xl"
        >
          Your cart is empty
        </div>
      ) : (
        <div className="space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between
              bg-zinc-900/90 border border-zinc-700
              rounded-2xl p-5 shadow-lg
              hover:border-emerald-500 transition"
            >
              <div>
                <p className="text-lg font-semibold text-white">
                  {item.name}
                </p>
                <p className="text-sm text-zinc-400 mt-1">
                  Rs. {item.price} × {item.qty}
                </p>
              </div>

              {/* REMOVE BUTTON WITH LOADER */}
              <button
                onClick={() => handleRemove(item.id)}
                disabled={loadingId === item.id}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-white
                bg-linear-to-r from-red-500 to-pink-500
                hover:from-red-600 hover:to-pink-600
                shadow-md hover:shadow-lg
                active:scale-95 transition-all
                flex items-center gap-2 justify-center min-w-27.5"
              >
                {loadingId === item.id ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded border-2 border-white border-r-transparent"></span>
                    Loading…
                  </>
                ) : (
                  "Remove"
                )}
              </button>
            </div>
          ))}

          <div
            className="bg-zinc-900 border border-zinc-700
            rounded-2xl p-6 shadow-xl mt-8"
          >
            <div className="flex justify-between items-center mb-4">
              <span className="text-zinc-400 text-sm">
                Total Amount
              </span>
              <span className="text-2xl font-bold text-emerald-400">
                Rs. {totalPrice.toFixed(2)}
              </span>
            </div>

            <button
              className="w-full py-3 rounded-xl font-semibold text-white
              bg-linear-to-r from-emerald-500 to-teal-500
              hover:from-emerald-600 hover:to-teal-600
              transition shadow-lg"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

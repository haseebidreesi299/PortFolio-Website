import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Cart from "../pages/Cart";
import newLogo from "../assets/images/Haseeb-Smart-Grocery-Store-logo.png";





const Navbar = ({
  searchTerm,
  setSearchTerm,
  isLoggedIn,
  onLogout,
}) => {
  const { cart } = useCart();
  const [showCart, setShowCart] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-10 py-4
      bg-linear-to-r from-zinc-900 via-emerald-900 to-teal-900
      shadow-xl border-b border-emerald-800"
    >
      <div className="flex items-center justify-between ">



      
<img src={newLogo} className="w-15 bg-green-400 rounded-full " alt="logo" />

     
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-200 px-4 py-2 rounded-lg
          bg-zinc-800 text-white placeholder-zinc-400
          border border-zinc-700
          focus:outline-none focus:ring-2 focus:ring-emerald-500
          transition"
        />

      
      

   
        <div
          className="relative"
          onMouseEnter={() => setShowCart(true)}
          onMouseLeave={() => setShowCart(false)}
        >
          <div className="cursor-pointer flex items-center gap-1
            text-white font-semibold"
          >
            🛒
            <span className="bg-emerald-500 text-black text-sm
              px-2 py-0.5 rounded-full"
            >
              {cart.length}
            </span>
          </div>

        
          {showCart && (
            <div className="absolute right-0 top-8
              bg-zinc-900 border border-zinc-700
              shadow-2xl rounded-xl w-87.5 z-50"
            >
              <Cart />
            </div>
          )}
        </div>

          {!isLoggedIn ? (
          <Link to="/login">
            <button className="px-5 py-2 rounded-lg font-medium
              bg-linear-to-r from-emerald-500 to-teal-500
              text-white hover:from-emerald-600 hover:to-teal-600
              transition shadow-md cursor-pointer"
            >
              Login
            </button>
          </Link>
        ) : (
          <button
            onClick={onLogout}
            className="px-5 py-2 rounded-lg font-medium
              bg-linear-to-r from-red-500 to-rose-500
              text-white hover:from-red-600 hover:to-rose-600
              transition shadow-md"
          >
            Logout
          </button>
        )}

      </div>
    </header>
  );
};

export default Navbar;

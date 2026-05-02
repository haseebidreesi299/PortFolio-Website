import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CartProvider } from "./context/CartContext";
document.body.classList.add(
  "bg-linear-to-r",
  "from-zinc-900",
  "via-emerald-900",
  "to-teal-900"
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <CartProvider>
    <App />
  </CartProvider>
);

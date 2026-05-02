import React, { useState, useRef } from "react";
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dairy from "./pages/Dairy";
import Masalas from "./pages/Masalas";
import Meat from "./pages/Meat";
import Rashan from "./pages/Rashan";
import Vegetables from "./pages/Vagitables";
import Breakefast from "./pages/Breakefast";
import Bakry from "./pages/Bakry";
import Cachapes from "./pages/Cachapes";
import Colddrinks from "./pages/Colddrinks";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductsDetails";
import Login from "./pages/Login";
import Reviewa from "./pages/Reviewa";
import Feature from "./pages/Feature";
import Journey from "./pages/Journey";
import Hero from "./components/Hero";
import Sidebar from "./components/Sidebar"; 

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const componentRefs = useRef({});

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };


  const handleComponentClick = (componentId) => {
    const ref = componentRefs.current[componentId];
    if (ref) {
      
      const offsetConfig = {
        breakfast: 130,    
        dairy: 130,
        bakry: 130,
        cachapes: 130,
        colddrinks: 130,
        masalas: 130,
        meat: 130,
        rashan: 130,
        vegetables: 150,   
        feature: 80,
        journey: 80,
        reviewa: 80
      };
      
      const offset = offsetConfig[componentId] || 80;
      
      const elementTop = ref.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementTop - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

 
  const setComponentRef = (id, element) => {
    if (element) {
      componentRefs.current[id] = element;
    }
  };

  return (
    <BrowserRouter>
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout} />
      

      <Sidebar onComponentClick={handleComponentClick} />

      <Routes>
        <Route
          path="/login"
          element={<Login onLogin={handleLogin} />}/>

        <Route
          path="/"
          element={
            <div className="relative">
             
              <div ref={(el) => setComponentRef("hero", el)}>
                <Hero />
              </div>

              <div ref={(el) => setComponentRef("breakfast", el)}>
                <Breakefast searchTerm={searchTerm} />
              </div>
              
              <div ref={(el) => setComponentRef("dairy", el)}>
                <Dairy searchTerm={searchTerm} />
              </div>
              
              <div ref={(el) => setComponentRef("bakry", el)}>
                <Bakry searchTerm={searchTerm} />
              </div>
              
              <div ref={(el) => setComponentRef("cachapes", el)}>
                <Cachapes searchTerm={searchTerm} />
              </div>
              
              <div ref={(el) => setComponentRef("colddrinks", el)}>
                <Colddrinks searchTerm={searchTerm} />
              </div>
              
              <div ref={(el) => setComponentRef("masalas", el)}>
                <Masalas searchTerm={searchTerm} />
              </div>
              
              <div ref={(el) => setComponentRef("meat", el)}>
                <Meat searchTerm={searchTerm} />
              </div>
              
              <div ref={(el) => setComponentRef("rashan", el)}>
                <Rashan searchTerm={searchTerm} />
              </div>
              
              <div ref={(el) => setComponentRef("vegetables", el)}>
                <Vegetables searchTerm={searchTerm} />
              </div>
              
              <div ref={(el) => setComponentRef("feature", el)}>
                <Feature />
              </div>
              
              <div ref={(el) => setComponentRef("journey", el)}>
                <Journey />
              </div>
              
              <div ref={(el) => setComponentRef("reviewa", el)}>
                <Reviewa />
              </div>
            </div>
          }
        />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;





// const App = () => {
//   const [orderPopup, setOrderPopup] = React.useState(false);

//   const handleOrderPopup = () => {
//     setOrderPopup(!orderPopup);
//   };
//   React.useEffect(() => {
//     AOS.init({
//       offset: 100,
//       duration: 800,
//       easing: "ease-in-sine",
//       delay: 100,
//     });
//     AOS.refresh();
//   }, []);

//   return (
//     <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
//       <Navbar handleOrderPopup={handleOrderPopup} />
//       <Hero handleOrderPopup={handleOrderPopup} />
//       <Products />
//       <TopProducts handleOrderPopup={handleOrderPopup} />
//       <Banner />
//       <Subscribe />
//       <Products />
//       <Testimonials />
//       <Footer />
//       <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
//     </div>
//   );
// };

// export default App;


import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AOS from "aos";

import LoginPage from "./components/Pages/LoginPage.jsx";
import HomePage from "./components/Pages/HomePage.jsx";
import MenWearPage from "./components/Pages/MensWearPage.jsx";
import WomenWearPage from "./components/Pages/WomenWearPage.jsx";
import KidsWearPage from "./components/Pages/KidsWearPage.jsx";
import ElecttronicsPage from "./components/Pages/ElectronicsPage.jsx";
import CartPage from "./components/cart/cartPage.jsx";
import { CartProvider } from "./components/context/CartContext";
import Success from "./components/checkout/success.jsx";
import Cancel from "./components/checkout/cancel.jsx";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (

    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
      <CartProvider>
        <Routes>
          {/* LOGIN */}
          <Route
            path="/login"
            element={
              isLoggedIn ? (
                <Navigate to="/home" />
              ) : (
                <LoginPage onLogin={() => setIsLoggedIn(true)} />
              )
            }
          />

          {/* HOME */}
          <Route
            path="/home"
            element={isLoggedIn ? <HomePage /> : <Navigate to="/login" />}
          />

          {/* CATEGORY PAGES */}
          <Route
            path="/men"
            element={isLoggedIn ? <MenWearPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/women"
            element={isLoggedIn ? <WomenWearPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/kids"
            element={isLoggedIn ? <KidsWearPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/electronics"
            element={isLoggedIn ? <ElecttronicsPage /> : <Navigate to="/login" />}
          />

          {/* CART / CHECKOUT PAGE */}
          <Route
            path="/cart"
            element={isLoggedIn ? <CartPage /> : <Navigate to="/login" />}
          />

          {/* DEFAULT / REDIRECT */}
          <Route path="*" element={<Navigate to="/login" />} />
          <Route path="/success" element={<Success />} />
          <Route path="/cancel" element={<Cancel />} />

        </Routes>
      </CartProvider>

    </div>

  );
};

export default App;

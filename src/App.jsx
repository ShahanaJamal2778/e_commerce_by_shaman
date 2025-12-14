import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Products from "./components/Products/Products";
import AOS from "aos";
import "aos/dist/aos.css";
import TopProducts from "./components/TopProducts/TopProducts";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Popup from "./components/Popup/Popup";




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


import { Routes, Route } from "react-router-dom";
// import SignupPage from "./components/SignupPage";
import LoginPage from "./components/Loginpage.jsx";
import MenWearPage from "./components/Pages/MensWearPage.jsx";
import ElecttronicsPage  from "./components/Pages/ElectronicsPage.jsx";
import KidsWearPage  from "./components/Pages/KidsWearPage.jsx";
import WomenWearPage  from "./components/Pages/WomenWearPage.jsx";
// import HomePage  from "./components/Pages/HomePage.jsx";

const App = () => {
  const [orderPopup, setOrderPopup] = React.useState(false);

  const handleOrderPopup = () => setOrderPopup(!orderPopup);

  React.useEffect(() => {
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

      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <Navbar handleOrderPopup={handleOrderPopup} />
              <Hero handleOrderPopup={handleOrderPopup} />
              <Products />
              <TopProducts handleOrderPopup={handleOrderPopup} />
              <Banner />
              <Subscribe />
              <Products />
              <Testimonials />
              <Footer />
              <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
            </>
          }
        />

        {/* AUTH PAGES */}
        {/* <Route path="/signup" element={<SignupPage />} /> */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/men" element={<MenWearPage />} />
         {/* {/* <Route path="/" element={<HomePage/>} /> */}
  <Route path="/women" element={<WomenWearPage/>} /> 
  <Route path="/kids" element={<KidsWearPage/>} /> 
 
  // <Route path="/electronics" element={<ElecttronicsPage />} /> 

      </Routes>

    </div>
  );
};

export default App;

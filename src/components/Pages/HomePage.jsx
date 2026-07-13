// import React from 'react'

// import Hero from "../Hero/Hero";
// import Products from "../Products/Products";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import TopProducts from "../TopProducts/TopProducts";
// import Banner from "../Banner/Banner";
// import Navbar from "../Navbar/Navbar";
// import Footer from "../Footer/Footer";
// import Subscribe from "../Subscribe/Subscribe"
// import Testimonials from "../Testimonials/Testimonials"
// import Popup from "../Popup/Popup";
// import FAQ from "../FAQ/FAQ";
// import useState from "react";

// function HomePage() {
//     const [orderPopup, setOrderPopup] = React.useState(false);
    
//       const handleOrderPopup = () => setOrderPopup(!orderPopup);
    
//       React.useEffect(() => {
//         AOS.init({
//           offset: 100,
//           duration: 800,
//           easing: "ease-in-sine",
//           delay: 100,
//         });
//         AOS.refresh();
//       }, []);
    
//   return (
//     <div>
//  <Navbar handleOrderPopup={handleOrderPopup} />
//               <Hero handleOrderPopup={handleOrderPopup} />
//               <Products />
//               <TopProducts handleOrderPopup={handleOrderPopup} />
//               <Banner />
//               <Subscribe />
//               <Products />
//               <Testimonials />
//               <Footer />
//               <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />

      
//     </div>
//   )
// }

// export default HomePage
import React from "react";
import Hero from "../Hero/Hero";
import Products from "../Products/Products";
import AOS from "aos";
import "aos/dist/aos.css";
import TopProducts from "../TopProducts/TopProducts";
import Banner from "../Banner/Banner";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import Subscribe from "../Subscribe/Subscribe";
import Testimonials from "../Testimonials/Testimonials";
import Popup from "../Popup/Popup";
import FAQ from "../FAQ/FAQ";

function HomePage() {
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
    <div>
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
    </div>
  );
}

export default HomePage;
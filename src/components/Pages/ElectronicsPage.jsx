
import React from "react";
import Navbar from "../Navbar/Navbar";
import ElectronicsHero from "../Hero/ElectronicsHero";
import Products from "../Products/Products";
import Footer from "../Footer/Footer";
import Subscribe from "../Subscribe/Subscribe";
import Popup from "../Popup/Popup";
import FAQ from "../FAQ/FAQ";
import BannerSection from "../Banner/BannerSection";
import Testimonials from "../Testimonials/Testimonials"

import TopSellingProducts from "../TopProducts/TopSellingProducts";
import ProductsSection from "../Products/ProductsSection";
export default function ElectronicsPage() {
  const [orderPopup, setOrderPopup] = React.useState(false);
const electronicsFAQs = [
  {
    question: "Do electronics come with a warranty?",
    answer: "Yes, all electronics come with a manufacturer’s warranty, typically ranging from 6 months to 2 years depending on the product."
  },
  {
    question: "What is your return policy for electronics?",
    answer: "Electronics can be returned within 14 days if unopened or defective. Opened items may be eligible for exchange or repair based on the manufacturer’s terms."
  },
  {
    question: "Do you offer installation services for electronics?",
    answer: "For certain products like TVs and home appliances, we provide optional installation services. You can select this service at checkout."
  },
  {
    question: "Are all electronic products genuine?",
    answer: "Yes, we guarantee 100% genuine products sourced directly from manufacturers or authorized distributors."
  },
  {
    question: "Do you offer extended warranties?",
    answer: "Yes, extended warranty plans are available for many products. You can purchase them during checkout or within 30 days of purchase."
  },
  {
    question: "How can I get technical support?",
    answer: "You can contact our customer support for technical assistance. Some products also include dedicated manufacturer support for troubleshooting."
  },
];
const myProducts = [
 
  {
    id: 1,
     img: "",
    title: "Casual Wear",
    description: "Comfortable and stylish casual wear for everyday use.",
    rating: 4.8,
    price: 25, // required
  color: "Red", // optional
  },
  {
    id: 2,
    img: "",
    title: "Printed Shirt",
    description: "Elegant headphones for all occasions.",
    rating: 4.6,
    price: 25, // required
 
  color: "Red", // optional
  },
  {
    id: 3,
     img: "",
    title: "Women Shirt",
    description: "Stylish mobile with modern design for all occasions.",
    rating: 4.9,
    price: 25, // required
 
  color: "Red", // optional
  },
];


const electronicsProducts = [
  {
    id: 1,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrMX4dBlfk-9YGGxPmcE3lkyuHMdSCnGgbqg&s",
    title: "Wireless Headphones",
    rating: 4.6,
    color: "Black",
    aosDelay: "0",

    price: 25, // required
  
  },
  {
    id: 2,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSQjn2whkWb6_i7vl2Eh4AFbCz7nyCsBsUrw&s",
    title: "Bluetooth Speaker",
    rating: 4.4,
    color: "Gray",
    aosDelay: "200",
    price: 25, // required
  
  },
  {
    id: 3,
    img: "https://propakistani.pk/price/wp-content/uploads/2020/05/apple-ipad-11-pro-2020-01.jpg",
    title: "iPad Pro",
    rating: 4.8,
    color: "Silver",
    aosDelay: "400",
    price: 25, // required
 
  },
  {
    id: 4,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSjB_8WJ_IAL876wkEQ8f1maXq1_t2tvSUmw&s",
    title: "Smartwatch",
    rating: 4.5,
    color: "Black",
    aosDelay: "600",
    price: 25, // required
  
  },
];

  return (
    <>
      <Navbar handleOrderPopup={() => setOrderPopup(!orderPopup)} />
      < ElectronicsHero handleOrderPopup={() => setOrderPopup(!orderPopup)} />
 <ProductsSection
  subtitle="Best Gadgets"
  title="Electronics"
  description="Latest electronic products with modern technology."
  products={electronicsProducts}
/>
 <TopSellingProducts
      subtitle="Hot Deals Just for You"
      title="Top Selling Items"
      description="Discover our most popular products trending now."
      products={myProducts}
      buttonGradient="from-cyan-500 to-blue-600"
    />

<BannerSection
      title="Winter Sale upto 50% Off"
      image="https://www.powersystemsdesign.com/images/articles/1709826104-R%20(1).jpeg"
    />


    <Subscribe />

      {/* <Products category="men" /> */}
       <h1 className="text-3xl font-bold mb-6 ml-11 justify-content">Electronics 's FAQ</h1>
            <FAQ faqs={electronicsFAQs} />
          
      
<ProductsSection
  subtitle="Best Gadgets"
  title="Electronics"
  description="Latest electronic products with modern technology."
  products={electronicsProducts}
/>

      
      <Footer />

      <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
    </>
  );
}

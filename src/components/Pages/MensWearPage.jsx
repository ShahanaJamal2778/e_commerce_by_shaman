
import React from "react";
import Navbar from "../Navbar/Navbar";
import MenHero from "../Hero/MenHero";
import Products from "../Products/Products";
import Footer from "../Footer/Footer";
import Subscribe from "../Subscribe/Subscribe";
import Popup from "../Popup/Popup";
import FAQ from "../FAQ/FAQ";
import Img1 from "../../assets/men/men5.png";
import Img2 from "../../assets/men/men2.png";
import Img3 from "../../assets/men/men3.png";
import Img4 from "../../assets/men/men4.png";
import ProductsSection from "../Products/ProductsSection";
import TopSellingProducts from "../TopProducts/TopSellingProducts";
import BannerSection from "../Banner/BannerSection";
import Testimonials from "../Testimonials/Testimonials"

export default function MenWearPage() {
  const [orderPopup, setOrderPopup] = React.useState(false);
const menFAQs = [
    {
      question: "What sizes do you offer for men?",
      answer: "We offer sizes from S to XXL for men."
    },
    {
      question: "Do you offer free shipping?",
      answer: "Yes, we offer free shipping on orders over $50."
    },
    {
      question: "Can I return an item?",
      answer: "Yes, returns are accepted within 30 days of purchase."
    },
    {
      question: "Are your clothes ethically made?",
      answer: "Yes, all our clothes are ethically sourced and manufactured."
    }
  ];
const myProducts = [
 
  {
    id: 1,
     img: "",
    title: "Casual Wear",
    description: "Comfortable and stylish casual wear for everyday use.",
    rating: 4.8,
     price: 25, // required
  color: "Red",
  },
  {
    id: 2,
    img: "",
    title: "Printed Shirt",
    description: "Elegant printed shirts for all occasions.",
    rating: 4.6,
     price: 25, // required
  color: "Red",
  },
  {
    id: 3,
     img: "",
    title: "Women Shirt",
    description: "Stylish women shirts with modern design.",
    rating: 4.9,
     price: 25, // required
  color: "Red",
  },
];



// const menProducts = [
//   {
//     id: 1,
//     img: Img1,
//     title: "Men Formal",
//     rating: 5.0,
//     color: "Black",
//     aosDelay: "0",
//   },
//   {
//     id: 2,
//     img: Img2,
//     title: "Men Casual",
//     rating: 4.6,
//     color: "Blue",
//     aosDelay: "200",
//   },
//   {
//     id: 3,
//     img: Img3,
//     title: "Men Jacket",
//     rating: 4.7,
//     color: "Brown",
//     aosDelay: "400",
//   },
//   {
//     id: 4,
//     img: Img4,
//     title: "Printed T-Shirt",
//     rating: 4.4,
//     color: "Gray",
//     aosDelay: "600",
//   },
// ];




const menProducts = [
  {
    id: 1,
    img: "https://i.pinimg.com/236x/de/ef/03/deef03bc1bf7d948219db18851eeda8d.jpg",
    title: "Casual Streetwear",
    rating: 4.8,
    color: "Black",
    aosDelay: "0",
    price: 26, 
    
  },
  {
    id: 2,
    img: "https://i.pinimg.com/736x/39/71/cb/3971cb2d2a0857c9b993fdcf6bc18ac7.jpg",
    title: "Denim Jacket",
    rating: 4.6,
    color: "Blue",
    aosDelay: "200",
    price: 26, 
  },
  {
    id: 3,
    img: "https://i.pinimg.com/236x/93/ce/e9/93cee966806ee0da8da52876c696d8ed.jpg",
    title: "Slim Fit Outfit",
    rating: 4.7,
    color: "Grey",
    aosDelay: "400",
    price: 26, 
  },
  {
    id: 4,
    img: "https://i.pinimg.com/474x/13/75/08/137508a064ca956dd37b86e8e50530f9.jpg",
    title: "Urban Fashion",
    rating: 4.5,
    color: "Olive",
    aosDelay: "600",
    price: 26, 
  },
];



  return (
    <>
      <Navbar handleOrderPopup={() => setOrderPopup(!orderPopup)} />
      <MenHero handleOrderPopup={() => setOrderPopup(!orderPopup)} />
  <ProductsSection
      subtitle="Top Picks for Men"
      title="Men Collection"
      description="Stylish, comfortable and modern fashion for men."
      products={menProducts}
    />
      {/* <Products category="men" /> */}

 <TopSellingProducts
      subtitle="Hot Deals Just for You"
      title="Top Selling Items"
      description="Discover our most popular products trending now."
      products={myProducts}
      buttonGradient="from-slate-900 to-gray-700
"
    />

    
    <BannerSection
      title="Winter Sale upto 50% Off"
      image="https://lh4.googleusercontent.com/proxy/3sose5Gy0Bxjdk-ySDcMjNsc9gippniwIzv5-RKk5rBYhvPDphZi-BuyM6bBBSGfc3tGrhzsm4nBicmT2qna5Gg8t3JvRluuiWJGtORH3obfLofik4aixl_crfnAdRmINtS-jB7BzC4oMWhdY4MoaOw" />
      <Subscribe />
      
     
      <h1 className="text-3xl font-bold mb-6 ml-11 justify-content">Men 's FAQ</h1>
      <FAQ faqs={menFAQs} />
      <ProductsSection
      subtitle="Top Picks for Men"
      title="Men Collection"
      description="Stylish, comfortable and modern fashion for men."
      products={menProducts}
    />



      <Footer />

      <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
    </>
  );
}

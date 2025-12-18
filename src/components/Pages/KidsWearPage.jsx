
import React from "react";
import Navbar from "../Navbar/Navbar";
import KidsHero from "../Hero/KidsHero";
import Products from "../Products/Products";
import Footer from "../Footer/Footer";
import Subscribe from "../Subscribe/Subscribe"
import Popup from "../Popup/Popup";
import FAQ from "../FAQ/FAQ";
import TopSellingProducts from "../TopProducts/TopSellingProducts";
import ProductsSection from "../Products/ProductsSection";
import BannerSection from "../Banner/BannerSection";
import Testimonials from "../Testimonials/Testimonials"
export default function KidsWearPage() {
  const [orderPopup, setOrderPopup] = React.useState(false);
   const kidsFAQs = [
  {
    question: "What age groups are your kids' clothes suitable for?",
    answer: "Our kids' collection is designed for ages 0 to 12 years, with sizes clearly labeled for infants, toddlers, and older children."
  },
  {
    question: "Are the materials used safe for children?",
    answer: "Yes, all fabrics are soft, breathable, and free from harmful chemicals, ensuring comfort and safety for your child’s delicate skin."
  },
  {
    question: "Do you offer school uniforms?",
    answer: "Yes, we have a wide range of school uniforms in various sizes and colors as per school guidelines. Check your school’s collection in our Kids section."
  },
  {
    question: "Can I return or exchange kids' items?",
    answer: "Absolutely! Returns and exchanges are accepted within 30 days of purchase. Items should be unused, with tags intact."
  },
  {
    question: "Do you offer gift wrapping for kids’ items?",
    answer: "Yes, we provide complimentary gift wrapping for selected items. You can select this option at checkout."
  },
  {
    question: "How should I care for kids' clothes?",
    answer: "We recommend gentle machine wash or hand wash with mild detergent, and to avoid bleach to maintain colors and fabric softness."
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
  color: "Red",
  },
  {
    id: 2,
    img: "",
    title: "Printed Shirt",
    description: "Elegant printed shirts for all occasions.",
    rating: 4.6,
     price: 27, // required
  color: "Red",
  },
  {
    id: 3,
     img: "",
    title: "Women Shirt",
    description: "Stylish women shirts with modern design.",
    rating: 4.9,
     price: 234, // required
  color: "Red",
  },
];


const kidsProducts = [
  {
    id: 1,
    img: "https://www.honeypiekids.com/cdn/shop/articles/discover-the-latest-fall-trends-in-kids-fashion-577426.jpg?v=1725892380",
    title: "Fall Fashion Set",
    rating: 4.9,
    color: "Multi Color",
    aosDelay: "0",
     price: 25, // required
 
  },
  {
    id: 2,
    img: "https://ae01.alicdn.com/kf/Sb46a6f66cfc64a51b0c307a7c496cc5dZ.jpg",
    title: "Cute Kids Outfit",
    rating: 4.7,
    color: "Pastel",
    aosDelay: "200",
     price: 25, // required
  },
  {
    id: 3,
    img: "https://image.made-in-china.com/202f0j00mKdTkJEtpAbw/Nice-Baby-Clothes-Red-Little-Girl-Dress-9177-.webp",
    title: "Red Party Dress",
    rating: 4.8,
    color: "Red",
    aosDelay: "400",
     price: 25, // required
  },
  {
    id: 4,
    img: "https://i.pinimg.com/236x/97/f6/be/97f6be944183c704e983fd34292b2935.jpg",
    title: "Casual Kids Wear",
    rating: 4.6,
    color: "Soft Blue",
    aosDelay: "600",
     price: 25, // required
  },
];


  return (
    <>
      <Navbar handleOrderPopup={() => setOrderPopup(!orderPopup)} />
      <KidsHero handleOrderPopup={() => setOrderPopup(!orderPopup)} />

<ProductsSection
      subtitle="Cute & Comfortable"
      title="Kids Collection"
      description="Adorable, soft and stylish outfits for kids of all ages."
      products={kidsProducts}
    />
 <TopSellingProducts
      subtitle="Hot Deals Just for You"
      title="Top Selling Items"
      description="Discover our most popular products trending now."
      products={myProducts}
      buttonGradient="from-yellow-400 to-pink-400
"
    />


    <BannerSection
      title="Winter Sale upto 50% Off"
      image="https://thumbs.dreamstime.com/b/kids-shopping-smiling-little-girl-bags-gifts-happy-child-holds-lot-sale-holidays-concept-105009088.jpg"
    />
 <Subscribe />
      {/* <Products category="men" /> */}
 <h1 className="text-3xl font-bold mb-6 ml-11 justify-content">Kid 's FAQ</h1>
      <FAQ faqs={kidsFAQs} />
    
<ProductsSection
      subtitle="Cute & Comfortable"
      title="Kids Collection"
      description="Adorable, soft and stylish outfits for kids of all ages."
      products={kidsProducts}
    />
      


      <Footer />

      <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
    </>
  );
}

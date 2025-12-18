




import ProductsSection from "../Products/ProductsSection";
import Img1 from "../../assets/hero/wo_shop.png";

import Navbar from "../Navbar/Navbar";
import WomenHero from "../Hero/WomenHero";
import TopSellingProducts from "../TopProducts/TopSellingProducts";
import Footer from "../Footer/Footer";
import Subscribe from "../Subscribe/Subscribe";
import Popup from "../Popup/Popup";
import FAQ from "../FAQ/FAQ";
import BannerSection from "../Banner/BannerSection";
import Testimonials from "../Testimonials/Testimonials"
import React from 'react'

function WomenWearPage() {
  const [orderPopup, setOrderPopup] = React.useState(false);








const womenProducts = [
  {
    id: 1,
    img: "https://media-cldnry.s-nbcnews.com/image/upload/t_fit-760w,f_auto,q_auto:best/rockcms/2023-09/230913-SANYFW-Svarini-2-se-209p-c6b618.jpg",
    title: "Elegant Outfit",
    rating: 4.8,
    color: "Black",
    aosDelay: "0",
     price: 24, 
  },
  {
    id: 2,
    img: "https://i.pinimg.com/736x/61/6c/47/616c4786e13baf2843a02d9e2187bdea.jpg",
    title: "Stylish Dress",
    rating: 4.7,
    color: "Blue",
    aosDelay: "200",
     price: 28, 
  },
  {
    id: 3,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEceGoR-lZVZO6GfFe9UoLJAb3OkgflZtaUQ&s",
    title: "Casual Fashion",
    rating: 4.5,
    color: "Grey",
    aosDelay: "400",
     price: 26, 
  },
  {
    id: 4,
    img: "https://png.pngtree.com/thumb_back/fh260/background/20240722/pngtree-portrait-of-a-young-businesswoman-in-formal-outfit-looking-at-the-photo-image_16084289.jpg",
    title: "Formal Look",
    rating: 4.9,
    color: "White",
    aosDelay: "600",
    price: 26, 
  },
];

  const womenFAQs = [
  {
    question: "What sizes are available in women's clothing?",
    answer: "We offer sizes from XS to XXL in most categories. Check the size guide on each product page for detailed measurements."
  },
  {
    question: "Do you offer international shipping for women’s clothing?",
    answer: "Yes, we ship to select international locations. Shipping fees and delivery times vary depending on the destination."
  },
  {
    question: "Are the fabrics used in your clothes sustainable?",
    answer: "We are committed to sustainability. Many of our fabrics are eco-friendly, organic, or recycled materials, and this is mentioned in the product description."
  },
  {
    question: "How do I return or exchange women's clothing?",
    answer: "Returns and exchanges are accepted within 30 days. The product must be unworn, with original tags intact. Some sale items may have different policies."
  },
  {
    question: "Do you offer style advice or size recommendations?",
    answer: "Yes! Our customer support team can help you with sizing and styling tips. You can also check product reviews for real customer feedback."
  },
  {
    question: "Can I track my order?",
    answer: "Yes, once your order is shipped, you will receive a tracking link via email or SMS to monitor your delivery."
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
     price: 325, // required
  color: "Red",
  },
  {
    id: 3,
     img: "",
    title: "Women Shirt",
    description: "Stylish women shirts with modern design.",
    rating: 4.9,
     price: 2, // required
  color: "Red",
  },
];


  return (


    <div>
     <Navbar handleOrderPopup={() => setOrderPopup(!orderPopup)} />
      < WomenHero handleOrderPopup={() => setOrderPopup(!orderPopup)} />
 <ProductsSection
      subtitle="Top Selling Products for You"
      title="Women Collection"
      description="Trendy, elegant and comfortable fashion for women."
      products={womenProducts}
    />

 <TopSellingProducts
      subtitle="Hot Deals Just for You"
      title="Top Selling Items"
      description="Discover our most popular products trending now."
      products={myProducts}
      buttonGradient="from-purple-500 to-pink-500"
    />

 <BannerSection
      title="Winter Sale upto 50% Off"
      image={Img1}
/>
    <Subscribe />

      {/* <Products category="men" /> */}
       <h1 className="text-3xl font-bold mb-6 ml-11 justify-content">Electronics 's FAQ</h1>
            <FAQ faqs={womenFAQs} />
          
      
<ProductsSection
      subtitle="Top Selling Products for You"
      title="Women Collection"
      description="Trendy, elegant and comfortable fashion for women."
      products={womenProducts}
    />
      
      <Footer />

      <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
    </div>
  )
}

export default WomenWearPage

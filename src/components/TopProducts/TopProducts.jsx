// import React from "react";
// import Img1 from "../../assets/shirt/shirt.png";
// import Img2 from "../../assets/shirt/shirt2.png";
// import Img3 from "../../assets/shirt/shirt3.png";
// import { FaStar } from "react-icons/fa";

// const ProductsData = [
//   {
//     id: 1,
//     img: Img1,
//     title: "Casual Wear",
//     description:
//       "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//   },
//   {
//     id: 2,
//     img: Img2,
//     title: "Printed shirt",
//     description:
//       "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//   },
//   {
//     id: 3,
//     img: Img3,
//     title: "Women shirt",
//     description:
//       "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//   },
// ];
// const TopProducts = ({ handleOrderPopup }) => {
//   return (
//     <div>
//       <div className="container">
//         {/* Header section */}
//         <div className="text-left mb-24">
//           <p data-aos="fade-up" className="text-sm text-primary">
//             Top Rated Products for you
//           </p>
//           <h1 data-aos="fade-up" className="text-3xl font-bold">
//             Best Products
//           </h1>
//           <p data-aos="fade-up" className="text-xs text-gray-400">
//             Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit
//             asperiores modi Sit asperiores modi
//           </p>
//         </div>
//         {/* Body section */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center">
//           {ProductsData.map((data) => (
//             <div
//               data-aos="zoom-in"
//               className="rounded-2xl bg-white dark:bg-gray-800 hover:bg-black/80 dark:hover:bg-primary hover:text-white relative shadow-xl duration-300 group max-w-[300px]"
//             >
//               {/* image section */}
//               <div className="h-[100px]">
//                 <img
//                   src={data.img}
//                   alt=""
//                   className="max-w-[140px] block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md"
//                 />
//               </div>
//               {/* details section */}
//               <div className="p-4 text-center">
//                 {/* star rating */}
//                 <div className="w-full flex items-center justify-center gap-1">
//                   <FaStar className="text-yellow-500" />
//                   <FaStar className="text-yellow-500" />
//                   <FaStar className="text-yellow-500" />
//                   <FaStar className="text-yellow-500" />
//                 </div>
//                 <h1 className="text-xl font-bold">{data.title}</h1>
//                 <p className="text-gray-500 group-hover:text-white duration-300 text-sm line-clamp-2">
//                   {data.description}
//                 </p>
//                 <button
//                   className="bg-primary hover:scale-105 duration-300 text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white group-hover:text-primary"
//                   onClick={handleOrderPopup}
//                 >
//                   Order Now
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TopProducts;



// import React from "react";
// import Card from "../cards/Card";
// import Img1 from "../../assets/shirt/shirt.png";
// import Img2 from "../../assets/shirt/shirt2.png";
// import Img3 from "../../assets/shirt/shirt3.png";

// const ProductsData = [
//   {
//     id: 1,
//     img: Img1,
//     title: "Casual Wear",
//     description:
//       "Comfortable and stylish casual wear for everyday use.",
//   },
//   {
//     id: 2,
//     img: Img2,
//     title: "Printed Shirt",
//     description:
//       "Elegant printed shirts for all occasions with premium fabric.",
//   },
//   {
//     id: 3,
//     img: Img3,
//     title: "Women Shirt",
//     description:
//       "Stylish women shirts with perfect fit and modern design.",
//   },
// ];

// const TopProducts = ({ onOrder }) => {
//   return (
//     <div className="py-12">
//       <div className="container">
//         {/* Header */}
//         <div className="mb-12 text-left">
//           <p className="text-sm text-[#EF7159] mb-1">Top Rated Products for You</p>
//           <h1 className="text-3xl font-bold mb-2">Best Products</h1>
//           <p className="text-gray-400 text-sm">
//             Explore our top-rated products loved by customers.
//           </p>
//         </div>

//         {/* Product Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-items-center">
//           {ProductsData.map((product) => (
//             <Card
//               key={product.id}
//               img={product.img}
//               title={product.title}
//               description={product.description}
//               onOrder={onOrder}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TopProducts;


import React, { useState } from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { useCart } from "../context/CartContext"; // import cart context
import DefaultImg1 from "../../assets/shirt/shirt.png";
import DefaultImg2 from "../../assets/shirt/shirt2.png";
import DefaultImg3 from "../../assets/shirt/shirt3.png";

const renderStars = (rating) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  for (let i = 0; i < fullStars; i++)
    stars.push(<FaStar key={"full" + i} className="text-yellow-400 dark:text-yellow-300" />);
  if (halfStar)
    stars.push(<FaStarHalfAlt key="half" className="text-yellow-400 dark:text-yellow-300" />);
  for (let i = 0; i < emptyStars; i++)
    stars.push(<FaRegStar key={"empty" + i} className="text-yellow-400 dark:text-yellow-300" />);

  return stars;
};

const TopProductsSection = ({
  subtitle = "Top Rated Products",
  title = "Best Products",
  description = "Explore our top-rated products loved by customers.",
  products = [],
  buttonGradient = "from-[#EF7159] to-[#F08A5D]",
}) => {
  const { addToCart } = useCart();
  const [selectedSizes, setSelectedSizes] = useState({});
  const defaultImages = [DefaultImg1, DefaultImg2, DefaultImg3];

  const handleSizeChange = (id, size) => {
    setSelectedSizes({ ...selectedSizes, [id]: size });
  };

  const handleAddToCart = (product) => {
    const size = selectedSizes[product.id] || "M";
    addToCart({ ...product, size });
    alert(`${product.title} added to cart!`);
  };

  return (
    <div className="py-12">
      <div className="container">
        {/* Header */}
        <div className="mb-12 text-left max-w-[600px]">
          <p data-aos="fade-up" className="text-sm text-[#EF7159] dark:text-orange-400 mb-1">{subtitle}</p>
          <h1 data-aos="fade-up" className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">{title}</h1>
          <p data-aos="fade-up" className="text-gray-400 dark:text-gray-500 text-sm">{description}</p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7 justify-items-center">
          {products.map((product, index) => (
            <div
              key={product.id || index}
              data-aos="fade-up"
              data-aos-delay={product.aosDelay || "0"}
              className="bg-white dark:bg-[#121212] rounded-2xl shadow-lg dark:shadow-none hover:shadow-2xl dark:hover:shadow-[0_0_30px_rgba(239,113,89,0.25)] transition-all duration-300 max-w-[260px] w-[400px] h-[500px] cursor-pointer border border-transparent dark:border-gray-800 relative"
            >
              {/* Image with overlay Add to Cart */}
              <div className="w-full h-[260px] overflow-hidden rounded-xl relative group">
                <img
                  src={product.img || defaultImages[index % defaultImages.length]}
                  alt={product.title}
                  className={`py-10 px-0 w-full h-full object-cover hover:scale-105 transition-transform duration-300 bg-gradient-to-r ${buttonGradient}`}
                />
                {/* Overlay button on hover */}
                <button
                  onClick={() => handleAddToCart(product)}
                  className={`absolute inset-0 m-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-6 py-2 rounded-full font-medium text-white bg-gradient-to-r ${buttonGradient}`}
                >
                  Add to Cart
                </button>
              </div>

              {/* Content */}
              <div className="space-y-2 p-5 mt-0 text-center">
                <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100">{product.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{product.description}</p>
                <div className="flex items-center gap-1 justify-center">{renderStars(product.rating || 0)}</div>

                {/* Size selector */}
                <select
                  value={selectedSizes[product.id] || "M"}
                  onChange={(e) => handleSizeChange(product.id, e.target.value)}
                  className="border rounded p-1 mt-2 w-full text-sm"
                >
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopProductsSection;

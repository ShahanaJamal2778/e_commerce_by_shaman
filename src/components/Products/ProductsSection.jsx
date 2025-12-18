// import React from "react";
// import { FaStar } from "react-icons/fa6";

// const ProductsSection = ({
//   subtitle,
//   title,
//   description,
//   products,
// }) => {
//   return (
//     <div className="py-12 bg-transparent">
//       <div className="container">
//         {/* Header section */}
//         <div className="mb-12 text-left max-w-[600px]">
//           <p
//             data-aos="fade-up"
//             className="text-sm text-[#EF7159] dark:text-orange-400 mb-1"
//           >
//             {subtitle}
//           </p>
//           <h1
//             data-aos="fade-up"
//             className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2"
//           >
//             {title}
//           </h1>
//           <p
//             data-aos="fade-up"
//             className="text-gray-400 dark:text-gray-500 text-sm"
//           >
//             {description}
//           </p>
//         </div>

//         {/* Products Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 justify-items-center">
//           {products.map((item) => (
//             <div
//               key={item.id}
//               data-aos="fade-up"
//               data-aos-delay={item.aosDelay}
//               className="
//                 bg-white dark:bg-[#121212]
//                 rounded-2xl
//                 shadow-lg dark:shadow-none
//                 hover:shadow-2xl dark:hover:shadow-[0_0_30px_rgba(239,113,89,0.25)]
//                 transition-all duration-300
//                 p-4 max-w-[260px] w-[240px]
//                 cursor-pointer
//                 border border-transparent dark:border-gray-800
//               "
//             >
//               {/* Image */}
//               <div className="w-full h-[260px] overflow-hidden rounded-xl mb-4">
//                 <img
//                   src={item.img}
//                   alt={item.title}
//                   className="
//                     w-full h-full object-cover
//                     hover:scale-105
//                     transition-transform duration-300
//                   "
//                 />
//               </div>

//               {/* Content */}
//               <div className="space-y-1">
//                 <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100">
//                   {item.title}
//                 </h3>
//                 <p className="text-sm text-gray-500 dark:text-gray-400">
//                   {item.color}
//                 </p>
//                 <div className="flex items-center gap-1">
//                   <FaStar className="text-yellow-400 dark:text-yellow-300" />
//                   <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
//                     {item.rating}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Gradient View All Button */}
//         <div className="flex justify-center mt-14">
//           <button
//             className="
//               px-8 py-3 rounded-full font-medium text-white
//               bg-gradient-to-r from-[#EF7159] to-[#F08A5D]
//               dark:from-orange-500 dark:to-pink-500
//               hover:scale-105
//               hover:shadow-lg dark:hover:shadow-[0_0_25px_rgba(255,140,90,0.6)]
//               transition-all duration-300
//             "
//           >
//             View All
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductsSection;






import React, { useState } from "react";
import { FaStar } from "react-icons/fa6";
import { useCart } from "../context/CartContext"; // Cart context
import { useNavigate } from "react-router-dom";




const ProductsSection = ({ subtitle, title, description, products }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [selectedSizes, setSelectedSizes] = useState({});
  const [selectedQuantities, setSelectedQuantities] = useState({});

  const handleSizeChange = (id, size) => {
    setSelectedSizes({ ...selectedSizes, [id]: size });
  };

  const handleQuantityChange = (id, qty) => {
    setSelectedQuantities({ ...selectedQuantities, [id]: qty });
  };

 const handleAddToCart = (product) => {
  const size = selectedSizes[product.id] || "M";
  const quantity = selectedQuantities[product.id] || 1;

  addToCart(product, size, quantity);

  alert(`${product.title} added to cart!`);
  navigate("/cart");
};

  return (
    <div className="py-12 bg-transparent">
      <div className="container">
        {/* Header section */}
        <div className="mb-12 text-left max-w-[600px]">
          <p data-aos="fade-up" className="text-sm text-[#EF7159] dark:text-orange-400 mb-1">{subtitle}</p>
          <h1 data-aos="fade-up" className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">{title}</h1>
          <p data-aos="fade-up" className="text-gray-400 dark:text-gray-500 text-sm">{description}</p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 justify-items-center">
          {products.map((item) => (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={item.aosDelay}
              className="bg-white dark:bg-[#121212] rounded-2xl shadow-lg dark:shadow-none hover:shadow-2xl dark:hover:shadow-[0_0_30px_rgba(239,113,89,0.25)] transition-all duration-300 p-4 max-w-[260px] w-[240px] cursor-pointer border border-transparent dark:border-gray-800"
            >
              {/* Image with hover add-to-cart */}
              <div
                className="w-full h-[260px] overflow-hidden rounded-xl mb-4"
                // onMouseEnter={() => handleAddToCart(item)}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="space-y-1">
                <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100">{item.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{item.color}</p>
                <p className="text-sm font-bold text-gray-900 dark:text-gray-100">Price: ${item.price}</p>
                <div className="flex items-center gap-1">
                  <FaStar className="text-yellow-400 dark:text-yellow-300" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.rating}</span>
                </div>

                {/* Size selector */}
                <select
                  value={selectedSizes[item.id] || "M"}
                  onChange={(e) => handleSizeChange(item.id, e.target.value)}
                  className="border rounded p-1 mt-2 w-full text-sm"
                >
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                </select>

                {/* Quantity selector */}
                <input
                  type="number"
                  min={1}
                  value={selectedQuantities[item.id] || 1}
                  onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
                  className="border rounded p-1 mt-2 w-full text-sm"
                />

                <button
                  onClick={() => handleAddToCart(item)}
                  className="mt-2 px-6 py-2 rounded-full font-medium text-white bg-gradient-to-r from-[#EF7159] to-[#F08A5D] hover:scale-105 hover:shadow-lg dark:hover:shadow-[0_0_25px_rgba(255,140,90,0.6)] transition-all duration-300 w-full"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-14">
          <button className="px-8 py-3 rounded-full font-medium text-white bg-gradient-to-r from-[#EF7159] to-[#F08A5D] dark:from-orange-500 dark:to-pink-500 hover:scale-105 hover:shadow-lg dark:hover:shadow-[0_0_25px_rgba(255,140,90,0.6)] transition-all duration-300">
            View All
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductsSection;

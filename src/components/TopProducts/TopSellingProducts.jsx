import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

// Default images
import DefaultImg1 from "../../assets/shirt/shirt.png";
import DefaultImg2 from "../../assets/shirt/shirt2.png";
import DefaultImg3 from "../../assets/shirt/shirt3.png";

// Function to render stars based on rating
const renderStars = (rating) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  for (let i = 0; i < fullStars; i++) {
    stars.push(<FaStar key={"full" + i} className="text-yellow-400 dark:text-yellow-300" />);
  }
  if (halfStar) {
    stars.push(<FaStarHalfAlt key="half" className="text-yellow-400 dark:text-yellow-300" />);
  }
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<FaRegStar key={"empty" + i} className="text-yellow-400 dark:text-yellow-300" />);
  }

  return stars;
};

const TopProductsSection = ({
  subtitle = "Top Rated Products",
  title = "Best Products",
  description = "Explore our top-rated products loved by customers.",
  products = [],
  buttonGradient = "from-[#EF7159] to-[#F08A5D]",
  onOrder,
}) => {
  const defaultImages = [DefaultImg1, DefaultImg2, DefaultImg3];

  return (
    <div className="py-12">
      <div className="container">
        {/* Header */}
        <div className="mb-12 text-left max-w-[600px]">
          <p
            data-aos="fade-up"
            className="text-sm text-[#EF7159] dark:text-orange-400 mb-1"
          >
            {subtitle}
          </p>
          <h1
            data-aos="fade-up"
            className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2"
          >
            {title}
          </h1>
          <p
            data-aos="fade-up"
            className="text-gray-400 dark:text-gray-500 text-sm"
          >
            {description}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7 justify-items-center">
          {products.map((product, index) => (
            <div
              key={product.id || index}
              data-aos="fade-up"
              data-aos-delay={product.aosDelay || "0"}
              className="
                bg-white dark:bg-[#121212]
                rounded-2xl
                shadow-lg dark:shadow-none
                hover:shadow-2xl dark:hover:shadow-[0_0_30px_rgba(239,113,89,0.25)]
                transition-all duration-300
                 max-w-[260px] w-[400px] h-[500px]
                cursor-pointer
                border border-transparent dark:border-gray-800
              "
            >
              {/* Image */}
              <div className="w-full h-[260px] overflow-hidden rounded-xl">
                <img
                  src={product.img || defaultImages[index % defaultImages.length]}
                  alt={product.title}
                  className={`py-10 px-0 w-full h-full object-cover hover:scale-105 transition-transform duration-300  bg-gradient-to-r ${buttonGradient}`}
                />
              </div>

              {/* Content */}
              <div className="space-y-2 p-5 mt-0  text-center">
                <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100 ">
                  {product.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {product.description}
                </p>
                <div className="flex items-center gap-1 justify-center">
                  {renderStars(product.rating || 0)}
                </div>
              </div>

              {/* Order Button */}
              <div className="mt-4 text-center">
                <button
                  className={`mb-2 mt-0
                    px-6 py-2 rounded-full font-medium text-white
                    bg-gradient-to-r ${buttonGradient}
                    hover:scale-105
                    hover:shadow-lg dark:hover:shadow-[0_0_25px_rgba(255,140,90,0.6)]
                    transition-all duration-300
                  `}
                  onClick={() => onOrder && onOrder(product)}
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopProductsSection;

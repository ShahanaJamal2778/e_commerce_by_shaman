import React from "react";
import { GrSecure } from "react-icons/gr";
import { IoFastFood } from "react-icons/io5";
import { GiFoodTruck } from "react-icons/gi";

const BannerSection = ({ title, image }) => {
  return (
    <div className="min-h-[550px] flex justify-center items-center py-12 sm:py-0">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 items-center">
          
          {/* Image section */}
          <div data-aos="zoom-in"  className="flex justify-center">
            <img
              src={image}
              alt={title}
              className="
                max-w-[400px] h-[350px] w-full object-cover rounded-2xl
                drop-shadow-[-10px_10px_20px_rgba(0,0,0,0.6)]
                dark:drop-shadow-[0_0_25px_rgba(255,255,255,0.45)]
                transition-all duration-500
                hover:scale-105
               

              "
            />
          </div>

          {/* Text section */}
          <div className="flex flex-col justify-center gap-6">
            <h1
              data-aos="fade-up"
              className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100"
            >
              {title}
            </h1>

            {/* Static description (kept internal) */}
            <p
              data-aos="fade-up"
              className="text-sm text-gray-500 dark:text-gray-400 tracking-wide leading-6 max-w-[480px]"
            >
              Discover premium quality products with exclusive offers designed
              to give you the best shopping experience.
            </p>

            {/* Features (NOT passed as props) */}
            <div className="flex flex-col gap-4">
              <div data-aos="fade-up" className="flex items-center gap-4">
                <GrSecure className="text-4xl h-12 w-12 shadow-sm p-3 rounded-full bg-violet-100 dark:bg-violet-500 text-violet-700 dark:text-white" />
                <p className="text-gray-700 dark:text-gray-300">
                  Quality Products
                </p>
              </div>

              <div data-aos="fade-up" className="flex items-center gap-4">
                <IoFastFood className="text-4xl h-12 w-12 shadow-sm p-3 rounded-full bg-orange-100 dark:bg-orange-500 text-orange-700 dark:text-white" />
                <p className="text-gray-700 dark:text-gray-300">
                  Fast Delivery
                </p>
              </div>

              <div data-aos="fade-up" className="flex items-center gap-4">
                <GiFoodTruck className="text-4xl h-12 w-12 shadow-sm p-3 rounded-full bg-green-100 dark:bg-green-500 text-green-700 dark:text-white" />
                <p className="text-gray-700 dark:text-gray-300">
                  Easy Payment Method
                </p>
              </div>

              <div data-aos="fade-up" className="flex items-center gap-4">
                <GiFoodTruck className="text-4xl h-12 w-12 shadow-sm p-3 rounded-full bg-yellow-100 dark:bg-yellow-500 text-yellow-700 dark:text-white" />
                <p className="text-gray-700 dark:text-gray-300">
                  Get Exclusive Offers
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerSection;

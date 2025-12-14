import React from "react";
import Image1 from "../../assets/hero/shoe_bgs.png";
import Image2 from "../../assets/hero/women5.png";
import Image3 from "../../assets/hero/sale.png";
import Slider from "react-slick";
import AdVideo from "../../assets/hero/ad.mp4";


const ImageList = [
  {
    id: 1,
    img: Image1,
    title: "Upto 50% off on all Men's Wear",
    description:
      "lorem His Life will forever be Changed dolor sit amet, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 2,
   video: AdVideo,
    title: "",
    description:
      "",
  },
  {
    id: 3,
    img: Image3,
    title: "70% off on all Products Sale",
    description:
      "consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

const Hero = ({ handleOrderPopup }) => {
  var settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 750,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };

  return (
   <div className="relative overflow-hidden min-h-[600px] sm:min-h-[700px] flex justify-center items-center 
      bg-gradient-to-br from-[#FFE5EE] via-[#FFF0F4] to-[#E8F3FF]
      dark:from-gray-900 dark:via-gray-800 dark:to-gray-950 duration-200">

      {/* Floating decorative pastel circles */}
       <div
  className="h-[700px] w-[700px] absolute -top-1/3 right-0 
  rounded-3xl rotate-45 z-0
  bg-gradient-to-br from-[#EF7159] via-[#985179] to-[#985179]"
></div>

       {/* <div className="h-[600px] w-[600px] absolute -top-1/3 right-0 rounded-full blur-3xl opacity-30 bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400"></div> */}

      <div className="absolute w-72 h-72 bg-pink-300/40 blur-3xl rounded-full -top-10 -left-10"></div>
      <div className="absolute w-64 h-64 bg-purple-300/40 blur-3xl rounded-full top-40 -right-10"></div>
      <div className="absolute w-52 h-52 bg-blue-300/40 blur-3xl rounded-full bottom-10 left-20"></div>

      {/* White curved top shape */}
      <div className="absolute top-0 left-0 w-full h-40 bg-white/40 dark:bg-gray-900/20 rounded-b-[50%]"></div>

      {/* Wave overlay bottom */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#ffffff33"
          d="M0,192L80,186.7C160,181,320,171,480,181.3C640,192,800,224,960,250.7C1120,277,1280,299,1360,309.3L1440,320L1440,0L1360,0..."
        ></path>
      </svg>

      {/* hero section */}
      <div className="container pb-8 sm:pb-0">
        <Slider {...settings}>
          
  {ImageList.map((data) => (
  <div key={data.id}>
    
    {/* ---------- FULL IMAGE + OVERLAY TEXT (ID = 1) ---------- */}
    {data.id === 1 ? (
      <div className="relative w-full h-[800px] sm:h-[700px] flex items-center justify-center">
        
        {/* Background image */}
        <img
          src={data.img}
          alt=""
          className="absolute  w-full h-full object-cover"
        />

        {/* Dark overlay (optional for readability) */}
        <div className="absolute inset-0 no-overflow "></div>

        {/* Centered Text */}
        <div className="relative z-10 text-center text-black p-30 w-[50%] dark:text-white">
          <h1 className="text-2xl sm:text-4xl font-bold mb-0">
            {data.title}
          </h1>
          <p className="text-sm sm:text-1xl mb-0 max-w-xl mx-auto">
            {data.description}
          </p>

          <button
            onClick={handleOrderPopup}
            className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-6 rounded-full"
          >
            Order Now
          </button>
        </div>
      </div>

    ) : data.id === 2 ? (
      
      /* ---------- FULL IMAGE (ID = 2) ---------- */
      <div className="w-full flex flex-col items-center justify-center py-10 mt-0">
        <video
      src={data.video}
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-full rounded-xl object-cover p-10"
    />

        <span
          onClick={handleOrderPopup}
          className="mt-0 bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-6 rounded-full"
        >
          Order Now
        </span>
      </div>

    ) : (
      
      /* ---------- NORMAL TWO-COLUMN SLIDE (OTHER IDs) ---------- */
      <div className="mt-40">
      <div className="grid grid-cols-1 sm:grid-cols-2">
        
        {/* text content */}
        <div className="dark:text-white flex flex-col justify-center gap-3 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-10">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
            {data.title}
          </h1>

          <p className="text-sm">
            {data.description}
          </p>

          <button
            onClick={handleOrderPopup}
            className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-4 rounded-full"
          >
            Order Now
          </button>
        </div>

        {/* image section */}
        <div className="order-1 sm:order-2">
          <img
            src={data.img}
            alt=""
            className="w-[900px] h-[300px] sm:h-[450px] sm:w-[450px] object-contain mx-auto"
          />
        </div>
      </div>
      </div>
    )}

  </div>
))}


        </Slider>
      </div>
    </div>
  );
};

export default Hero;

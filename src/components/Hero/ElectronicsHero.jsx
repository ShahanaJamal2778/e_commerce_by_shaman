import React from "react";
import Slider from "react-slick";
import Image3 from "../../assets/hero/elect.png";
const ImageList = [
{
    id: 1,
    img: "https://copilot.microsoft.com/th/id/BCO.b14101f0-f125-431b-bbe3-88bc49aa17b2.png",
    title: "Massive Deals on Premium Electronics!",
    description:
      "Upto 60% OFF on earphones, accessories, smart devices and much more.",
  },
  {
    id: 3,
    img: Image3,
    title: "Smart Gadgets For Your Modern Lifestyle",
    description:
      "Discover premium electronics curated for work, travel and entertainment.",
  },
  {
    id: 2,
    img: "https://10web.io/blog/wp-content/uploads/sites/2/2024/08/sell-electronics-online.jpg",
    title: "something",
    description: "something",
  },
  
   
];

const ElectronicsHero = ({ handleOrderPopup }) => {
  var settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1000,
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


      {/* Hero Slider */}
      <div className="container pb-8 sm:pb-0">
        <Slider {...settings}>
          {ImageList.map((data) => (
            <div key={data.id}>
              {/* ---------------- SLIDE 1 ---------------- */}
              {data.id === 3 ? (
                <div className="relative w-full h-[800px] sm:h-[700px] flex items-center justify-center">
                  <img
                    src={data.img}
                    alt=""
                    className="absolute w-full h-full object-cover"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0"></div>

                  {/* Text */}
                  <div className="relative z-10 text-center text-black dark:text-white p-6 w-[50%]">
                    <h1 className="text-3xl sm:text-5xl font-bold mb-4">
                      {data.title}
                    </h1>
                    <p className="text-sm sm:text-lg mb-6">
                      {data.description}
                    </p>

                    <button
                      onClick={handleOrderPopup}
                      className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-6 rounded-full"
                    >
                      Shop Now
                    </button>
                  </div>
                </div>
              ) : data.id === 2 ? (
                /* ---------------- SLIDE 2 ---------------- */
                <div className="w-full flex flex-col items-center justify-center py-10">
                  <img
                    src={data.img}
                    alt=""
                    className="w-full h-full rounded-md object-cover"
                  />

                  <button
                    onClick={handleOrderPopup}
                    className="mt-6 bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-6 rounded-full"
                  >
                    Shop Now
                  </button>
                </div>
              ) : (
                /* ---------------- SLIDE 3 ---------------- */
                <div className="grid grid-cols-1 sm:grid-cols-2">
                  {/* Text */}
                  <div className="flex flex-col justify-center gap-3 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-10">
                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold">
                      {data.title}
                    </h1>

                    <p className="text-sm sm:text-base">
                      {data.description}
                    </p>

                    <button
                      onClick={handleOrderPopup}
                      className="mt-9 bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-4 rounded-full"
                    >
                      Shop Now
                    </button>
                  </div>

                  {/* Image */}
                  <div className="order-1 sm:order-2">
                    <img
                      src={data.img}
                      alt=""
                      className="mt-5 w-[900px] h-[250px] sm:h-[450px] sm:w-[450px] object-contain mx-auto rounded-2xl"
                    />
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

export default ElectronicsHero;

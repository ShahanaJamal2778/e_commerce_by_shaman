import React from "react";
import Slider from "react-slick";

// MEN IMAGES
const ImageList = [
  {
    id: 1,
    img: "https://www.moderngentlemanmagazine.com/wp-content/uploads/2024/09/Leather-Jacket-Black-Jeans-1.jpeg",
    title: "Premium Men's Fashion",
    description: "Discover the latest leather jackets, denim classics, and streetwear essentials.",
  },
  {
    id: 2,
    img: "https://www.moderngentlemanmagazine.com/wp-content/uploads/2024/09/Grey-Crew-Neck-Sweater-Dark-Wash-Jeans.jpeg",
    title: "Minimal & Modern Styles",
    description: "Elevate your everyday look with clean, timeless outfits crafted for comfort.",
  },
  {
    id: 3,
    img: "https://cdnimg.brunomarc.com/brunomarcshoes/image/article/20220818_79/GRAND-01-mens-busines-sneakers-mesh3.jpg",
    title: "Sneakers That Define You",
    description: "Comfort meets style. Explore premium sneakers for everyday wear.",
  },
];

const MenHero = ({ handleOrderPopup }) => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 900,
    autoplay: true,
    autoplaySpeed: 1000,
    pauseOnHover: false,
    cssEase: "ease-in-out",
  };

  return (
    <div className="relative overflow-hidden min-h-[600px] sm:min-h-[700px] flex justify-center items-center 
      bg-gradient-to-br from-[#FFE5EE] via-[#FFF0F4] to-[#E8F3FF]
      dark:from-gray-900 dark:via-gray-800 dark:to-gray-950 duration-200">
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

      {/* Soft gradient blob */}
      <div className="absolute right-0 top-0 w-[600px] h-[600px] rounded-full 
        bg-gradient-to-br from-[#985179]/60 to-[#EF7159]/40 blur-[140px] opacity-40">
      </div>

      <div className="container px-6 sm:px-10 z-10 w-full">
        <Slider {...settings}>
          {ImageList.map((data) => (
            <div key={data.id}>

              <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-10 py-14 sm:py-20">

                {/* LEFT TEXT SECTION */}
                <div className="order-2 sm:order-1 flex flex-col gap-4">
                  <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight tracking-tight">
                    {data.title}
                  </h1>

                  <p className="text-gray-800 max-w-md text-sm sm:text-base">
                    {data.description}
                  </p>

                  <button
                    onClick={handleOrderPopup}
                    className="mt-4 bg-gradient-to-r from-[#EF7159] to-[#985179] 
                    py-3 px-8 rounded-full text-white font-semibold 
                    hover:scale-105 transition-all shadow-lg w-fit">
                    Shop Now
                  </button>
                </div>

                {/* RIGHT IMAGE SECTION */}
                <div className="order-1 sm:order-2 flex justify-center">
                  <img
                    src={data.img}
                    alt="Menswear"
                    className="w-full max-w-[450px] h-[450px] object-cover rounded-3xl shadow-xl"
                  />
                </div>

              </div>

            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default MenHero;

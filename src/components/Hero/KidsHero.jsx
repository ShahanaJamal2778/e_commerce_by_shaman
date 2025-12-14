// import React from "react";
// import Slider from "react-slick";

// const ImageList = [
//   {
//     id: 1,
//     img: "https://img.freepik.com/free-photo/cute-little-girl-hat-with-backpack-outdoor_624325-4032.jpg?semt=ais_hybrid&w=740&q=80",
//     title: "Adventure Ready Styles",
//     description:
//       "Trendy backpacks, comfy shoes, and playful outfits for every little explorer.",
//   },
//   {
//     id: 2,
//     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREh7JExDuhdrrHYnDAo38nt794-aebgrLyiw&s",
//     title: "Fresh Kids Collection",
//     description:
//       "Bright colors, soft fabrics, and modern cuts designed for everyday fun.",
//   },
//   {
//     id: 3,
//     img: "https://medias.utsavfashion.com/media/catalog/product/cache/1/small_image/295x/040ec09b1e35df139433887a97daa66f/e/m/embroidered-polyester-lehenga-in-pink-v1-uku1645.jpg",
//     title: "Festive Wear Sale — 70% Off",
//     description:
//       "Celebrate in style with vibrant lehengas and festive outfits at unbeatable prices.",
//   },
// ];

// const KidsHero = ({ handleOrderPopup }) => {
//   const settings = {
//     dots: true,
//     arrows: false,
//     infinite: true,
//     speed: 800,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 4000,
//     cssEase: "ease-in-out",
//     pauseOnHover: false,
//     pauseOnFocus: true,
//   };

//   return (
//     <div className="relative overflow-hidden min-h-[550px] sm:min-h-[650px] bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-950 flex justify-center items-center duration-200">
      
//       {/* Decorative background blob */}
//       <div className="h-[600px] w-[600px] absolute -top-1/3 right-0 rounded-full blur-3xl opacity-30 bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400"></div>

//       {/* Hero slider */}
//       <div className="container pb-8 sm:pb-0 relative z-10">
//         <Slider {...settings}>
//           {ImageList.map((data) => (
//             <div key={data.id}>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                
//                 {/* Text content */}
//                 <div className="flex flex-col justify-center gap-4 text-center sm:text-left px-6 sm:px-0">
//                   <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
//                     {data.title}
//                   </h1>
//                   <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base max-w-md mx-auto sm:mx-0">
//                     {data.description}
//                   </p>
//                   <button
//                     onClick={handleOrderPopup}
//                     className="bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-105 duration-200 text-white font-semibold py-2 px-6 rounded-full shadow-lg"
//                   >
//                     Order Now
//                   </button>
//                 </div>

//                 {/* Image content */}
//                 <div className="flex justify-center">
//                   <img
//                     src={data.img}
//                     alt={data.title}
//                     className="w-[300px] sm:w-[450px] h-[500px] object-contain drop-shadow-xl rounded-xl"
//                   />
//                 </div>
//               </div>
//             </div>
//           ))}
//         </Slider>
//       </div>
//     </div>
//   );
// };

// export default KidsHero;








import React from "react";
import Slider from "react-slick";

const ImageList = [
  {
    id: 1,
    img: "https://media.very.ie/i/very/cr8-15351-full-on-festive?%24poi%24=&aspect=3%3A4&w=900&qlt=default&fmt=auto",
    title: "Where Little Adventures Begin",
    description:
      "Cute backpacks, soft tees, comfy shoes — perfect for tiny explorers ready to shine!",
  },
  {
    id: 2,
    img: "https://images.meesho.com/images/products/429287732/nlysq_512.webp?width=512",
    title: "New Arrival — Kids Daily Wear",
    description:
      "Bright colors, fun prints & soft fabrics designed for everyday smiles.",
  },
  {
    id: 3,
    img: "https://medias.utsavfashion.com/media/catalog/product/cache/1/small_image/295x/040ec09b1e35df139433887a97daa66f/e/m/embroidered-polyester-lehenga-in-pink-v1-uku1645.jpg",
    title: "Festive Outfits — Up to 70% Off",
    description:
      "Adorable lehengas and ethnic sets that make celebrations extra special.",
  },
];

const KidsHero = ({ handleOrderPopup }) => {
  const settings = {
    dots: true,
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

      {/* Slider container */}
      <div className="container relative z-10 pb-10 sm:pb-0">
        <Slider {...settings}>
          {ImageList.map((data) => (
            <div key={data.id}>
              <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-6 px-6">

                {/* Left — text */}
                <div className="flex flex-col justify-center gap-4 text-center sm:text-left">
                  <h1 className="text-4xl sm:text-6xl font-extrabold 
                    bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 
                    bg-clip-text text-transparent drop-shadow-md">
                    {data.title}
                  </h1>

                  <p className="text-gray-700 dark:text-gray-300 
                    text-sm sm:text-lg max-w-md mx-auto sm:mx-0 leading-relaxed">
                    {data.description}
                  </p>

                  <button
                    onClick={handleOrderPopup}
                    className="bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-110 
                      transition-transform duration-300 
                      text-white font-semibold py-2 px-8 rounded-full shadow-xl 
                      drop-shadow-lg"
                  >
                    Shop Now
                  </button>
                </div>

                {/* Right — big rounded image */}
                <div className="flex justify-center">
                  <div className="rounded-[40px] overflow-hidden shadow-xl bg-white/40 dark:bg-gray-800/40">
                    <img
                      src={data.img}
                      alt={data.title}
                      className="w-[320px] sm:w-[450px] h-[480px] object-cover"
                    />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default KidsHero;


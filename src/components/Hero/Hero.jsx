// import React from "react";
// import Image1 from "../../assets/hero/shoe_bgs.png";
// import Image2 from "../../assets/hero/women5.png";
// import Image3 from "../../assets/hero/sale.png";
// import Slider from "react-slick";
import AdVideo from "../../assets/hero/ad.mp4";


// const ImageList = [
//   {
//     id: 1,
//     img: Image1,
//     title: "Upto 50% off on all Men's Wear",
//     description:
//       "lorem His Life will forever be Changed dolor sit amet, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//   },
//   {
//     id: 2,
//    video: AdVideo,
//     title: "",
//     description:
//       "",
//   },
//   {
//     id: 3,
//     img: Image3,
//     title: "70% off on all Products Sale",
//     description:
//       "consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//   },
// ];

// const Hero = ({ handleOrderPopup }) => {
//   var settings = {
//     dots: false,
//     arrows: false,
//     infinite: true,
//     speed: 750,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 5000,
//     cssEase: "ease-in-out",
//     pauseOnHover: false,
//     pauseOnFocus: true,
//   };

//   return (
//    <div className="relative overflow-hidden min-h-[600px] sm:min-h-[700px] flex justify-center items-center 
//       bg-gradient-to-br from-[#FFE5EE] via-[#FFF0F4] to-[#E8F3FF]
//       dark:from-gray-900 dark:via-gray-800 dark:to-gray-950 duration-200">

//       {/* Floating decorative pastel circles */}
//        {/* <div
//   className="h-[700px] w-[700px] absolute -top-1/3 right-0 
//   rounded-3xl rotate-45 z-0
//   bg-gradient-to-br from-[#EF7159] via-[#985179] to-[#985179]"
// ></div> */}
// {/* <div className="h-[500px] w-[500px] absolute -top-1/3 right-0 
//     rounded-3xl rotate-45 -z-10 pointer-events-none opacity-80
//     bg-gradient-to-br from-[#EF7159] via-[#985179] to-[#985179]">
//   </div> */}
//        {/* <div className="h-[600px] w-[600px] absolute -top-1/3 right-0 rounded-full blur-3xl opacity-30 bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400"></div> */}

//       <div className="absolute w-72 h-72 bg-pink-300/40 blur-3xl rounded-full -top-10 -left-10"></div>
//       <div className="absolute w-64 h-64 bg-purple-300/40 blur-3xl rounded-full top-40 -right-10"></div>
//       <div className="absolute w-52 h-52 bg-blue-300/40 blur-3xl rounded-full bottom-10 left-20"></div>

//       {/* White curved top shape */}
//       <div className="absolute top-0 left-0 w-full h-40 bg-white/40 dark:bg-gray-900/20 rounded-b-[50%]"></div>

//       {/* Wave overlay bottom */}
//       <svg
//   className="absolute bottom-0 left-0 w-full"
//   viewBox="0 0 1440 320"
// >
//   <path
//     fill="#ffffff33"
//     d="M0,192L80,186.7C160,181,320,171,480,181.3C640,192,800,224,960,250.7C1120,277,1280,299,1360,309.3L1440,320L1440,0L0,0Z"
//   ></path>
// </svg>


//       {/* hero section */}
//       <div className="container pb-8 sm:pb-0">
//         <Slider {...settings}>
          
//   {ImageList.map((data) => (
//   <div key={data.id}>
    
//     {/* ---------- FULL IMAGE + OVERLAY TEXT (ID = 1) ---------- */}
//     {data.id === 1 ? (
//       <div className="relative w-full h-[800px] sm:h-[700px] flex items-center justify-center">
        
//         {/* Background image */}
//         <img
//           src={data.img}
//           alt=""
//           className=" w-full h-full object-cover"
//         />

//         {/* Dark overlay (optional for readability) */}
//         <div className="absolute inset-0 no-overflow "></div>

//         {/* Centered Text */}
//         <div className="relative z-10 text-center text-black p-30 w-[50%] dark:text-white">
//           <h1 className="text-2xl sm:text-4xl font-bold mb-0">
//             {data.title}
//           </h1>
//           <p className="text-sm sm:text-1xl mb-0 max-w-xl mx-auto">
//             {data.description}
//           </p>

//           <button
//             onClick={handleOrderPopup}
//             className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-6 rounded-full"
//           >
//             Order Now
//           </button>
//         </div>
//       </div>

//     ) : data.id === 2 ? (
      
//       /* ---------- FULL IMAGE (ID = 2) ---------- */
//       <div className="w-full flex flex-col items-center justify-center py-10 mt-0">
//         <video
//       src={data.video}
//       autoPlay
//       loop
//       muted
//       playsInline
//       className="w-full h-full rounded-xl object-cover p-10"
//     />

//         <span
//           onClick={handleOrderPopup}
//           className="mt-0 bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-6 rounded-full"
//         >
//           Order Now
//         </span>
//       </div>

//     ) : (
      
//       /* ---------- NORMAL TWO-COLUMN SLIDE (OTHER IDs) ---------- */
//       <div className="mt-40">
//       <div className="grid grid-cols-1 sm:grid-cols-2">
        
//         {/* text content */}
//         <div className="dark:text-white flex flex-col justify-center gap-3 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-10">
//           <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
//             {data.title}
//           </h1>

//           <p className="text-sm">
//             {data.description}
//           </p>

//           <button
//             onClick={handleOrderPopup}
//             className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-4 rounded-full"
//           >
//             Order Now
//           </button>
//         </div>

//         {/* image section */}
//         <div className="order-1 sm:order-2">
//           <img
//             src={data.img}
//             alt=""
//             className="w-[900px] h-[300px] sm:h-[450px] sm:w-[450px] object-contain mx-auto"
//           />
//         </div>
//       </div>
//       </div>
//     )}

//   </div>
// ))}


//         </Slider>
//       </div>
//     </div>
//   );
// };

// export default Hero;
// import React from "react";
// import Image1 from "../../assets/hero/shoe_bgs.png";
// import Image2 from "../../assets/hero/women5.png";
// import Image3 from "../../assets/hero/sale.png";
// import Slider from "react-slick";

// const ImageList = [
//   {
//     id: 1,
//     img: Image1,
//     title: "Upto 50% off on all Men's Wear",
//     description:
//       "His life will forever be changed. Shop the finest collection of men's wear at unbeatable prices.",
//   },
//   {
//     id: 2,
//    video: AdVideo,
//     title: "",
//     description:
//        "",
//    },
  
//   {
//     id: 3,
//     img: Image3,
//     title: "70% off on all Products Sale",
//     description:
//       "Don't miss out on our biggest sale of the year. Limited time offer across all categories.",
//   },
// ];

// const Hero = ({ handleOrderPopup }) => {
//   const settings = {
//     dots: true,
//     arrows: false,
//     infinite: true,
//     speed: 800,
//     slidesToShow: 1,       // ✅ required — was missing before
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 4000,
//     cssEase: "ease-in-out",
//     pauseOnHover: false,
//     pauseOnFocus: true,
//   };

//   return (
//     <div className="relative overflow-hidden min-h-[600px] sm:min-h-[700px] bg-gradient-to-br from-[#FFE5EE] via-[#FFF0F4] to-[#E8F3FF] dark:from-gray-900 dark:via-gray-800 dark:to-gray-950 duration-200">

//       {/* ── Decorative blobs — -z-10 so they never block the slider ── */}
//       <div className="absolute w-72 h-72 bg-pink-300/40 blur-3xl rounded-full -top-10 -left-10 -z-10 pointer-events-none" />
//       <div className="absolute w-64 h-64 bg-purple-300/40 blur-3xl rounded-full top-40 -right-10 -z-10 pointer-events-none" />
//       <div className="absolute w-52 h-52 bg-blue-300/40 blur-3xl rounded-full bottom-10 left-20 -z-10 pointer-events-none" />

//       {/* White curved top */}
//       <div className="absolute top-0 left-0 w-full h-40 bg-white/40 dark:bg-gray-900/20 rounded-b-[50%] -z-10 pointer-events-none" />

//       {/* Wave bottom */}
//       <svg className="absolute bottom-0 left-0 w-full -z-10 pointer-events-none" viewBox="0 0 1440 320">
//         <path fill="#ffffff33" d="M0,192L80,186.7C160,181,320,171,480,181.3C640,192,800,224,960,250.7C1120,277,1280,299,1360,309.3L1440,320L1440,0L0,0Z" />
//       </svg>

//       {/* ── Slider — z-10 so it always renders above decorations ── */}
//       <div className="relative z-10 container mx-auto px-4">
//         <Slider {...settings}>
//           {ImageList.map((data) => (
//             <div key={data.id}>
//               {/* Every slide uses the same two-column layout — no branching */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-6 min-h-[600px] sm:min-h-[700px] py-12">

//                 {/* Text — left */}
//                 <div className="order-2 sm:order-1 flex flex-col gap-4 text-center sm:text-left dark:text-white">
//                   <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
//                     {data.title}
//                   </h1>
//                   <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-md mx-auto sm:mx-0">
//                     {data.description}
//                   </p>
//                   <div className="flex justify-center sm:justify-start">
//                     <button
//                       onClick={handleOrderPopup}
//                       className="bg-gradient-to-r from-[#EF7159] to-[#985179] hover:scale-105 duration-200 text-white py-2.5 px-8 rounded-full font-semibold shadow-md w-fit"
//                     >
//                       Order Now
//                     </button>
//                   </div>
//                 </div>

//                 {/* Image — right */}
//                 {/* <div className="order-1 sm:order-2 flex justify-center items-center">
//                   <img
//                     src={data.img}
//                     alt={data.title}
//                     className="w-full max-w-[400px] h-[260px] sm:h-[420px] object-contain drop-shadow-xl"
//                   />
//                 </div> */}

//                 <div className="order-1 sm:order-2 flex justify-center items-center">
//   {data.video ? (
//     <video
//       className="w-full max-w-full h-full sm:h-full object-contain rounded-xl shadow-xl"
//       autoPlay
//       muted
//       loop
//       playsInline
//     >
//       <source src={data.video} type="video/mp4" />
//       Your browser does not support the video tag.
//     </video>
//   ) : (
//     <img
//       src={data.img}
//       alt={data.title}
//       className="w-full max-w-[400px] h-[260px] sm:h-[420px] object-contain drop-shadow-xl"
//     />
//   )}
// </div>

//               </div>
//             </div>
//           ))}
//         </Slider>
//       </div>
//     </div>
//   );
// };

// export default Hero;



import React from "react";
import Slider from "react-slick";

import Image1 from "../../assets/hero/shoe_bgs.png";
import Image3 from "../../assets/hero/sale.png";
// import AdVideo from "../../assets/hero/ad.mp4"; // <-- Change path if needed

const ImageList = [
  {
    id: 1,
    img: Image1,
    title: "Upto 50% Off on Men's Wear",
    description:
      "His life will forever be changed. Shop the finest collection of men's wear at unbeatable prices.",
  },
  {
    id: 2,
    video: AdVideo,
    title: "Summer Collection 2025",
    description: "Premium Fashion | Premium Quality",
  },
  {
    id: 3,
    img: Image3,
    title: "70% Off On All Products",
    description:
      "Don't miss out on our biggest sale of the year. Limited time offer across all categories.",
  },
];

const Hero = ({ handleOrderPopup }) => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 800,
    cssEase: "ease-in-out",
    pauseOnHover: false,
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#FFE5EE] via-[#FFF5F8] to-[#E8F3FF] dark:from-gray-900 dark:to-black">

      {/* Decorative blobs */}
      <div className="absolute w-72 h-72 bg-pink-300/40 blur-3xl rounded-full -top-10 -left-10 -z-10"></div>

      <div className="absolute w-64 h-64 bg-purple-300/40 blur-3xl rounded-full top-40 -right-10 -z-10"></div>

      <Slider {...settings}>
        {ImageList.map((data) => (
          <div key={data.id}>
            {/* ================= VIDEO SLIDE ================= */}

            {data.video ? (
              <div className="relative w-90% h-[90vh] overflow-hidden p-6 sm:px-6 lg:px-8">

                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                >
                  <source src={data.video} type="video/mp4" />
                </video>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40"></div>

                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center">

                  <div className="text-center text-white px-6">

                    <h1 className="text-5xl md:text-7xl font-bold mb-6">
                      {data.title}
                    </h1>

                    <p className="text-lg md:text-2xl mb-10">
                      {data.description}
                    </p>

                    <button
                      onClick={handleOrderPopup}
                      className="bg-gradient-to-r from-[#EF7159] to-[#985179] px-10 py-4 rounded-full text-lg font-semibold hover:scale-105 duration-300"
                    >
                      Shop Now
                    </button>

                  </div>

                </div>

              </div>
            ) : (
              /* ================= IMAGE SLIDE ================= */

              <div className="container mx-auto px-6 p-0">

                <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-2 min-h-[750px]">

                  {/* Left */}
                  <div className="order-2 md:order-1">

                    <h1 className="text-4xl md:text-6xl font-bold leading-tight dark:text-white">
                      {data.title}
                    </h1>

                    <p className="text-gray-600 dark:text-gray-300 mt-5 max-w-md">
                      {data.description}
                    </p>

                    <button
                      onClick={handleOrderPopup}
                      className="mt-8 bg-gradient-to-r from-[#EF7159] to-[#985179] text-white px-8 py-3 rounded-full hover:scale-105 duration-300"
                    >
                      Order Now
                    </button>

                  </div>

                  {/* Right */}

                  <div className="order-1 md:order-2 flex justify-center">

                    <img
                      src={data.img}
                      alt={data.title}
                      className="w-full max-w-[1000px] h-[750px] object-contain drop-shadow-4xl"
                    />

                  </div>

                </div>

              </div>
            )}
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Hero;
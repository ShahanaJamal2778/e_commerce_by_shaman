import React from "react";

const TestimonialCard = ({ img, name, text }) => {
  return (
    <div className="flex flex-col gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl dark:bg-gray-800 bg-gradient-to-br from-[#EF7159]/10 via-[#985179]/10 to-[#985179]/10 relative group hover:shadow-2xl transition-shadow duration-300">
      {/* User Image */}
      <div className="mb-4 flex justify-center">
        <img
          src={img}
          alt={name}
          className="rounded-full w-20 h-20 object-cover border-2 border-[#EF7159]"
        />
      </div>

      {/* Text */}
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-300">{text}</p>
        <h3 className="text-lg font-bold text-[#985179]">{name}</h3>
      </div>

      {/* Quote decoration */}
      <p className="absolute top-0 right-0 text-6xl text-[#EF7159]/20 font-serif">“</p>
    </div>
  );
};

export default TestimonialCard;

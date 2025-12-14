// components/cards/Card.jsx
import { FaStar } from "react-icons/fa";

const Card = ({ img, title, description, onOrder }) => {
  return (
    <div className="
      rounded-2xl bg-white dark:bg-gray-900 
      shadow-xl overflow-hidden
      hover:shadow-2xl duration-300 
      group max-w-[300px] relative
      border border-transparent hover:border-[#EF7159]/40
    ">
      {/* Image */}
      <div className="h-[160px] flex justify-center items-center bg-gradient-to-br from-[#EF7159] via-[#985179] to-[#985179]">
        <img
          src={img}
          alt=""
          className="max-w-[130px] -translate-y-4 group-hover:scale-110 duration-300 drop-shadow-xl"
        />
      </div>

      {/* Content */}
      <div className="p-4 text-center">

        {/* Stars */}
        <div className="flex justify-center gap-1 mb-2">
          {[1,2,3,4,5].map(i => (
            <FaStar key={i} className="text-yellow-400 text-sm" />
          ))}
        </div>

        <h1 className="text-lg font-bold">{title}</h1>

        <p className="text-gray-500 dark:text-gray-300 text-sm mt-1 mb-4 line-clamp-2">
          {description}
        </p>

        <button
          onClick={onOrder}
          className="
            bg-gradient-to-r from-[#EF7159] to-[#985179]
            text-white py-2 px-6 rounded-full
            hover:scale-105 duration-300
          "
        >
          Order Now
        </button>
      </div>
    </div>
  );
};

export default Card;

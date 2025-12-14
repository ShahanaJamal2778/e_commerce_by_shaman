
import SaleVideo from "../../assets/website/big_sale_b.mp4"; // <-- hardcoded video

// components/FAQ.jsx
import { useState, useRef, useEffect } from "react";

export default function FAQ({ faqs }) {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        
        {/* FAQ SECTION */}
        <div className="lg:col-span-2 max-w-3xl space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              aosDelay={index * 100} // stagger animation
            />
          ))}
        </div>

        {/* RIGHT SIDE VIDEO BANNER */}
        <div className="w-full h-full flex justify-center items-start">
          <div className="rounded-2xl overflow-hidden shadow-lg dark:shadow-[0_0_30px_rgba(255,255,255,0.08)]">
            <video
              src={SaleVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full max-w-[380px] h-[480px] object-cover rounded-2xl"
            />
          </div>
        </div>

      </div>
    </div>
  );
}

function FAQItem({ question, answer, aosDelay }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div
      className="border-b border-[#985179] dark:border-purple-700"
      data-aos="fade-up"
      data-aos-delay={aosDelay}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          flex justify-between w-full text-left font-semibold
          py-4 px-2
          text-[#52486d]
          hover:text-[#EF7159]
          dark:text-gray-200
          dark:hover:text-pink-400
          transition-colors duration-300
        "
      >
        {question}

        <span
          className={`
            ml-2 font-bold
            text-[#EF7159]
            dark:text-pink-400
            transform transition-transform duration-300
            ${isOpen ? "rotate-45" : "rotate-0"}
          `}
        >
          +
        </span>
      </button>

      <div
        ref={contentRef}
        style={{ maxHeight: height }}
        className="overflow-hidden transition-all duration-500 ease-in-out"
      >
        <p className="
          py-2 px-2
          text-[#985179]
          dark:text-gray-400
        ">
          {answer}
        </p>
      </div>
    </div>
  );
}

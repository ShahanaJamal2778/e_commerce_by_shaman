import React, { useEffect } from "react";
import { useCart } from "../context/CartContext";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import Banner from "../Banner/Banner";
import Subscribe from "../Subscribe/Subscribe";
import { useNavigate } from "react-router-dom";


const CartPage = () => {
  const { cartItems, getTotalPrice } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
  }, []);

  const handleCheckout = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/create-checkout-session",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cartItems }),
        }
      );

      const session = await response.json();
      window.location.href = session.url;
    } catch (error) {
      console.error(error);
      alert("Checkout failed");
    }
  };

  return (
    <>
      <Navbar handleOrderPopup={() => { }} />

      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-black text-white py-16 px-4">
       <div className="flex justify-center" >
        <button
          onClick={() => navigate(-1)}
          className="mb-8 px-6 py-2 rounded-full bg-gray-800 border border-gray-700 hover:border-blue-500 hover:text-blue-400 transition"
        >
          ← Back to Shopping
        </button></div>


        <div className="max-w-4xl mx-auto">
          <h1
            data-aos="fade-up"
            className="text-4xl font-bold mb-10 text-center"
          >
            🛒 Your Shopping Cart
          </h1>

          {cartItems.length === 0 ? (
            <div className="text-center text-gray-400 text-lg">
              Your cart is empty.
            </div>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  data-aos="fade-up"
                  className="flex justify-between items-center bg-gray-800/80 backdrop-blur-md border border-gray-700 rounded-2xl p-5 shadow-xl hover:border-blue-500 transition-all"

                >
                  <div>
                    <h2 className="text-lg font-semibold">{item.title}</h2>
                    <p className="text-sm text-gray-400">
                      Size: {item.size} · Qty: {item.quantity}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-400">
                      ${item.price * item.quantity}
                    </p>
                  </div>
                </div>
              ))}

              {/* TOTAL */}
              <div className="flex justify-between items-center border-t border-gray-700 pt-6 mt-6">
                <span className="text-xl font-semibold">Total</span>
                <span className="text-2xl font-bold text-green-400">
                  ${getTotalPrice()}
                </span>
              </div>

              {/* CHECKOUT BUTTON */}
              <div className="text-center mt-10">
                <button
                  onClick={handleCheckout}
                  className="px-12 py-4 rounded-full bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all duration-300 text-lg font-semibold shadow-[0_10px_40px_rgba(37,99,235,0.5)]"
                >
                  Proceed to Checkout →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <Banner />
      <Subscribe />
      <Footer />
    </>
  );
};

export default CartPage;

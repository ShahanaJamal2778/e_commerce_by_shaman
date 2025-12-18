// import { useState } from 'react';
// import { Mail, Lock } from 'lucide-react';
// import { useAuth } from '../context/AuthContext';

// export default function LoginPage() {
//   const { setView } = useAuth();
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     remember: false,
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     console.log('Login form submitted:', formData);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center px-4 py-8">
//       <div className="w-full max-w-md">
//         <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
//           <div className="text-center mb-8">
//             <h1 className="text-4xl font-bold text-white mb-2">Welcome Back</h1>
//             <p className="text-gray-300">Sign in to your account</p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-200 mb-2">
//                 Email Address
//               </label>
//               <div className="relative">
//                 <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                 <input
//                   type="email"
//                   required
//                   value={formData.email}
//                   onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                   className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#EF7159] focus:border-transparent transition-all"
//                   placeholder="john@example.com"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-200 mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                 <input
//                   type="password"
//                   required
//                   value={formData.password}
//                   onChange={(e) => setFormData({ ...formData, password: e.target.value })}
//                   className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#EF7159] focus:border-transparent transition-all"
//                   placeholder="••••••••"
//                 />
//               </div>
//             </div>

//             <div className="flex items-center justify-between">
//               <label className="flex items-center">
//                 <input
//                   type="checkbox"
//                   checked={formData.remember}
//                   onChange={(e) => setFormData({ ...formData, remember: e.target.checked })}
//                   className="w-4 h-4 rounded border-white/20 bg-white/5 text-[#EF7159] focus:ring-[#EF7159] focus:ring-offset-0"
//                 />
//                 <span className="ml-2 text-sm text-gray-300">Remember me</span>
//               </label>
//               <button
//                 type="button"
//                 className="text-sm text-[#EF7159] hover:text-[#d96548] transition-colors"
//               >
//                 Forgot password?
//               </button>
//             </div>

//             <button
//               type="submit"
//               className="w-full bg-gradient-to-r from-[#EF7159] to-[#985179] hover:from-[#d96548] hover:to-[#7d4260] text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
//             >
//               Sign In
//             </button>
//           </form>

//           <div className="mt-6 text-center">
//             <p className="text-gray-300">
//               Don't have an account?{' '}
//               <button
//                 onClick={() => setView('signup')}
//                 className="text-[#EF7159] hover:text-[#d96548] font-semibold transition-colors"
//               >
//                 Sign Up
//               </button>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// import React, { Suspense } from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls, Sphere, MeshDistortMaterial } from "@react-three/drei";

// export default function LoginPage() {
//   return (
//     <div className="relative w-screen h-screen bg-[#985179] flex justify-center items-center p-9">
     

//       {/* Form Container */}
//       <div className="relative z-10 w-full max-w-md p-8 bg-white rounded-3xl shadow-lg">
//         <h1 className="text-3xl font-bold text-[#985179] mb-6 text-center">
//           Sign Up
//         </h1>
//         <form className="flex flex-col gap-4">
//           <input
//             type="text"
//             placeholder="Full Name"
//             className="p-3 rounded-lg border border-[#EF7159]"
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             className="p-3 rounded-lg border border-[#EF7159]"
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             className="p-3 rounded-lg border border-[#EF7159]"
//           />
//           <button
//             type="submit"
//             className="bg-[#EF7159] text-white p-3 rounded-lg font-bold mt-2 hover:bg-[#985179] transition"
//           >
//             Sign Up
//           </button>
//         </form>

//         <div className="mt-6 text-center text-gray-500">or sign up with</div>
//         <div className="flex justify-center gap-4 mt-4">
//           <button className="bg-[#3b5998] text-white px-4 py-2 rounded-lg font-bold">
//             Facebook
//           </button>
//           <button className="bg-[#DB4437] text-white px-4 py-2 rounded-lg font-bold">
//             Google
//           </button>
//           <button className="bg-[#1DA1F2] text-white px-4 py-2 rounded-lg font-bold">
//             Twitter
//           </button>
//         </div>

//         <div className="mt-6 text-center text-gray-500">
//           Already have an account?{" "}
//           <a href="#" className="text-[#EF7159] font-bold">
//             Login
//           </a>
//         </div>
//       </div>




//        {/* 3D Background */}
//       <Canvas className="absolute top-0 left-0 w-full h-full">
//         <ambientLight intensity={0.5} />
//         <directionalLight position={[2, 5, 2]} intensity={1} />
//         <Suspense fallback={null}>
//           <Sphere args={[1.5, 64, 64]} scale={2}>
//             <MeshDistortMaterial
//               color="#EF7159"
//               attach="material"
//               distort={0.5}
//               speed={2}
//             />
//           </Sphere>
//         </Suspense>
//         <OrbitControls enableZoom={false} />
//       </Canvas>
//     </div>
//   );




// 2
  // npm install three @react-three/fiber @react-three/drei --legacy-peer-deps

// npm install vanta three

//   import React, { useEffect, useRef, useState } from "react";
// import * as THREE from "three";
// // import NET from "vanta/dist/vanta.net.min"; // You can choose net, waves, birds, etc.


// export default function LoginPage() {
//   const [vantaEffect, setVantaEffect] = useState(null);
//   const [showPassword, setShowPassword] = useState(false);
//   const vantaRef = useRef(null);

//   useEffect(() => {
//     if (!vantaEffect) {
//       setVantaEffect(

      

//         NET({
//           el: vantaRef.current,
//           THREE: THREE,
//           mouseControls: true,
//           touchControls: true,
//           minHeight: 200.0,
//           minWidth: 200.0,
//           scale: 1.0,
//           scaleMobile: 1.0,
//           color: 0xef7159,
//           backgroundColor: 0x3c5879,
//           points: 10.0,
//           maxDistance: 20.0,
//           spacing: 15.0,
//         })

        
//       );
//     }
//     return () => {
//       if (vantaEffect) vantaEffect.destroy();
//     };
//   }, [vantaEffect]);

//   return (
//     <div ref={vantaRef} className="w-screen h-screen flex justify-center items-center p-6 relative">
//       {/* Form Container */}
//       <div className="relative z-10 w-full max-w-md p-8 bg-white/20 backdrop-blur-md rounded-3xl shadow-lg">
//         <h1 className="text-3xl font-bold text-white mb-6 text-center">
//           Sign Up
//         </h1>
//         <form className="flex flex-col gap-4">
//           <input
//             type="text"
//             placeholder="Full Name"
//             className="p-3 rounded-lg border border-white/50 bg-white/30 text-white placeholder-white/70"
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             className="p-3 rounded-lg border border-white/50 bg-white/30 text-white placeholder-white/70"
//           />
//           <div className="relative">
//             <input
//               type={showPassword ? "text" : "password"}
//               placeholder="Password"
//               className="w-full p-3 rounded-lg border border-white/50 bg-white/30 text-white placeholder-white/70"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-1/2 -translate-y-1/2 text-white font-bold"
//             >
//               {showPassword ? "Hide" : "Show"}
//             </button>
//           </div>
//           <button
//             type="submit"
//             className="bg-[#EF7159] text-white p-3 rounded-lg font-bold mt-2 hover:bg-[#985179] transition"
//           >
//             Sign Up
//           </button>
//         </form>

//         <div className="mt-6 text-center text-white/80">or sign up with</div>
//         <div className="flex justify-center gap-4 mt-4">
//           <button className="bg-[#3b5998] text-white px-4 py-2 rounded-lg font-bold">
//             Facebook
//           </button>
//           <button className="bg-[#DB4437] text-white px-4 py-2 rounded-lg font-bold">
//             Google
//           </button>
//           <button className="bg-[#1DA1F2] text-white px-4 py-2 rounded-lg font-bold">
//             Twitter
//           </button>
//         </div>

//         <div className="mt-6 text-center text-white/80">
//           Already have an account?{" "}
//           <a href="#" className="text-[#EF7159] font-bold">
//             Login
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// }



// 3
// import * as THREE from "three";
// // import NET from "vanta/dist/vanta.net.min";
// import BIRDS from "https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.birds.min.js";
// import React, { useEffect, useRef, useState } from "react";

// export default function LoginPage() {
//   const [showPassword, setShowPassword] = useState(false);
//   const vantaRef = useRef(null);
//   const vantaEffectRef = useRef(null);

//   useEffect(() => {
//     if (!vantaEffectRef.current && window.VANTA) {
//       vantaEffectRef.current = window.VANTA.BIRDS({
//         el: vantaRef.current,
//         mouseControls: true,
//         touchControls: true,
//         gyroControls: false,
//         minHeight: 200.0,
//         minWidth: 200.0,
//         scale: 1.0,
//         scaleMobile: 1.0,
//         backgroundColor:0x7192f,
//         birdSize: 1.8,
//         quantity: 5,
//         backgroundAlpha: 0.87,
//         separation: 29.00,
//         color1: 0xff0000,
//          color2:0xd1ff,

//       });
//     }

//     return () => {
//       if (vantaEffectRef.current) {
//         vantaEffectRef.current.destroy();
//       }
//     };
//   }, []);

//   return (
//     <div ref={vantaRef} className="w-screen h-screen flex justify-center items-center p-6 relative">
//       {/* Form Container */}
//       <div className="relative z-10 w-full max-w-md p-8 bg-white/20 backdrop-blur-md rounded-3xl shadow-lg">
//         <h1 className="text-3xl font-bold text-white mb-6 text-center">
//           Sign Up
//         </h1>
//         <form className="flex flex-col gap-4">
//           <input
//             type="text"
//             placeholder="Full Name"
//             className="p-3 rounded-lg border border-white/50 bg-white/30 text-white placeholder-white/70"
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             className="p-3 rounded-lg border border-white/50 bg-white/30 text-white placeholder-white/70"
//           />
//           <div className="relative">
//             <input
//               type={showPassword ? "text" : "password"}
//               placeholder="Password"
//               className="w-full p-3 rounded-lg border border-white/50 bg-white/30 text-white placeholder-white/70"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-1/2 -translate-y-1/2 text-white font-bold"
//             >
//               {showPassword ? "Hide" : "Show"}
//             </button>
//           </div>
//           <button
//             type="submit"
//             className="bg-[#EF7159] text-white p-3 rounded-lg font-bold mt-2 hover:bg-[#985179] transition"
//           >
//             Sign Up
//           </button>
//         </form>

//         <div className="mt-6 text-center text-white/80">or sign up with</div>
//         <div className="flex justify-center gap-4 mt-4">
//           <button className="bg-[#3b5998] text-white px-4 py-2 rounded-lg font-bold">
//             Facebook
//           </button>
//           <button className="bg-[#DB4437] text-white px-4 py-2 rounded-lg font-bold">
//             Google
//           </button>
//           <button className="bg-[#1DA1F2] text-white px-4 py-2 rounded-lg font-bold">
//             Twitter
//           </button>
//         </div>

//         <div className="mt-6 text-center text-white/80">
//           Already have an account?{" "}
//           <a href="#" className="text-[#EF7159] font-bold">
//             Login
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// }






// 4
import React, { useEffect, useRef, useState } from "react";
import { FaGoogle, FaFacebookF, FaTwitter } from "react-icons/fa";


import {
  getAuth,
  GoogleAuthProvider,
  FacebookAuthProvider,
  TwitterAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "./firebase"; // your firebase config

export default function LoginPage({ onLogin }) {
  const [mode, setMode] = useState("signup");
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const vantaRef = useRef(null);
  const vantaEffectRef = useRef(null);

  // VANTA BACKGROUND
  useEffect(() => {
  const timeout = setTimeout(() => {
    if (!vantaEffectRef.current && window.VANTA && window.THREE) {
      vantaEffectRef.current = window.VANTA.BIRDS({
        el: vantaRef.current,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        backgroundColor:0x7192f,
        birdSize: 1.8,
        quantity: 5,
        backgroundAlpha: 0.87,
        separation: 29.00,
        color1: 0xff0000,
         color2:0xd1ff,
      });
    }
  }, 100); // small delay

  return () => vantaEffectRef.current?.destroy();
}, []);


  // INPUT HANDLER
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT HANDLER
  const handleSubmit = (e) => {
    e.preventDefault();

    // SIGNUP
    if (mode === "signup") {
      if (form.password !== form.confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      localStorage.setItem("user", JSON.stringify(form));
      alert("Signup successful! Please login.");
      setMode("login");
      return;
    }

    // LOGIN
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (
      savedUser &&
      savedUser.email === form.email &&
      savedUser.password === form.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      onLogin();
    } else {
      alert("Invalid email or password");
    }
  };

  // FORGOT PASSWORD
  const forgotPassword = async () => {
    if (!form.email) {
      alert("Enter your email first");
      return;
    }
    await sendPasswordResetEmail(auth, form.email);
    alert("Password reset email sent");
  };

  // SOCIAL LOGIN
  const socialLogin = async (provider) => {
    await signInWithPopup(auth, provider);
    localStorage.setItem("isLoggedIn", "true");
    onLogin();
  };

  return (

    <div
  ref={vantaRef}
  className="fixed top-0 left-0 w-screen h-screen z-0"
>
  <div className="relative z-10 w-full max-w-md p-8 bg-white/20 backdrop-blur-md rounded-3xl shadow-lg mx-auto mt-20">
  

    
     
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          {mode === "signup" ? "Sign Up" : "Login"}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {mode === "signup" && (
            <input
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="p-3 rounded-lg bg-white/30 text-white"
            />
          )}

          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="p-3 rounded-lg bg-white/30 text-white"
          />

          <input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            onChange={handleChange}
            className="p-3 rounded-lg bg-white/30 text-white"
          />

          {mode === "signup" && (
            <input
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              onChange={handleChange}
              className="p-3 rounded-lg bg-white/30 text-white"
            />
          )}

          {mode === "login" && (
            <button
              type="button"
              onClick={forgotPassword}
              className="text-sm text-right text-white/80"
            >
              Forgot Password?
            </button>
          )}

          <button className="bg-[#EF7159] text-white p-3 rounded-lg font-bold">
            {mode === "signup" ? "Sign Up" : "Login"}
          </button>
        </form>

        {/* SOCIAL LOGIN */}
        <div className="flex justify-center gap-4 mt-6">
          <button onClick={() => socialLogin(new GoogleAuthProvider())}>
            <FaGoogle className="text-white text-3xl" />
          </button>
          <button onClick={() => socialLogin(new FacebookAuthProvider())}>
            <FaFacebookF className="text-yellow-400 text-3xl" />
          </button>
          <button onClick={() => socialLogin(new TwitterAuthProvider())}>
            <FaTwitter className="text-blue-400 text-3xl" />
          </button>
        </div>

        <div className="mt-6 text-center text-white">
          {mode === "signup" ? "Already have an account?" : "Don't have an account?"}
          <button
            onClick={() => setMode(mode === "signup" ? "login" : "signup")}
            className="text-[#EF7159] font-bold ml-2"
          >
            {mode === "signup" ? "Login" : "Sign Up"}
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from "react";

import { FcGoogle } from "react-icons/fc";
import { MdFacebook } from "react-icons/md";
import { SiGmail } from "react-icons/si";

const login = () => {
  const [isLoginPage, setIsLoginPage] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const formHandler = (e) => {
    e.preventDefault();

    console.log({ name: name, email: email, password: password });

    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <section className="py-16">
      <div className="max-w-full px-4 sm:px-6 lg-px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 px-3 space-y-10 ">
          <div className="space-y-5 text-white ">
            {/* Intro Part */}
            <img
              className="rounded-full  md:h-50 md:w-50 sm:text-center  w-full"
              src="https://pbs.twimg.com/profile_images/1656973189904502785/UsTtyQit_400x400.jpg"
            />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold ">
              Hey, Hello!
            </h1>
            <p className="text-2xl md:text-3xl ">
              Join The Waitlist For The Design System
            </p>
            <p className=" text-gray-200 ">
              We Provide all the advantage that can simplify all your financial
              transactions with out any further requirements{" "}
            </p>
          </div>

          <form
            onSubmit={formHandler}
            className="bg-white min-h-1/2 rounded-2xl p-7 space-y-5 w-full max-w-md "
          >
            <div className="text-center space-y-3">
              <h1 className="font-semibold text-2xl sm:text:3xl md:text-4xl text-[#4F46E5]  ">
                Welcome Back
              </h1>
              <p className="text-gray-500 font-medium text-sm">
                Let's get started with your 30 days free trail.
              </p>
            </div>

            <div className="my-8 space-y-5 flex flex-col">
              {isLoginPage === false && (
                <input
                  type="text"
                  placeholder="Name"
                  className="border-2 border-gray-300 rounded-md px-4 focus:outline-none focus:ring-2 focus:ring-blur-500  h-11 w-full max-w-sm"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                />
              )}
              <input
                type="text"
                placeholder="Email"
                className="border-2 border-gray-300 rounded-md px-4 focus:outline-none focus:ring-2 focus:ring-blur-500  h-11 w-full max-w-sm"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
              <input
                type="password"
                placeholder="Password"
                className="border-2 border-gray-300 rounded-md px-4 focus:outline-none focus:ring-2 focus:ring-blur-500  h-11 w-full max-w-sm"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />
            </div>
            <div className="flex flex-col space-y-3 ">
              <span className=" text-purple-600 font-semibold">
                Forget Password
              </span>
              <button
                type="submit"
                className="h-11 bg-[#4F46E5] text-white rounded-md text-center px-4 w-full hover:bg-purple-500 transition-all hover:scale-105 cursor-pointer "
              >
                {isLoginPage ? "Login" : "Sign Up"}
              </button>
            </div>
            <div className="flex items-center gap-2">
              <hr className="w-[50%] text-gray-400 " />
              <p>OR</p>
              <hr className="w-[50%] text-gray-400  " />
            </div>

            <div className="w-full flex justify-between ">
              <button className="flex items-center gap-2 cursor-pointer ">
                <FcGoogle size={30} />
                Google
              </button>
              <button className="flex items-center gap-2 cursor-pointer ">
                <SiGmail size={25} className="text-red-500" />
                Mail
              </button>

              <button className="flex items-center gap-2 cursor-pointer ">
                <MdFacebook size={30} className="text-blue-600" />
                Google
              </button>
            </div>
            <p className="font-semibold text-gray-500">
              Don't have an account ?{" "}
              <span
                className="text-blue-600 cursor-pointer "
                onClick={() => setIsLoginPage(!isLoginPage)}
              >
                {isLoginPage ? "Sign Up" : "Login"}
              </span>{" "}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default login;

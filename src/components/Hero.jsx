import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center text-center bg-black"
      style={{
        backgroundImage: `url('/1.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      {/* Content */}
      <div className="relative z-10 px-5">
        <h1 className="title-font sm:text-5xl text-4xl mb-6 font-bold text-white">
          Hi, I'm <span className="text-cyan-400">Koushik </span>
          <br /> I'm a Frontend Developer
        </h1>
        <p className="mb-8 leading-relaxed max-w-2xl mx-auto text-gray-300">
          I’m a passionate developer focused on crafting clean, user-friendly
          experiences with cutting-edge technologies.
        </p>
        <div className="flex justify-center">
          <a
            href="#projects"
            className="inline-flex text-white bg-cyan-500 border-0 py-2 px-6 focus:outline-none hover:bg-cyan-400 rounded text-lg"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="ml-4 inline-flex text-gray-400 bg-gray-800 border-0 py-2 px-6 focus:outline-none hover:bg-gray-700 hover:text-white rounded text-lg"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

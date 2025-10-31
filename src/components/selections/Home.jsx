import { RevealOnScroll } from "../RevealOnScroll";
import me from "../../assets/profile.jpg"; 

export const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-black pt-20"
    >
      <RevealOnScroll>
        <div
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10
                     bg-[rgba(15,15,15,0.85)] border border-green-500/40 
                     rounded-2xl shadow-[0_0_25px_rgba(34,197,94,0.3)] 
                     p-10 md:p-16 items-center backdrop-blur-sm"
        >
          {/* Left Side - Image */}
          <div className="flex justify-center">
            <div
              className="w-60 h-60 md:w-80 md:h-80 overflow-hidden 
                         border-4 border-green-500 rounded-2xl
                         shadow-[0_0_25px_rgba(34,197,94,0.5)]"
            >
              <img
                src={me}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="text-center md:text-left text-white space-y-6">
            <h1
              className="text-4xl md:text-6xl font-bold 
                         bg-linear-to-r from-green-400 to-lime-300 
                         bg-clip-text text-transparent"
            >
              Hi, I'm Kristian Kyle Madridejo
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed max-w-md">
              I'm from the Philippines and currently an undergraduate student
              pursuing a Bachelor of Science in Computer Science.
            </p>

            <div className="flex justify-center md:justify-start space-x-4">
              <a
                href="#projects"
                className="bg-green-500 text-black py-3 px-6 rounded font-medium
                           transition transform hover:-translate-y-1 
                           hover:shadow-[0_0_20px_rgba(34,197,94,0.7)]"
              >
                Know Me More
              </a>
              <a
                href="#contact"
                className="border border-green-500/60 text-green-400 py-3 px-6 rounded font-medium 
                           transition transform hover:-translate-y-1 
                           hover:shadow-[0_0_20px_rgba(34,197,94,0.7)] 
                           hover:bg-green-500/10"
              >
                Visit Me Via
              </a>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

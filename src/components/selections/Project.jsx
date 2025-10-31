import { RevealOnScroll } from "../RevealOnScroll";
import gymImg from "../../assets/gyme.jpg";
import billiardImg from "../../assets/billiard.jpg";
import joggingImg from "../../assets/Jogging.jpg";
import comshop from "../../assets/editor.jpg";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20 bg-black"
    >
      <RevealOnScroll>
        <div className="max-w-6xl mx-auto px-6">
          <h2
            className="text-3xl md:text-4xl font-bold mb-12 text-center 
                       bg-linear-to-r from-green-400 to-lime-300 
                       bg-clip-text text-transparent"
          >
            My Hobbies
          </h2>

          {/* ✅ Uniform grid with equal height cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Hobby Card Template */}
            {[
              {
                title: "Gym — My Lifestyle Choice",
                desc: "Because this is my daily lifestyle and my passion.",
                img: gymImg,
              },
              {
                title: "Billiard — Strategic & Decisive",
                desc: "I play billiard for fun  and have cool ways to explore my limits.",
                img: billiardImg,
              },
              {
                title: "Jogging — For Balance & Focus",
                desc: "I jog for the same reasons I play billiard to stay active and maintain balance.",
                img: joggingImg,
              },
              {
                title: "Gaming — My Childhood Passion",
                desc: "I’ve loved playing console and PC games since I was a child it’s part of who I am.",
                img: comshop,
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex flex-col justify-between p-6 rounded-2xl 
                           bg-[rgba(15,15,15,0.85)] border border-green-500/30 
                           hover:border-green-400/60 hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] 
                           transition-all duration-300"
              >
                <div>
                  <h3
                    className="text-xl md:text-2xl font-bold mb-3 
                               bg-linear-to-r from-green-400 to-lime-300 
                               bg-clip-text text-transparent"
                  >
                    {item.title}
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {item.desc}
                    <br />
                    <span className="text-green-400 font-semibold">— Kristian Kyle</span>
                  </p>
                </div>

                <div className="flex justify-center mt-auto">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-xl 
                               border border-green-600/50 
                               shadow-[0_0_15px_rgba(34,197,94,0.4)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

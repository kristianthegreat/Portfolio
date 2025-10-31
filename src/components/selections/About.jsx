import { RevealOnScroll } from "../RevealOnScroll";


export const About = () => {
  const frontendSkills = ["React.js", "TailwindCSS", "HTML5", "CSS3", "JavaScript"];
  const backendSkills = ["PHP", "MySQL", "MongoDB"];

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center py-20 px-4 bg-black"
    >
      <RevealOnScroll>
        <div className="max-w-5xl w-full bg-[rgba(15,15,15,0.85)] border border-green-500/30 rounded-2xl shadow-[0_0_25px_rgba(34,197,94,0.3)] p-10 md:p-16 backdrop-blur-sm">

          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center 
                         bg-linear-to-r from-green-400 to-lime-300 
                         bg-clip-text text-transparent">
            About Me
          </h2>

         <p className="text-gray-300 mb-8 leading-relaxed text-center md:text-left">
            I’m a passionate individual who believes in growth through discipline, creativity,
            and connection. As a <span className="text-green-400 font-semibold">leader</span>,
            I value teamwork and motivation — helping others unlock their full potential.
            <br /><br />
            Outside of tech, I work as a 
            <span className="text-green-400 font-semibold"> fitness instructor</span> and
            <span className="text-green-400 font-semibold"> vlogger</span>, inspiring people
            to move, think, and live with energy and confidence. I also enjoy being a
            <span className="text-green-400 font-semibold"> promoter</span>, sharing good ideas
            and helping others discover opportunities that can improve their lives.
            <br /><br />
            My vision is to blend physical health, digital creativity, and leadership into one
            purpose — to motivate others to push their limits, whether in the gym or in life.
            <span className="italic block mt-4 text-green-400">
              “Discipline creates power — and power fuels change.”
            </span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Games */}
            <div className="p-6 rounded-xl border border-green-500/30 bg-[rgba(10,20,10,0.6)] text-center hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition">
              <h3 className="text-xl font-bold mb-4 text-green-400">🕹️ Games I Played</h3>
              <ul className="list-disc list-inside text-gray-300 text-left space-y-2">
                <li><strong className="text-green-300">L4D2</strong></li>
                <li><strong className="text-green-300">CrossFire</strong></li>
                <li><strong className="text-green-300">Mobile Legends</strong></li>
              </ul>
            </div>

            <div className="p-6 rounded-xl border border-green-500/30 bg-[rgba(10,20,10,0.6)] text-center hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition">
              <h3 className="text-xl font-bold mb-4 text-green-400">Life Goals</h3>
              <ul className="list-disc list-inside text-gray-300 text-left space-y-2">
                <li><strong className="text-green-300">💸 Stability</strong></li>
                <li><strong className="text-green-300">🌟 Fame</strong></li>
                <li><strong className="text-green-300">🧔 Best Tito</strong></li>
                <li><strong className="text-green-300">🚀 Success</strong></li>
                <li><strong className="text-green-300">🤝 Gratitude</strong></li>
              </ul>
            </div>

            {/* School */}
            <div className="p-6 rounded-xl border border-green-500/30 bg-[rgba(10,20,10,0.6)] text-center hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition">
              <h3 className="text-xl font-bold mb-4 text-green-400">🏫 School</h3>
              <ul className=" text-gray-300 space-y-2">
                <li>
                  <strong>B.S. in Computer Science </strong>
                  <span className="italic text-green-400">Undergraduate</span>
                  <br />
                  <span className="text-lime-400">Cavite State University, Bacoor City</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </RevealOnScroll>
    </section>
  );
};

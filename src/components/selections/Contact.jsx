import { RevealOnScroll } from "../RevealOnScroll";

export const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center py-20 bg-black"
    >
      <RevealOnScroll>
        <div className="max-w-6xl mx-auto px-6">
          {/* Section Title */}
          <h2
            className="text-3xl md:text-4xl font-bold mb-12 text-center 
                       bg-linear-to-r from-green-400 to-lime-300 
                       bg-clip-text text-transparent"
          >
            Contact
          </h2>

          {/* Contact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative">
            {/* Vertical Divider */}
            <div className="hidden md:block absolute top-0 left-1/2 transform -translate-x-1/2 w-2px h-full 
                            bg-linear-to-b from-green-500/20 via-emerald-400/60 to-green-500/20 
                            rounded-full shadow-[0_0_20px_rgba(34,197,94,0.3)]" />

            {/* Left Column */}
            <div className="flex flex-col gap-10">
              {/* Email */}
              <div
                className="p-6 rounded-2xl bg-[rgba(15,15,15,0.85)] 
                           border border-green-500/30 
                           hover:border-green-400/60 
                           hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] 
                           transition-all duration-300"
              >
                <h3
                  className="text-2xl font-bold mb-3 
                             bg-linear-to-r from-green-400 to-lime-300 
                             bg-clip-text text-transparent"
                >
                  Email
                </h3>
                <p className="text-gray-300">madridejo.kristian@gmail</p>
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-10">
              {/* Facebook */}
              <div
                className="p-6 rounded-2xl bg-[rgba(15,15,15,0.85)] 
                           border border-green-500/30 
                           hover:border-green-400/60 
                           hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] 
                           transition-all duration-300"
              >
                <h3
                  className="text-2xl font-bold mb-3 
                             bg-linear-to-r from-green-400 to-lime-300 
                             bg-clip-text text-transparent"
                >
                  Facebook
                </h3>
                <p className="text-gray-300">
                  facebook.com/kristian.madridejo.7
                </p>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

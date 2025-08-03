import React from "react";
import {
  FaCode,
  FaRocket,
  FaUsers,
  FaShieldAlt,
} from "react-icons/fa";

const WhyBookWithUs: React.FC = () => {
  return (
    <section className="relative rounded-lg bg-gradient-to-r from-[#4338ca] to-[#a78bfa] py-24 px-6 text-white text-center overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative z-10 max-w-6xl mx-auto">
        <h1 className="font-playfair text-5xl font-extrabold mb-6 uppercase tracking-widest drop-shadow-xl">
          Why <span className="text-white">Choose NOR</span>
        </h1>
        <p className="text-xl mb-10 max-w-4xl mx-auto font-light leading-relaxed">
          Ideas in. Magic out. Built insanely fast. Experiences that matter.
          At NOR, we turn imagination into reality, crafting scalable digital systems at lightning speed to power the future.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="bg-white/20 p-8 rounded-xl backdrop-blur-lg hover:scale-[1.02] transition-transform duration-300 ease-in-out shadow-lg border border-white/30">
            <FaRocket className="text-5xl text-white mx-auto mb-4 drop-shadow-md" />
            <h2 className="text-2xl font-bold">Think It. We Build It.</h2>
            <p className="text-md mt-2">
              Bringing your ideas to life, just like seeds growing into forests.
            </p>
          </div>

          <div className="bg-white/20 p-8 rounded-xl backdrop-blur-lg hover:scale-[1.02] transition-transform duration-300 ease-in-out shadow-lg border border-white/30">
            <FaCode className="text-5xl text-white mx-auto mb-4 drop-shadow-md" />
            <h2 className="text-2xl font-bold">Built Insanely Fast</h2>
            <p className="text-md mt-2">
              We craft scalable digital systems at lightning speed without compromising quality.
            </p>
          </div>

          <div className="bg-white/20 p-8 rounded-xl backdrop-blur-lg hover:scale-[1.02] transition-transform duration-300 ease-in-out shadow-lg border border-white/30">
            <FaUsers className="text-5xl text-white mx-auto mb-4 drop-shadow-md" />
            <h2 className="text-2xl font-bold">Start Bold. Stay Real.</h2>
            <p className="text-md mt-2">
              We welcome bold visions, turn them real, and keep them real.
            </p>
          </div>

          <div className="bg-white/20 p-8 rounded-xl backdrop-blur-lg hover:scale-[1.02] transition-transform duration-300 ease-in-out shadow-lg border border-white/30">
            <FaShieldAlt className="text-5xl text-white mx-auto mb-4 drop-shadow-md" />
            <h2 className="text-2xl font-bold">
              Experiences That Matter
            </h2>
            <p className="text-md mt-2">
              From client services to independent ventures, we create experiences that truly matter.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyBookWithUs;

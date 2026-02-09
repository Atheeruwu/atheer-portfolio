import { RevealOnScroll } from "../RevealOnScroll";
import Lottie from "lottie-react";
import wavingAnimation from "../../assets/Happy International Polar Bear Day!.json";

export const Home = () => {
  const confettiPieces = [
    { left: "5%", delay: "-1s", duration: "8s", spin: "320deg" },
    { left: "12%", delay: "-3s", duration: "10s", spin: "420deg" },
    { left: "20%", delay: "-5s", duration: "9s", spin: "300deg" },
    { left: "28%", delay: "-2s", duration: "11s", spin: "380deg" },
    { left: "36%", delay: "-6s", duration: "9.5s", spin: "360deg" },
    { left: "44%", delay: "-4s", duration: "8.5s", spin: "280deg" },
    { left: "52%", delay: "-1.5s", duration: "10.5s", spin: "400deg" },
    { left: "60%", delay: "-3.5s", duration: "9.2s", spin: "340deg" },
    { left: "68%", delay: "-5.5s", duration: "10.8s", spin: "360deg" },
    { left: "76%", delay: "-2.5s", duration: "8.8s", spin: "300deg" },
    { left: "84%", delay: "-6.5s", duration: "11.2s", spin: "420deg" },
    { left: "92%", delay: "-4.5s", duration: "9.7s", spin: "320deg" },
    { left: "9%", delay: "-7s", duration: "10.2s", spin: "380deg" },
    { left: "25%", delay: "-2.2s", duration: "8.6s", spin: "300deg" },
    { left: "41%", delay: "-6.2s", duration: "11s", spin: "410deg" },
    { left: "57%", delay: "-3.2s", duration: "9.3s", spin: "330deg" },
    { left: "73%", delay: "-5.2s", duration: "10.6s", spin: "360deg" },
    { left: "89%", delay: "-1.2s", duration: "8.9s", spin: "290deg" },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <div className="confetti absolute inset-0 -z-10">
        {confettiPieces.map((piece, index) => (
          <span
            key={index}
            className="confetti-piece"
            style={{
              left: piece.left,
              "--delay": piece.delay,
              "--duration": piece.duration,
              "--spin": piece.spin,
            }}
          />
        ))}
      </div>
      <RevealOnScroll>
        <div className="z-10 px-4 w-full max-w-5xl mx-auto">
          <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
            <div className="text-center md:text-left md:max-w-xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-right">
            Hi, I am Ather amawaldi
          </h1>

          <p className="tex-gray-400 text-lg mb-6 max-w-lg mx-auto"></p>
          <h2 className="text-xl md:text-2xl font-semibold mb-3 text-white">
            Why should you hire me?
          </h2>
          <p className="text-gray-300 text-base md:text-lg mb-8 max-w-lg mx-auto">
            As I am hardworking engineer with python, devOps skills. I am always
            seeking more challenges and open to learn new technology, MY GOAL IS
            ALWAYS good performance, clean design, and solving real problems
            that matter to users.
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="#projects"
              className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.4)]"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200 
             hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.2)] hover:bg-blue-500/10"
            >
              Contact Me
            </a>
          </div>
        </div>
            <div className="w-full md:w-[360px] lg:w-[420px]">
              <Lottie
                animationData={wavingAnimation}
                loop
                autoplay
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

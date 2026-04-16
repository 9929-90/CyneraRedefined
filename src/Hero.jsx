import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600&display=swap');
        .hero-root { font-family: 'Open Sans', sans-serif; }
      `}</style>

      <section className="hero-root relative w-full bg-white overflow-hidden pt-3">
        {/* Animated background blobs */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-48 h-48 md:w-72 md:h-72 bg-red-100/30 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute bottom-10 right-10 w-64 h-64 md:w-96 md:h-96 bg-blue-100/20 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-1/2 left-1/4 w-48 h-48 md:w-64 md:h-64 bg-purple-100/20 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        {/* Dot grid overlay */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `radial-gradient(circle, #ef4444 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">

            {/* Left — Text */}
            <div className="flex flex-col space-y-6 text-center lg:text-left">

              <div className={`transform transition-all duration-1000 ease-out ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
                <h1 style={{ fontWeight: 300, lineHeight: 1.15, letterSpacing: "0.01em" }}
                  className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl text-gray-900">
                  <span className="inline-block text-red-600 animate-pulse">
                    Innovation
                  </span>
                  <br />
                  <span className="inline-block mt-2">in every</span>
                </h1>
              </div>

              <div className={`transform transition-all duration-1000 ease-out delay-200 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
                <h2 style={{ fontWeight: 300 }} className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-gray-800">
                  Security <span className="text-red-600">Layer</span>
                </h2>
              </div>

              <div className={`transform transition-all duration-1000 ease-out delay-400 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
                <p style={{ fontWeight: 300 }} className="text-lg sm:text-xl md:text-2xl text-gray-600 leading-relaxed">
                  Cynerasecurity helps enterprises stay ahead of evolving cyber
                  threats with innovative solutions and round-the-clock expert
                  support.
                </p>
              </div>

              {/* Mobile image */}
              <div className="flex justify-center lg:hidden mt-4">
                <img
                  src="/6538623.jpg"
                  alt="cynerasecurity Solutions"
                  className="w-full max-w-sm h-auto object-contain rounded-2xl"
                />
              </div>

              {/* CTA Buttons */}
              <div className={`transform transition-all duration-1000 ease-out delay-500 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-6">
                  <button
                    style={{ fontFamily: "'Open Sans', sans-serif", fontWeight: 500 }}
                    className="group bg-gradient-to-r from-red-600 to-red-700 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-2xl hover:from-red-700 hover:to-red-800 hover:shadow-xl hover:shadow-red-600/25 transform hover:-translate-y-1 transition-all duration-300 ease-out flex items-center justify-center space-x-2"
                  >
                    <span className="text-lg">Get Started</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>

                  <button
                    style={{ fontFamily: "'Open Sans', sans-serif", fontWeight: 400 }}
                    className="group bg-white/80 backdrop-blur-sm text-gray-800 px-8 sm:px-10 py-3 sm:py-4 rounded-2xl border-2 border-gray-200 hover:border-red-600 hover:text-red-600 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 ease-out"
                  >
                    <span className="text-lg">Learn More</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right — Image (desktop) */}
            <div className="hidden lg:flex justify-center lg:justify-end">
              <div className={`w-full max-w-2xl transform transition-all duration-1200 ease-out delay-300 ${isVisible ? "translate-x-0 opacity-100 scale-100" : "translate-x-8 opacity-0 scale-95"}`}>
                <img
                  src="/6538623.jpg"
                  alt="cynerasecurity Solutions"
                  className="w-full h-auto max-h-[650px] object-contain rounded-3xl"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
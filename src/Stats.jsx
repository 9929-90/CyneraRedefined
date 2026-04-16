import React, { useState, useEffect } from 'react';

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedNumbers, setAnimatedNumbers] = useState({});

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    {
      targetNumber: 500,
      suffix: "",
      label: "Security Threats Neutralized"
    },
    {
      targetNumber: 99.9,
      suffix: "%",
      label: "Uptime Protection Rate"
    },
    {
      targetNumber: 10,
      suffix: "+",
      label: "Enterprise Clients Secured"
    },
    {
      targetNumber: 24,
      suffix: "/7",
      label: "Threat Monitoring Coverage"
    }
  ];

  const animateNumber = (targetNumber, index, isDecimal = false) => {
    let startNumber = 1;
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = (targetNumber - startNumber) / steps;
    let currentNumber = startNumber;
    
    const timer = setInterval(() => {
      currentNumber += increment;
      
      if (currentNumber >= targetNumber) {
        currentNumber = targetNumber;
        clearInterval(timer);
      }
      
      setAnimatedNumbers(prev => ({
        ...prev,
        [index]: isDecimal ? currentNumber.toFixed(1) : Math.floor(currentNumber)
      }));
    }, duration / steps);
  };

  useEffect(() => {
    if (isVisible) {
      stats.forEach((stat, index) => {
        setTimeout(() => {
          animateNumber(stat.targetNumber, index, stat.targetNumber % 1 !== 0);
        }, 800 + index * 200); // Stagger the animations
      });
    }
  }, [isVisible]);

  return (
    <section className="relative w-full bg-white from-gray-50 via-white to-red-50/30 overflow-hidden py-16 md:py-24">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-48 h-48 md:w-72 md:h-72 bg-red-100/30 rounded-full blur-3xl animate-pulse"></div>
        <div 
          className="absolute bottom-20 right-20 w-64 h-64 md:w-96 md:h-96 bg-red-100/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div 
          className="absolute top-1/2 left-1/4 w-48 h-48 md:w-64 md:h-64 bg-red-100/15 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle, #ef4444 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div
            className={`transform transition-all duration-1000 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <h1 className="text-4xl sm:text-4xl md:text-4xl xl:text-5xl font-light leading-tight tracking-wide text-gray-900 mb-6">
              <span className="text-red-600 bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
                STATS SHOWS 
              </span>
              <br />
              <span className="mt-2 inline-block">OUR COMPETENCY</span>
            </h1>
          </div>
          
          <div
            className={`transform transition-all duration-1000 ease-out delay-200 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-light leading-relaxed max-w-4xl mx-auto">
             As a trusted <span className="text-red-600 font-medium">Information Security Partner in India, </span>
               we help organizations build and manage efficient security programs that deliver maximum protection without requiring massive budgets.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className={`group relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-3xl p-10 md:p-12 text-center hover:border-red-600 hover:shadow-xl hover:shadow-red-600/25 transform hover:-translate-y-2 transition-all duration-300 ease-out ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{
                animationDelay: `${400 + index * 150}ms`,
                transitionDelay: `${400 + index * 150}ms`
              }}
            >
              {/* Number */}
              <h2 className="text-4xl sm:text-5xl md:text-5xl font-light mb-6 text-red-600 bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent group-hover:from-red-700 group-hover:to-red-800 transition-all duration-300 tabular-nums">
                {animatedNumbers[index] || 1}{stat.suffix}
              </h2>
              
              {/* Label */}
              <p className="text-lg md:text-xl xl:text-2xl text-gray-600 font-light leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                {stat.label}
              </p>
              
              {/* Professional border accent */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-red-600 to-red-700 rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div 
          className={`text-center mt-16 transform transition-all duration-1000 ease-out delay-700 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
        </div>
      </div>
    </section>
  );
};

export default Stats;
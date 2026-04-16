import React, { useState, useEffect } from 'react';

const Partners = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const partners = [
    {
      name: "Microsoft",
      logo: "Microsoft-Logo.png",
      alt: "Microsoft Logo"
    },
    {
      name: "Cisco",
      logo: "./CISCO.svg",
      alt: "Cisco Logo"
    },
    {
      name: "AWS",
      logo: "https://logos-world.net/wp-content/uploads/2021/08/Amazon-Web-Services-AWS-Logo.png",
      alt: "AWS Logo"
    },
    {
      name: "Citrix",
      logo: "./CITRIX.svg",
      alt: "Citrix Logo"
    },
    {
      name: "Trend Micro",
      logo: "./TRENDMICRO.svg",
      alt: "Trend Micro Logo"
    },
    {
      name: "Sophos",
      logo: "./SOPHOS.svg",
      alt: "Sophos Logo"
    },
    {
      name: "Fortinet",
      logo: "FORTINET.svg",
      alt: "Fortinet Logo"
    },
    {
      name: "Palo Alto",
      logo: "./PALOALTO.svg",
      alt: "Palo Alto Logo"
    },
    {
      name: "Zscaler",
      logo: "zscaler-logo.svg",
      alt: "Zscaler Logo"
    },
     {
      name: "Crowdstrike",
      logo: "CrowdStrike.svg",
      alt: "Crowdstrike Logo"
    },
     {
      name: "Forcepoint",
      logo: "Forcepoint_Logo.svg",
      alt: "ForcepointLogo"
    },
    {
      name: "Crowdstrike",
      logo: "Barracuda.svg",
      alt: "Crowdstrike Logo"
    },
    {
      name: "Crowdstrike",
      logo: "Checkpoint.svg",
      alt: "Crowdstrike Logo"
    },
    {
      name: "Crowdstrike",
      logo: "Splunk.svg",
      alt: "Crowdstrike Logo"
    },
    {
      name: "Crowdstrike",
      logo: "Tenable.svg",
      alt: "Crowdstrike Logo"
    },
    {
      name: "Crowdstrike",
      logo: "Qradar.svg",
      alt: "Crowdstrike Logo"
    },
  ];

  // Create 3 copies to ensure all partners are always visible
  const extendedPartners = [...partners, ...partners, ...partners];

  return (
    <section className="relative w-full bg-white py-16 md:py-20 overflow-hidden">
      {/* Subtle background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-20 w-32 h-32 bg-red-100/20 rounded-full blur-2xl animate-pulse"></div>
        <div 
          className="absolute bottom-10 left-20 w-40 h-40 bg-red-100/15 rounded-full blur-2xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div
            className={`transform transition-all duration-1000 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light leading-tight tracking-wide text-gray-900 mb-4">
              Our <span className="text-red-600 bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">Trusted Partners</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed max-w-3xl mx-auto">
              Collaborating with industry leaders to deliver comprehensive cybersecurity solutions
            </p>
          </div>
        </div>

        {/* Partners Slider Container */}
        <div className="relative overflow-hidden bg-white rounded-2xl p-8">
          {/* Gradient overlays for smooth edges */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-white from-gray-50/50 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-white from-gray-50/50 to-transparent z-10 pointer-events-none"></div>
          
          {/* Sliding container */}
          <div className="flex animate-slide-fast items-center">
            {extendedPartners.map((partner, index) => (
              <div
                key={index}
                className="flex-shrink-0 mx-4 lg:mx-6 flex items-center justify-center h-20 md:h-24 w-28 md:w-36 lg:w-44 group cursor-pointer"
              >
                <div className="relative w-full h-full flex items-center justify-center p-2 rounded-lg transition-all duration-300 group-hover:bg-white group-hover:shadow-lg group-hover:scale-105">
                  <img
                    src={partner.logo}
                    alt={partner.alt}
                    className="max-h-full max-w-full object-contain transition-all duration-300 group-hover:scale-110"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback for broken images
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback text for broken images */}
                  <div 
                    className="hidden items-center justify-center w-full h-full text-gray-600 font-medium text-sm"
                    style={{ display: 'none' }}
                  >
                    {partner.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom section */}
        <div 
          className={`text-center mt-12 transform transition-all duration-1000 ease-out delay-300 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed max-w-3xl mx-auto mb-4">
            Our partnerships are built on a foundation of trust and innovation, ensuring that our clients receive the best in cybersecurity expertise.
          </p>
          <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed max-w-3xl mx-auto">
            By working closely with these renowned organizations, we continuously enhance our capabilities to protect against evolving threats.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-seamless {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        
        .animate-slide-fast {
          animation: slide-seamless 30s linear infinite;
          width: max-content;
          display: flex;
        }
        
        .animate-slide-fast:hover {
          animation-play-state: paused;
        }

        /* Ensure smooth transitions and prevent layout shifts */
        .animate-slide-fast > div {
          transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
        }

        /* Custom hover effects for better visual feedback */
        .group:hover {
          z-index: 20;
        }
      `}</style>
    </section>
  );
};

export default Partners;
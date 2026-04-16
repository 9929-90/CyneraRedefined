import React from "react";
import { ArrowLeft } from "lucide-react";

const ManagedSecurityServices = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-thin tracking-tight text-gray-900 text-center mb-12">
          Managed Security Services
        </h2>

        {/* Intro */}
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          Our <span className="font-semibold">Managed Security Services (MSS)</span> provide 24/7 monitoring, proactive defense, and expert management of your security infrastructure — reducing your in-house workload while ensuring maximum protection.
        </p>
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          From firewalls and intrusion detection to endpoint protection and threat intelligence, our services safeguard your organization against evolving cyber threats, ensuring continuous security without requiring dedicated internal teams.
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">24/7 Security Monitoring</h3>
            <p className="text-gray-600">
              Continuous monitoring of networks, endpoints, and applications to detect and respond to threats in real time.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Firewall & Intrusion Detection</h3>
            <p className="text-gray-600">
              Managed firewalls and IDS/IPS systems to block malicious activity and protect critical assets from attacks.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Endpoint Protection</h3>
            <p className="text-gray-600">
              Safeguard laptops, servers, and mobile devices with managed anti-malware, EDR, and device security solutions.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Threat Intelligence & Hunting</h3>
            <p className="text-gray-600">
              Leverage global threat intelligence and proactive threat hunting to stay ahead of emerging cyber risks.
            </p>
          </div>
        </div>

        {/* CTA Back Button */}
        <div className="flex justify-center mt-12">
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-red-600 text-white font-medium hover:bg-red-700 shadow-md transition"
          >
            <ArrowLeft size={20} />
            Back to Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default ManagedSecurityServices;

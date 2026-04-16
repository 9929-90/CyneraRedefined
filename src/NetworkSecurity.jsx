import React from "react";
import { ArrowLeft } from "lucide-react";

const NetworkSecurity = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-thin tracking-tight text-gray-900 text-center mb-12">
          Network Security
        </h2>

        {/* Intro */}
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          Our <span className="font-semibold">Network Security</span> service safeguards your IT infrastructure with firewalls, intrusion prevention systems, and secure VPNs — ensuring that only authorized users can access critical resources.
        </p>
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          With continuous monitoring, real-time threat detection, and proactive mitigation, we help your organization stay resilient against both external and internal cyber threats.
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Firewalls & Intrusion Prevention</h3>
            <p className="text-gray-600">
              Protect your network perimeter with managed firewalls and advanced IPS technologies that block malicious traffic.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Secure VPN & Remote Access</h3>
            <p className="text-gray-600">
              Enable secure connectivity for remote employees and branch offices with encrypted VPN tunnels and strong authentication.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Network Monitoring</h3>
            <p className="text-gray-600">
              Gain real-time visibility into your network with 24/7 monitoring and anomaly detection to catch threats early.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Threat Mitigation & Response</h3>
            <p className="text-gray-600">
              Proactively contain and neutralize attacks with automated responses and expert-led incident handling.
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

export default NetworkSecurity;

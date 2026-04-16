import React from "react";
import { motion } from "framer-motion";
import { Network, Database, Lock, CheckCircle } from "lucide-react";
import BackButton from "./Back";
import ServiceHeader from "./ServiceHeader";
import FeatureCard from "./Feature";

const InfrastructureVAPT = () => {
  const handleBackClick = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <BackButton onClick={handleBackClick} />
        
        <ServiceHeader 
          icon={<Network size={64} />}
          headline="Infrastructure VAPT"
          description="Comprehensive infrastructure security assessment covering networks, servers, and IT systems to identify vulnerabilities and strengthen your entire technology foundation."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <FeatureCard 
            icon={<Network className="w-8 h-8" />}
            title="Network Security Testing"
            description="In-depth analysis of network architecture, firewall configurations, and segmentation strategies."
            delay={0.1}
          />
          <FeatureCard 
            icon={<Database className="w-8 h-8" />}
            title="Server & System Assessment"
            description="Comprehensive evaluation of operating systems, services, and server configurations for security gaps."
            delay={0.2}
          />
          <FeatureCard 
            icon={<Lock className="w-8 h-8" />}
            title="Wireless Security Audit"
            description="Assessment of wireless networks, access points, and mobile device security policies."
            delay={0.3}
          />
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-light text-slate-800 mb-6">Testing Scope</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-red-600 pl-4">
                <h4 className="font-semibold text-slate-800">External Infrastructure</h4>
                <p className="text-sm text-slate-600">Public-facing systems and services accessible from the internet</p>
              </div>
              <div className="border-l-4 border-orange-500 pl-4">
                <h4 className="font-semibold text-slate-800">Internal Network</h4>
                <p className="text-sm text-slate-600">Internal systems, servers, and network devices within your perimeter</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold text-slate-800">Cloud Infrastructure</h4>
                <p className="text-sm text-slate-600">Cloud services, containers, and virtual machine configurations</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-light text-slate-800 mb-6">Key Deliverables</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Executive summary with risk ratings</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Detailed vulnerability findings</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Remediation recommendations</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Network topology documentation</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Compliance gap analysis</span>
              </li>
            </ul>
          </div>
        </motion.div>

        <motion.div 
          className="bg-white rounded-2xl p-8 shadow-xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="text-3xl font-light text-slate-800 mb-8 text-center">Testing Methodology</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-red-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-red-600 font-bold text-lg">1</span>
              </div>
              <h4 className="text-lg font-semibold text-slate-800 mb-2">Discovery</h4>
              <p className="text-slate-600 text-sm">Network reconnaissance and asset identification</p>
            </div>
            <div className="text-center">
              <div className="bg-red-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-red-600 font-bold text-lg">2</span>
              </div>
              <h4 className="text-lg font-semibold text-slate-800 mb-2">Enumeration</h4>
              <p className="text-slate-600 text-sm">Service identification and banner grabbing</p>
            </div>
            <div className="text-center">
              <div className="bg-red-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-red-600 font-bold text-lg">3</span>
              </div>
              <h4 className="text-lg font-semibold text-slate-800 mb-2">Exploitation</h4>
              <p className="text-slate-600 text-sm">Controlled exploitation of identified vulnerabilities</p>
            </div>
            <div className="text-center">
              <div className="bg-red-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-red-600 font-bold text-lg">4</span>
              </div>
              <h4 className="text-lg font-semibold text-slate-800 mb-2">Reporting</h4>
              <p className="text-slate-600 text-sm">Comprehensive documentation and remediation guidance</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h2 className="text-2xl font-semibold mb-4">Strengthen Your Infrastructure</h2>
          <p className="mb-6 opacity-90">Comprehensive infrastructure testing to identify and eliminate security vulnerabilities.</p>
          <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-colors duration-300">
            Request Infrastructure Assessment
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default InfrastructureVAPT;
import React from "react";
import { motion } from "framer-motion";
import { Database, Shield, Lock, AlertTriangle, CheckCircle } from "lucide-react";
import BackButton from "./Back";
import ServiceHeader from "./ServiceHeader";
import FeatureCard from "./Feature";

const DataLossPrevention = () => {
  const handleBackClick = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <BackButton onClick={handleBackClick} />
        
        <ServiceHeader 
          icon={<Database size={64} />}
          headline="Data Loss Prevention (DLP)"
          description="Comprehensive data protection strategies to prevent unauthorized access, sharing, and exfiltration of sensitive information across all endpoints and networks."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <FeatureCard 
            icon={<Shield className="w-8 h-8" />}
            title="Content Discovery"
            description="Advanced scanning and classification of sensitive data across databases, file systems, and cloud storage platforms."
            delay={0.1}
          />
          <FeatureCard 
            icon={<Lock className="w-8 h-8" />}
            title="Policy Enforcement"
            description="Real-time monitoring and enforcement of data handling policies with automated response and remediation capabilities."
            delay={0.2}
          />
          <FeatureCard 
            icon={<AlertTriangle className="w-8 h-8" />}
            title="Incident Response"
            description="Immediate alerts and automated workflows for potential data breaches with detailed forensic capabilities."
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
            <h3 className="text-2xl font-light text-slate-800 mb-6">Data Classification</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-red-600 pl-4">
                <h4 className="font-semibold text-slate-800">Confidential</h4>
                <p className="text-sm text-slate-600">Highly sensitive data requiring maximum protection</p>
              </div>
              <div className="border-l-4 border-orange-500 pl-4">
                <h4 className="font-semibold text-slate-800">Internal</h4>
                <p className="text-sm text-slate-600">Business data for internal use only</p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-semibold text-slate-800">Public</h4>
                <p className="text-sm text-slate-600">Information suitable for public disclosure</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-light text-slate-800 mb-6">Protection Channels</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Email and messaging platforms</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">USB and removable storage devices</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Cloud storage and file sharing services</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Network traffic and web applications</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Print and document management systems</span>
              </li>
            </ul>
          </div>
        </motion.div>

        <motion.div 
          className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h2 className="text-2xl font-semibold mb-4">Protect Your Data Assets</h2>
          <p className="mb-6 opacity-90">Implement comprehensive DLP solutions to safeguard your most valuable information.</p>
          <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-colors duration-300">
            Start DLP Implementation
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default DataLossPrevention;
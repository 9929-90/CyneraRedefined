import React from "react";
import { motion } from "framer-motion";
import { Lock, Layers, Network, Zap } from "lucide-react";
import BackButton from "./Back";
import ServiceHeader from "./ServiceHeader";
import FeatureCard from "./Feature";

const DesignSecurityArchitecture = () => {
  const handleBackClick = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <BackButton onClick={handleBackClick} />
        
        <ServiceHeader 
          icon={<Lock size={64} />}
          headline="Security Architecture Design"
          description="Custom security architecture solutions designed to protect your enterprise against evolving cyber threats while enabling business growth and digital transformation."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <FeatureCard 
            icon={<Layers className="w-8 h-8" />}
            title="Multi-Layer Defense"
            description="Design comprehensive defense-in-depth strategies with multiple security layers to protect against sophisticated attacks."
            delay={0.1}
          />
          <FeatureCard 
            icon={<Network className="w-8 h-8" />}
            title="Zero Trust Architecture"
            description="Implementation of zero trust principles ensuring continuous verification and least privilege access across all systems."
            delay={0.2}
          />
          <FeatureCard 
            icon={<Zap className="w-8 h-8" />}
            title="Scalable Solutions"
            description="Future-ready architecture that scales with your business growth while maintaining optimal security posture."
            delay={0.3}
          />
        </div>

        <motion.div 
          className="bg-white rounded-2xl p-8 shadow-xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-3xl font-light text-slate-800 mb-8 text-center">Architecture Components</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-slate-800 mb-4">Network Security</h4>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  <span className="text-slate-600">Firewall and IPS/IDS configuration</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  <span className="text-slate-600">Network segmentation strategies</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  <span className="text-slate-600">VPN and secure remote access</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-slate-800 mb-4">Application Security</h4>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  <span className="text-slate-600">Secure coding practices integration</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  <span className="text-slate-600">API security and protection</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  <span className="text-slate-600">Web application firewalls</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h2 className="text-2xl font-semibold mb-4">Design Your Security Architecture</h2>
          <p className="mb-6 opacity-90">Let our experts create a tailored security architecture for your enterprise needs.</p>
          <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-colors duration-300">
            Start Architecture Planning
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default DesignSecurityArchitecture;
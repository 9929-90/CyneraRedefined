import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Target, Zap, BookOpen, Award, Users } from "lucide-react";
import BackButton from "./Back";
import ServiceHeader from "./ServiceHeader";

const VAPT = () => {
  const handleBackClick = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <BackButton onClick={handleBackClick} />
        
        <ServiceHeader 
          icon={<AlertTriangle size={64} />}
          headline="VAPT Services"
          description="Comprehensive Vulnerability Assessment and Penetration Testing to identify, exploit, and remediate security vulnerabilities before malicious actors can exploit them."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.div 
            className="bg-white rounded-2xl p-8 shadow-xl"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-light text-slate-800 mb-6 flex items-center">
              <Target className="w-8 h-8 text-red-600 mr-3" />
              Vulnerability Assessment
            </h3>
            <p className="text-slate-600 mb-6">Systematic identification and classification of security vulnerabilities across your infrastructure, applications, and systems.</p>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600" />
                <span className="text-slate-600">Automated vulnerability scanning</span>
              </li>
              <li className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600" />
                <span className="text-slate-600">Manual security testing</span>
              </li>
              <li className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600" />
                <span className="text-slate-600">Risk prioritization matrix</span>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            className="bg-white rounded-2xl p-8 shadow-xl"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-2xl font-light text-slate-800 mb-6 flex items-center">
              <Zap className="w-8 h-8 text-red-600 mr-3" />
              Penetration Testing
            </h3>
            <p className="text-slate-600 mb-6">Controlled simulation of real-world attacks to validate the exploitability of identified vulnerabilities and assess security controls.</p>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600" />
                <span className="text-slate-600">Ethical hacking methodologies</span>
              </li>
              <li className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600" />
                <span className="text-slate-600">Social engineering testing</span>
              </li>
              <li className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600" />
                <span className="text-slate-600">Post-exploitation analysis</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div 
          className="bg-white rounded-2xl p-8 shadow-xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-3xl font-light text-slate-800 mb-8 text-center">Testing Methodologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-red-600" />
              </div>
              <h4 className="text-lg font-semibold text-slate-800 mb-2">OWASP Standards</h4>
              <p className="text-slate-600 text-sm">Following OWASP Top 10 and testing guide methodologies for comprehensive assessment.</p>
            </div>
            <div className="text-center">
              <div className="bg-red-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-red-600" />
              </div>
              <h4 className="text-lg font-semibold text-slate-800 mb-2">Industry Compliance</h4>
              <p className="text-slate-600 text-sm">Aligned with PCI DSS, HIPAA, and other regulatory requirements for comprehensive coverage.</p>
            </div>
            <div className="text-center">
              <div className="bg-red-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-red-600" />
              </div>
              <h4 className="text-lg font-semibold text-slate-800 mb-2">Expert Team</h4>
              <p className="text-slate-600 text-sm">Certified ethical hackers with extensive experience in diverse industry sectors.</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h2 className="text-2xl font-semibold mb-4">Secure Your Systems Today</h2>
          <p className="mb-6 opacity-90">Identify vulnerabilities before attackers do with our comprehensive VAPT services.</p>
          <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-colors duration-300">
            Schedule VAPT Assessment
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default VAPT;
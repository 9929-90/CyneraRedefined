import React from "react";
import { motion } from "framer-motion";
import { FileCheck, CheckCircle, TrendingUp, Users } from "lucide-react";
import BackButton from "./Back";
import ServiceHeader from "./ServiceHeader";
import FeatureCard from "./Feature";

const ISMSAudit = () => {
  const handleBackClick = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <BackButton onClick={handleBackClick} />
        
        <ServiceHeader 
          icon={<FileCheck size={64} />}
          headline="ISMS Audit"
          description="Professional Information Security Management System auditing services to ensure compliance, identify gaps, and drive continuous improvement in your security posture."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <FeatureCard 
            icon={<CheckCircle className="w-8 h-8" />}
            title="Compliance Verification"
            description="Systematic evaluation of your ISMS against ISO 27001 standards and industry-specific regulatory requirements."
            delay={0.1}
          />
          <FeatureCard 
            icon={<TrendingUp className="w-8 h-8" />}
            title="Continuous Improvement"
            description="Identification of opportunities for enhancement and optimization of existing security controls and processes."
            delay={0.2}
          />
          <FeatureCard 
            icon={<Users className="w-8 h-8" />}
            title="Expert Assessment"
            description="Comprehensive review by certified auditors with extensive experience in cybersecurity and compliance frameworks."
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
            <h3 className="text-2xl font-light text-slate-800 mb-6">Internal Audit Services</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Risk assessment review and validation</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Control effectiveness evaluation</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Documentation and process review</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Non-conformity identification and tracking</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-light text-slate-800 mb-6">Certification Readiness</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Pre-certification audit preparation</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Gap remediation support</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Management review facilitation</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-600">Surveillance audit support</span>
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
          <h2 className="text-2xl font-semibold mb-4">Schedule Your ISMS Audit</h2>
          <p className="mb-6 opacity-90">Ensure compliance and continuous improvement with our professional audit services.</p>
          <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-colors duration-300">
            Contact Our Auditors
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default ISMSAudit;
import React from "react";
import { motion } from "framer-motion";
import { Shield, Target, BookOpen, Award } from "lucide-react";
import BackButton from "./Back";
import ServiceHeader from "./ServiceHeader";
import FeatureCard from "./Feature";
import ProcessStep from "./ProcessStep";

const ISMSImplementation = () => {
  const handleBackClick = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <BackButton onClick={handleBackClick} />
        
        <ServiceHeader 
          icon={<Shield size={64} />}
          headline="ISMS Implementation"
          description="Comprehensive Information Security Management System implementation following ISO 27001 standards to establish robust security governance across your organization."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <FeatureCard 
            icon={<Target className="w-8 h-8" />}
            title="Risk Assessment & Analysis"
            description="Thorough identification and evaluation of information security risks specific to your business context and regulatory requirements."
            delay={0.1}
          />
          <FeatureCard 
            icon={<BookOpen className="w-8 h-8" />}
            title="Policy Development"
            description="Creation of comprehensive security policies, procedures, and documentation tailored to your organizational structure and compliance needs."
            delay={0.2}
          />
          <FeatureCard 
            icon={<Award className="w-8 h-8" />}
            title="ISO 27001 Certification"
            description="End-to-end support for achieving ISO 27001 certification, including gap analysis, remediation, and audit preparation."
            delay={0.3}
          />
        </div>

        <motion.div 
          className="bg-white rounded-2xl p-8 shadow-xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-3xl font-light text-slate-800 mb-8 text-center">Implementation Process</h2>
          <div className="space-y-8">
            <ProcessStep 
              number="1"
              title="Initial Assessment & Scoping"
              description="Define the scope of ISMS, conduct preliminary risk assessment, and establish project governance structure."
              delay={0.5}
            />
            <ProcessStep 
              number="2"
              title="Gap Analysis & Planning"
              description="Compare current security posture against ISO 27001 requirements and develop detailed implementation roadmap."
              delay={0.6}
            />
            <ProcessStep 
              number="3"
              title="Policy & Procedure Development"
              description="Create security policies, procedures, and controls aligned with business objectives and regulatory requirements."
              delay={0.7}
            />
            <ProcessStep 
              number="4"
              title="Implementation & Training"
              description="Deploy security controls, conduct employee training, and establish monitoring and measurement processes."
              delay={0.8}
            />
            <ProcessStep 
              number="5"
              title="Internal Audit & Certification"
              description="Perform internal audits, address non-conformities, and support external certification audit process."
              delay={0.9}
            />
          </div>
        </motion.div>

        <motion.div 
          className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <h2 className="text-2xl font-semibold mb-4">Ready to Secure Your Organization?</h2>
          <p className="mb-6 opacity-90">Contact us for a comprehensive ISMS implementation consultation tailored to your business needs.</p>
          <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-colors duration-300">
            Get Started Today
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default ISMSImplementation;
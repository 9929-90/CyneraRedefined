import React from "react";
import { motion } from "framer-motion";
import { Layers, Shield, Code, Network, AlertTriangle } from "lucide-react";
import BackButton from "./Back";
import ServiceHeader from "./ServiceHeader";
import FeatureCard from "./Feature";

const WebApplicationVAPT = () => {
  const handleBackClick = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <BackButton onClick={handleBackClick} />
        
        <ServiceHeader 
          icon={<Layers size={64} />}
          headline="Web Application VAPT"
          description="Specialized vulnerability assessment and penetration testing for web applications, identifying security flaws in your web-based systems and APIs before they can be exploited."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <FeatureCard 
            icon={<Shield className="w-8 h-8" />}
            title="OWASP Methodology"
            description="Comprehensive testing based on OWASP Top 10 and Web Security Testing Guide for complete coverage of web vulnerabilities."
            delay={0.1}
          />
          <FeatureCard 
            icon={<Code className="w-8 h-8" />}
            title="Code Analysis"
            description="Static and dynamic code analysis to identify security flaws in application logic and implementation."
            delay={0.2}
          />
          <FeatureCard 
            icon={<Network className="w-8 h-8" />}
            title="API Security Testing"
            description="Specialized testing for REST, SOAP, and GraphQL APIs including authentication and authorization flaws."
            delay={0.3}
          />
        </div>

        <motion.div 
          className="bg-white rounded-2xl p-8 shadow-xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-3xl font-light text-slate-800 mb-8 text-center">Common Vulnerabilities Tested</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-slate-800 mb-4 text-red-600">Critical Vulnerabilities</h4>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium text-slate-800">SQL Injection</span>
                    <p className="text-sm text-slate-600">Database manipulation through malicious SQL queries</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium text-slate-800">Cross-Site Scripting (XSS)</span>
                    <p className="text-sm text-slate-600">Injection of malicious client-side scripts</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium text-slate-800">Authentication Bypass</span>
                    <p className="text-sm text-slate-600">Unauthorized access to protected resources</p>
                  </div>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-slate-800 mb-4 text-orange-600">High-Risk Issues</h4>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium text-slate-800">Insecure Direct Object References</span>
                    <p className="text-sm text-slate-600">Unauthorized access to internal objects</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium text-slate-800">Security Misconfiguration</span>
                    <p className="text-sm text-slate-600">Improper security settings and configurations</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium text-slate-800">Sensitive Data Exposure</span>
                    <p className="text-sm text-slate-600">Inadequate protection of sensitive information</p>
                  </div>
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
          <h2 className="text-2xl font-semibold mb-4">Secure Your Web Applications</h2>
          <p className="mb-6 opacity-90">Identify and fix web application vulnerabilities before they compromise your business.</p>
          <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-colors duration-300">
            Schedule Web App Assessment
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default WebApplicationVAPT;
import React from "react";
import { motion } from "framer-motion";
import { 
  Shield, 
  FileCheck, 
  Lock, 
  AlertTriangle, 
  Database, 
  Key, 
  Layers, 
  Network,
  ArrowLeft,
  CheckCircle,
  Clock,
  Users,
  TrendingUp,
  Zap,
  Target,
  Award,
  BookOpen,
  Code
} from "lucide-react";

const BackButton = ({ onClick }) => (
  <motion.button
    onClick={onClick}
    className="inline-flex items-center px-6 py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-lg transition-all duration-300 group shadow-lg hover:shadow-xl mb-8"
    whileHover={{ scale: 1.02, x: -2 }}
    whileTap={{ scale: 0.98 }}
  >
    <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
    Back to Services
  </motion.button>
);

const ServiceHeader = ({ icon, headline, description }) => (
  <motion.div
    className="text-center mb-16"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
  >
    <div className="flex justify-center mb-6">
      <div className="p-6 bg-gradient-to-br from-red-50 to-red-100 rounded-2xl text-red-600 shadow-lg">
        {icon}
      </div>
    </div>
    <h1 className="text-4xl md:text-5xl font-light text-slate-800 mb-4">{headline}</h1>
    <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">{description}</p>
  </motion.div>
);

const FeatureCard = ({ icon, title, description, delay = 0 }) => (
  <motion.div
    className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-red-200 group"
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ y: -5 }}
  >
    <div className="text-red-600 mb-4 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const ProcessStep = ({ number, title, description, delay = 0 }) => (
  <motion.div
    className="flex items-start space-x-4"
    initial={{ opacity: 0, x: -30 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay }}
  >
    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg">
      {number}
    </div>
    <div>
      <h4 className="text-lg font-semibold text-slate-800 mb-1">{title}</h4>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

// Individual Service Components

export const ISMSImplementation = () => {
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

export const ISMSAudit = () => {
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

export const DesignSecurityArchitecture = () => {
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

export const VAPT = () => {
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

export const DataLossPrevention = () => {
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

export const VCISO = () => {
  const handleBackClick = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <BackButton onClick={handleBackClick} />
        
        <ServiceHeader 
          icon={<Key size={64} />}
          headline="Virtual CISO (vCISO)"
          description="Strategic cybersecurity leadership and governance through experienced virtual Chief Information Security Officers, providing enterprise-level security expertise without the full-time commitment."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <FeatureCard 
            icon={<Users className="w-8 h-8" />}
            title="Executive Leadership"
            description="C-level cybersecurity expertise with proven track record in enterprise security strategy and risk management."
            delay={0.1}
          />
          <FeatureCard 
            icon={<TrendingUp className="w-8 h-8" />}
            title="Strategic Planning"
            description="Development of comprehensive cybersecurity roadmaps aligned with business objectives and regulatory requirements."
            delay={0.2}
          />
          <FeatureCard 
            icon={<Clock className="w-8 h-8" />}
            title="Flexible Engagement"
            description="Scalable service model from part-time advisory to full-time strategic leadership based on your organization's needs."
            delay={0.3}
          />
        </div>

        <motion.div 
          className="bg-white rounded-2xl p-8 shadow-xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-3xl font-light text-slate-800 mb-8 text-center">vCISO Responsibilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-slate-800 mb-4">Strategic Oversight</h4>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">Security program development and management</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">Board-level reporting and presentations</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">Regulatory compliance oversight</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">Security budget planning and optimization</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-slate-800 mb-4">Operational Excellence</h4>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">Incident response coordination</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">Security team mentoring and development</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">Vendor security assessments</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-slate-600">Security awareness program oversight</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">50%</div>
            <p className="text-slate-600 text-sm">Cost savings compared to full-time CISO</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">24/7</div>
            <p className="text-slate-600 text-sm">Emergency response availability</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">15+</div>
            <p className="text-slate-600 text-sm">Years average industry experience</p>
          </div>
        </motion.div>

        <motion.div 
          className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h2 className="text-2xl font-semibold mb-4">Get Executive Security Leadership</h2>
          <p className="mb-6 opacity-90">Access world-class cybersecurity expertise with our flexible vCISO services.</p>
          <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-colors duration-300">
            Consult with Our vCISO
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export const WebApplicationVAPT = () => {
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

export const InfrastructureVAPT = () => {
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

// Export all components as a default object for easy importing
const ServiceComponents = {
  ISMSImplementation,
  ISMSAudit,
  DesignSecurityArchitecture,
  VAPT,
  DataLossPrevention,
  VCISO,
  WebApplicationVAPT,
  InfrastructureVAPT
};

export default ServiceComponents;
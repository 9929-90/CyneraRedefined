import React from "react";
import { motion } from "framer-motion";
import { Key, Users, TrendingUp, Clock } from "lucide-react";
import BackButton from "./Back";
import ServiceHeader from "./ServiceHeader";
import FeatureCard from "./Feature";

const VCISO = () => {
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

export default VCISO;
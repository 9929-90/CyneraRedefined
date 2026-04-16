import React from "react";
import { motion } from "framer-motion";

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

export default ServiceHeader;
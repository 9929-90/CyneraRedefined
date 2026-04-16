import React from "react";
import { motion } from "framer-motion";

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

export default ProcessStep;
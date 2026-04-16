import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

const BackButton = ({ onClick }) => (
  <motion.button
    onClick={onClick}
    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full transition-all duration-300 group shadow-lg hover:shadow-xl mb-8"
    whileHover={{ scale: 1.02, x: -2 }}
    whileTap={{ scale: 0.98 }}
  >
    <ArrowLeft className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:-translate-x-1" />
    Back to Home
  </motion.button>
);

export default BackButton;

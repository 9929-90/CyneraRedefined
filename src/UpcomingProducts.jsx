import React from "react";
import { motion } from "framer-motion";
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import LaptopMacOutlinedIcon from '@mui/icons-material/LaptopMacOutlined';

const upcomingProducts = [
  {
    id: 1,
    icon: <LockOutlinedIcon style={{ fontSize: 48 }} />,
    title: "2MFA",
    description: "Advanced Multi-Factor Authentication solution providing an extra layer of security for user accounts and sensitive data access. Features biometric integration and real-time threat detection.",
  },
  {
    id: 2,
    icon: <ShareOutlinedIcon style={{ fontSize: 48 }} />,
    title: "Public Data Sharing",
    description: "Secure platform for sharing public data with built-in encryption, access controls, and audit trails to ensure compliance and prevent unauthorized usage.",
  },
  {
    id: 3,
    icon: <StorageOutlinedIcon style={{ fontSize: 48 }} />,
    title: "SIEM Security Data Logger",
    description: "Sophisticated Security Information and Event Management tool that logs, analyzes, and alerts on security events in real-time, helping to detect and respond to threats swiftly.",
  },
  {
    id: 4,
    icon: <DescriptionOutlinedIcon style={{ fontSize: 48 }} />,
    title: "GRC Tool",
    description: "Comprehensive Governance, Risk, and Compliance management tool that streamlines policy enforcement, risk assessments, and regulatory compliance tracking.",
  },
  {
    id: 5,
    icon: <LaptopMacOutlinedIcon style={{ fontSize: 48 }} />,
    title: "Mac Patching",
    description: "Automated patching solution for macOS devices, ensuring timely updates, vulnerability fixes, and seamless integration with enterprise security systems.",
  },
];

const UpcomingProducts = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-20">
      {/* Heading */}
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
          Coming Soon: <span className="text-red-600">Innovative Security Solutions</span>
        </h2>
        <p className="text-gray-600 mt-6 leading-relaxed text-lg md:text-xl">
          Stay tuned for our upcoming products designed to enhance your cybersecurity posture with cutting-edge features and robust protection. These solutions are in final development stages and will be available soon.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {upcomingProducts.map((product, index) => (
          <motion.div
            key={product.id}
            className="flex flex-col items-center justify-between bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm hover:bg-red-50 hover:border-red-200 transition-all duration-300 ease-in-out"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="mb-4 text-red-600">
              {product.icon}
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-center text-gray-900 mb-2">
              {product.title}
            </h3>
            <p className="text-sm md:text-base text-gray-600 text-center mb-4">
              {product.description}
            </p>
            <span className="text-xs font-medium text-red-600 bg-red-100 px-3 py-1 rounded-full">
              Coming Soon
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default UpcomingProducts;
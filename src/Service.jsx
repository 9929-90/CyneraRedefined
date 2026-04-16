import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, FileCheck, Lock, AlertTriangle, Cloud, KeyRound, Layers, Network, Database } from "lucide-react";

const services = [
  { id: 1, title: "Threat Detection and Monitoring",icon: <ShieldCheck size={32} /> },
  { id: 2, title: "Assessment and Security Consulting", icon: <FileCheck size={32} /> },
  { id: 3, title: "Data Protection and Privacy", icon: <Lock size={32} /> },
  { id: 4, title: "Incident Response and Recovery", icon: <AlertTriangle size={32} /> },
  { id: 5, title: "Managed Security Services", icon: <Cloud size={32} /> },
  { id: 6, title: "Identity and Access Management", icon: <KeyRound size={32} /> },
  { id: 7, title: "Application Security", icon: <Layers size={32} /> },
  { id: 8, title: "Network Security", icon: <Network size={32} /> },
  { id: 9, title: "Internal Audit Assesment", icon: <Database size={32} /> },
];

const Service = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-20">
      {/* Heading */}
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-thin tracking-tight text-gray-900">
          Driving Compliance, <span className="text-red-600">Protection, and Resilience</span>
        </h2>
        <p className="text-gray-600 mt-6 leading-relaxed text-lg md:text-xl font-thin">
          We are a leading an Information Security Organization worldwide. <br /><br />
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            className="flex flex-col items-center justify-center bg-red-50 border border-red-100 rounded-xl p-6 shadow-sm hover:bg-red-600 hover:text-white transition-all duration-300 ease-in-out"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(239, 68, 68, 0.2)" }}
          >
            <div className="mb-4 text-red-600 group-hover:text-white transition-colors duration-300">
              {service.icon}
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-center text-gray-900 group-hover:text-white transition-colors duration-300">
              {service.title}
            </h3>
            <a
              href={`/services/${service.title.toLowerCase().replace(/ /g, '-')}`}
              className="mt-4 text-sm md:text-base text-red-600 group-hover:text-white underline underline-offset-4 transition-colors duration-300"
            >
              Learn More
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Service;
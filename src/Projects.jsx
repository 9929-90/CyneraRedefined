import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Shield, FileCheck, Lock, AlertTriangle, Cloud, Key, Layers, Network, Database } from "lucide-react";

const projects = [
  {
    id: 1,
    icon: <Shield size={64} />,
    headline: "ISMS Implementation",
    subtext: "Comprehensive implementation of ISMS framework.\nEnsures robust security standards across enterprises.",
    href: "/services/isms-implementation-and-audit/isms-implementation"
  },
  {
    id: 2,
    icon: <FileCheck size={64} />,
    headline: "ISMS Audit",
    subtext: "Thorough auditing to ensure compliance & security.\nProvides detailed reports for continuous improvement.",
    href: "/services/isms-implementation-and-audit/isms-audit"
  },
  {
    id: 3,
    icon: <Lock size={64} />,
    headline: "Design Security Architecture",
    subtext: "Robust architecture tailored for enterprise needs.\nOptimizes protection against evolving threats.",
    href: "/services/isms-implementation-and-audit/design-security-architecture"
  },
  {
    id: 4,
    icon: <AlertTriangle size={64} />,
    headline: "VAPT",
    subtext: "Vulnerability Assessment and Penetration Testing.\nIdentifies and mitigates critical security gaps.",
    href: "/services/isms-implementation-and-audit/vapt"
  },
  {
    id: 5,
    icon: <Database size={64} />,
    headline: "Data Loss Prevention (DLP)",
    subtext: "Safeguard sensitive information from breaches.\nImplements proactive data protection strategies.",
    href: "/services/isms-implementation-and-audit/data-loss-prevention"
  },
  {
    id: 6,
    icon: <Key size={64} />,
    headline: "vCISO",
    subtext: "Virtual Chief Information Security Officer services.\nOffers strategic guidance for cybersecurity.",
    href: "/services/isms-implementation-and-audit/vciso"
  },
  {
    id: 7,
    icon: <Layers size={64} />,
    headline: "Web Application VAPT",
    subtext: "Identify & fix vulnerabilities in web applications.\nEnhances application resilience and safety.",
    href: "/services/isms-implementation-and-audit/web-application-vapt"
  },
  {
    id: 8,
    icon: <Network size={64} />,
    headline: "Infrastructure VAPT",
    subtext: "End-to-end testing for infrastructure security.\nStrengthens network integrity and performance.",
    href: "/services/isms-implementation-and-audit/infrastructure-vapt"
  },
];

const Projects = () => {
  const slideVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut", delay: index * 0.1 },
    }),
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: index * 0.2 + 0.3,
      },
    }),
  };

  return (
    <div className="w-full pt-2 bg-white">
      <h2 className="text-4xl sm:text-5xl font-thin text-center text-gray-900 mb-8">
        Our <span className="text-red-600">Projects</span>
      </h2>

      <div
        className="flex overflow-x-auto px-4 gap-4 h-[85vh] scroll-smooth snap-x snap-mandatory md:gap-6 md:px-6 m-10"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className="relative flex-shrink-0 h-full w-[85vw] snap-start md:w-[calc(100vw/3.3)] bg-gray-100 rounded-lg flex items-center justify-center"
            variants={slideVariants}
            initial="hidden"
            whileInView="visible"
            custom={index}
            viewport={{ once: true, amount: 0.5 }}
            whileHover={{ backgroundColor: "#fee2e2" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="text-center p-4 flex flex-col items-center">
              <motion.div
                className="mb-4 text-red-600 transition-transform duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {project.icon}
              </motion.div>
              <motion.h2
                className="text-2xl font-light tracking-wide mb-2 leading-snug md:text-3xl"
                style={{ fontFamily: `'Playfair Display', serif` }}
                variants={textVariants}
                initial="hidden"
                whileInView="visible"
                custom={index}
                viewport={{ once: true }}
              >
                {project.headline}
              </motion.h2>
              <motion.p
                className="text-xs mb-3 opacity-90 md:text-sm whitespace-pre-wrap"
                variants={textVariants}
                initial="hidden"
                whileInView="visible"
                custom={index}
                viewport={{ once: true }}
              >
                {project.subtext}
              </motion.p>

              {/* 🔗 Use Link instead of <a> */}
              <motion.div
                variants={textVariants}
                initial="hidden"
                whileInView="visible"
                custom={index}
                viewport={{ once: true }}
              >
                <Link
                  to={project.href}
                  className="text-xs underline underline-offset-4 hover:text-amber-300 transition duration-200 md:text-sm"
                >
                  Learn More
                </Link>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        div::-webkit-scrollbar {
          display: none;
        }
        @media (max-width: 768px) {
          .snap-start {
            scroll-snap-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Projects;

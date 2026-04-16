import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What is Multi-Factor Authentication (2MFA)?",
      answer: "2MFA, or Two-Factor Authentication, adds an extra layer of security by requiring two different authentication factors—something you know (like a password) and something you have (like a mobile device). This significantly reduces the risk of unauthorized access to your accounts by ensuring that even if one factor is compromised, the second factor provides an additional barrier.",
    },
    {
      question: "How does Public Data Sharing ensure security?",
      answer: "Our Public Data Sharing platform uses end-to-end encryption, role-based access controls, and detailed audit trails to ensure data is shared securely and complies with global regulations, protecting against unauthorized access or leaks. Regular security assessments and updates further enhance its reliability for sensitive data exchange.",
    },
    {
      question: "What does SIEM Security Data Logger do?",
      answer: "The SIEM Security Data Logger monitors, logs, and analyzes security events in real-time. It helps detect anomalies, alerts you to potential threats, and provides actionable insights to strengthen your security posture. It also offers historical data analysis for compliance reporting and threat pattern identification.",
    },
    {
      question: "What is included in the GRC Tool?",
      answer: "Our GRC Tool offers governance, risk management, and compliance features, including policy enforcement, risk assessment workflows, and regulatory compliance tracking to help organizations meet industry standards. It also includes customizable dashboards, automated reporting, and integration with existing systems for seamless operation.",
    },
    {
      question: "How does Mac Patching work?",
      answer: "Mac Patching is an automated solution that identifies, downloads, and installs the latest macOS updates and security patches. It integrates with enterprise systems to ensure devices remain secure and up-to-date, while also providing detailed patch management reports and scheduling options for minimal disruption.",
    },
  ];

  return (
    <section className="w-full bg-white py-20 px-6 md:px-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-extralight text-gray-900 text-center mb-14">
          Frequently Asked <span className="text-red-600">Questions</span>
        </h2>
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <button
                className="w-full text-left p-5 flex justify-between items-center text-lg md:text-xl font-extralight text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-300"
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              >
                {faq.question}
                <motion.span
                  animate={{ rotate: activeIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  ▼
                </motion.span>
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="p-5 text-sm md:text-base text-gray-600 bg-white rounded-b-lg"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
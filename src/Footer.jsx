import React from "react";
import { motion } from "framer-motion";
import { Linkedin, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, duration: 0.6 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600&display=swap');
        .footer-root { font-family: 'Open Sans', sans-serif; }
      `}</style>

      <footer className="footer-root w-full bg-gradient-to-br from-slate-50 to-white text-gray-900 py-16 px-6 md:px-12 relative overflow-hidden">
        {/* Background dot pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <motion.div
          className="max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">

            {/* Brand Section */}
            <motion.div className="flex flex-col items-start md:col-span-1" variants={itemVariants}>
              <div className="mb-4" style={{ fontSize: "1.3rem", fontWeight: 300, letterSpacing: "0.01em" }}>
                <span style={{ color: "#dc2626" }}>cynera</span>
                <span style={{ color: "#1e293b" }}>security</span>
              </div>
              <p className="text-sm text-slate-500 mb-4 leading-relaxed" style={{ fontWeight: 300 }}>
                Innovation in every Security Layer
              </p>
              <p className="text-sm text-slate-600 leading-relaxed" style={{ fontWeight: 300 }}>
                Empowering organizations with cutting-edge cybersecurity solutions and comprehensive protection strategies for the digital age.
              </p>
            </motion.div>

            {/* Address Section */}
            <motion.div className="flex flex-col" variants={itemVariants}>
              <h4 className="text-base mb-6 text-slate-800 flex items-center" style={{ fontWeight: 500 }}>
                <MapPin className="w-5 h-5 mr-2 text-red-600" />
                Our Location
              </h4>
              <div className="space-y-4">
                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-slate-200 hover:shadow-md transition-all duration-300">
                  <p className="text-sm text-slate-600 leading-relaxed" style={{ fontWeight: 300 }}>
                    Besides, AK Estate, Radisson Blu Hotel,<br />
                    Swami Vivekananda Rd, off Veer Savarkar Flyover,<br />
                    Udyog Nagar, Goregaon West,<br />
                    Mumbai, Maharashtra 400062
                  </p>
                </div>
                <div className="space-y-3">
                  <a href="mailto:info@cynerasecurity.com"
                    className="flex items-center text-sm text-slate-600 hover:text-red-600 transition-colors duration-300 group"
                    style={{ fontWeight: 300 }}>
                    <Mail className="w-4 h-4 mr-3 text-red-600 group-hover:scale-110 transition-transform duration-300" />
                    info@cynerasecurity.com
                  </a>
                  <a href="tel:+917413975172"
                    className="flex items-center text-sm text-slate-600 hover:text-red-600 transition-colors duration-300 group"
                    style={{ fontWeight: 300 }}>
                    <Phone className="w-4 h-4 mr-3 text-red-600 group-hover:scale-110 transition-transform duration-300" />
                    +91 7413975172
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div className="flex flex-col" variants={itemVariants}>
              <h4 className="text-base mb-6 text-slate-800" style={{ fontWeight: 500 }}>Quick Navigation</h4>
              <ul className="space-y-4">
                {[
                  { href: "/about", label: "About Us" },
                  { href: "/services", label: "Our Services" },
                  { href: "/projects", label: "Case Studies" },
                  { href: "/contact", label: "Get In Touch" }
                ].map((link, index) => (
                  <li key={index}>
                    <a href={link.href}
                      className="text-sm text-slate-600 hover:text-red-600 transition-all duration-300 flex items-center group"
                      style={{ fontWeight: 300 }}>
                      <span className="w-2 h-2 bg-red-600 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110"></span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Social */}
            <motion.div className="flex flex-col" variants={itemVariants}>
              <h4 className="text-base mb-6 text-slate-800" style={{ fontWeight: 500 }}>Connect With Us</h4>
              <a href="https://in.linkedin.com/company/cynerasecurity"
                target="_blank"
                rel="noopener noreferrer"
                className="group">
                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-slate-200 hover:border-red-300 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <div className="flex items-center text-sm text-slate-700 group-hover:text-red-600 transition-colors duration-300">
                    <Linkedin className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform duration-300" />
                    <span style={{ fontWeight: 400 }}>Follow us on LinkedIn</span>
                    <ExternalLink className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  </div>
                  <p className="text-xs text-slate-500 mt-1 ml-8" style={{ fontWeight: 300 }}>Stay updated with our latest insights</p>
                </div>
              </a>
            </motion.div>

          </div>

          {/* Bottom bar */}
          <motion.div className="mt-12 pt-8 border-t border-slate-200" variants={itemVariants}>
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-sm text-slate-500" style={{ fontWeight: 300 }}>
                &copy; {new Date().getFullYear()} cynerasecurity. All rights reserved.
              </p>
              <div className="flex space-x-6 text-xs text-slate-500">
                {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
                  <a key={item} href={`/${item.toLowerCase().replace(/ /g, "-")}`}
                    className="hover:text-red-600 transition-colors duration-300"
                    style={{ fontWeight: 300 }}>
                    {item}
                  </a>
                ))}
              </div>
            </div>
            <div className="mt-6 text-center">
              <p className="text-xs text-slate-400" style={{ fontWeight: 300 }}>
                Securing digital futures with innovative cybersecurity solutions across Mumbai.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </footer>
    </>
  );
};

export default Footer;
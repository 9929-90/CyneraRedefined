import React from "react";
import { motion } from "framer-motion";

const Members = () => {
  const teamMembers = [
    { id: 1, name: "Kamlesh Joshi", position: "Chief Security Officer", image: "/images/arjun.jpg" },
    { id: 2, name: "Manish Bairwa", position: "Marketing Officer", image: "/images/priya.jpg" },
    { id: 3, name: "Rohit Suthar", position: "Developer", image: "/images/vikram.jpg" },
    { id: 4, name: "Sneha Gupta", position: "Penetration Testing Lead", image: "/images/sneha.jpg" },
    { id: 5, name: "Rahul Krishnan", position: "Compliance Manager", image: "/images/rahul.jpg" },
    { id: 6, name: "Kavya Nair", position: "Security Awareness Trainer", image: "/images/kavya.jpg" },
  ];

  return (
    <section className="w-full bg-gradient-to-br from-gray-50 via-white to-gray-100 py-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-thin tracking-tight text-gray-900 mb-4">
            Our Security <span className="text-red-600">Experts</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              whileHover={{ y: -8 }}
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-40 h-40 rounded-full object-cover mx-auto mb-6 shadow-lg"
              />
              <h3 className="text-xl font-thin text-gray-900 mb-1">{member.name}</h3>
              <p className="text-red-600 font-thin">{member.position}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Members;

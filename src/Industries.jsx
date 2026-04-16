import React from 'react';
import { useNavigate } from 'react-router-dom';

const Industries = () => {
  const navigate = useNavigate();

  const industries = [
    {
      name: "Banking",
      description: "Securing data and operations of banks and FIs for people and businesses to bank with confidence. Safeguarding sensitive financial data of financial institutions, ensuring regulatory compliance, and protecting them against cyber threats are paramount for Panacea. This includes advanced threat detection, real-time monitoring, and robust encryption protocols to maintain trust and security.",
      image: "./banking.jpg",
      alt: "Banking Image"
    },
    {
      name: "Financial Institutions",
      description: "Financial Institutions are currently characterized by a deep integration of technology. Maintaining the competitive edge requires continuous efforts toward service enhancement, increased efficiency of processes and operations. Consequently, this involves the introduction of cutting-edge tools, automated workflows, and stringent security measures to adapt to evolving market demands.",
      image: "./financial.webp",
      alt: "Financial Institutions Image"
    },
    {
      name: "BPO/KPO",
      description: "Ensuring secure and efficient operations for Business Process Outsourcing and Knowledge Process Outsourcing firms, protecting sensitive client data and maintaining high standards of service delivery. This involves comprehensive data encryption, regular security audits, and tailored solutions to meet diverse client needs across global markets.",
      image: "./bpo.png",
      alt: "BPO/KPO Image"
    },
    {
      name: "Healthcare",
      description: "Safeguarding patient data and ensuring compliance with healthcare regulations while enhancing operational efficiency through secure technology solutions. This includes HIPAA-compliant systems, secure patient portals, and advanced analytics to improve care delivery and protect against data breaches.",
      image: "./healthcare.avif",
      alt: "Healthcare Image"
    },
    {
      name: "Insurance",
      description: "Protecting sensitive policyholder information and streamlining claims processing with robust cybersecurity measures and innovative technology. This encompasses fraud detection systems, secure cloud storage, and automated claim validation to enhance customer satisfaction and operational efficiency.",
      image: "insurance.jpg",
      alt: "Insurance Image"
    },
    {
      name: "Hospitality",
      description: "Securing guest data and enhancing customer experience through secure payment systems and data protection strategies in the hospitality sector. This includes PCI DSS compliance, secure Wi-Fi networks, and real-time threat response to ensure a safe and seamless guest experience.",
      image: "hospitality.png",
      alt: "Hospitality Image"
    },
    {
      name: "IT",
      description: "Providing comprehensive cybersecurity solutions to protect IT infrastructure, ensuring uninterrupted service and data integrity for tech-driven businesses. This involves network security, endpoint protection, and incident response planning to safeguard against sophisticated cyber attacks.",
      image: "IT.jpg",
      alt: "IT Image"
    },
    {
      name: "Ecommerce",
      description: "Securing online transactions and customer data to build trust and ensure a seamless shopping experience in the ecommerce industry. This includes SSL encryption, payment gateway security, and regular vulnerability assessments to protect against online fraud and data leaks.",
      image: "ecommerce.jpeg",
      alt: "Ecommerce Image"
    },
    {
      name: "Retail Merchants",
      description: "Protecting point-of-sale systems and customer information, ensuring secure transactions and compliance with industry standards for retail merchants. This involves POS security protocols, customer data encryption, and regular security training for staff to mitigate risks.",
      image: "retail.webp",
      alt: "Retail Merchants Image"
    }
  ];

  return (
    <div className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl md:text-5xl font-thin tracking-tight text-center p-10 text-gray-900">
          Our <span className="text-red-600">Industries</span>
        </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {industries.map((industry, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm">
            <img src={industry.image} alt={industry.alt} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-extralight text-red-600 mb-2">{industry.name}</h2>
              <p className="text-gray-700 text-sm leading-relaxed">{industry.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-10">
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default Industries;
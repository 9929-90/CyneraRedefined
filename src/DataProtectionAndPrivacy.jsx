import React from "react";
import { ArrowLeft } from "lucide-react";

const DataProtectionAndPrivacy = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-thin tracking-tight text-gray-900 text-center mb-12">
          Data Protection and Privacy
        </h2>

        {/* Intro */}
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          Our <span className="font-semibold">Data Protection and Privacy</span> service safeguards your organization’s most sensitive information with robust security measures such as encryption, access controls, and data loss prevention strategies.
        </p>
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          We ensure compliance with <span className="font-semibold">GDPR, CCPA, HIPAA</span>, and other global privacy regulations while providing continuous monitoring and incident response to protect against data breaches.
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Encryption & Access Control</h3>
            <p className="text-gray-600">
              Secure sensitive data at rest and in transit using strong encryption standards and strict access management policies.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Data Loss Prevention</h3>
            <p className="text-gray-600">
              Monitor and control data movement across your organization to prevent leaks, accidental sharing, or insider threats.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Regulatory Compliance</h3>
            <p className="text-gray-600">
              Align with GDPR, CCPA, HIPAA, and other regulatory frameworks through continuous assessments and compliance audits.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Incident Response</h3>
            <p className="text-gray-600">
              Detect and respond quickly to data breaches with structured incident response plans and forensic investigations.
            </p>
          </div>
        </div>

        {/* CTA Back Button */}
        <div className="flex justify-center mt-12">
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-red-600 text-white font-medium hover:bg-red-700 shadow-md transition"
          >
            <ArrowLeft size={20} />
            Back to Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default DataProtectionAndPrivacy;

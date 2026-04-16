import React from "react";
import { ArrowLeft } from "lucide-react";

const AssessmentAndSecurityConsulting = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-thin tracking-tight text-gray-900 text-center mb-12">
          Assessment and Security Consulting
        </h2>

        {/* Intro */}
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          Our <span className="font-semibold">Assessment and Security Consulting</span> service delivers expert evaluations of your organization’s current security posture. We conduct comprehensive risk assessments, vulnerability scans, and compliance audits to uncover hidden risks and provide actionable recommendations.
        </p>
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          With our <span className="font-semibold">PCI QSA certification</span>, we ensure your organization aligns with regulatory requirements and industry best practices, strengthening resilience against cyber threats and compliance risks.
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Risk Assessments</h3>
            <p className="text-gray-600">
              Identify, prioritize, and mitigate potential threats through detailed security posture evaluations and threat modeling.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Vulnerability Scanning</h3>
            <p className="text-gray-600">
              Perform automated and manual scans to detect system weaknesses and misconfigurations before attackers exploit them.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Compliance Audits</h3>
            <p className="text-gray-600">
              Ensure alignment with PCI DSS, ISO 27001, NIST, and other frameworks, with clear guidance on remediation steps.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Tailored Consulting</h3>
            <p className="text-gray-600">
              Receive strategic security roadmaps and custom solutions designed to meet the unique needs of your business.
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

export default AssessmentAndSecurityConsulting;

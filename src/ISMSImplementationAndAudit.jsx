import React from "react";
import { ArrowLeft } from "lucide-react";

const ISMSImplementationAndAudit = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-thin tracking-tight text-gray-900 text-center mb-12">
          ISMS Implementation and Audit
        </h2>

        {/* Intro */}
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          Our <span className="font-semibold">ISMS Implementation and Audit</span> service helps organizations design, implement, and maintain an Information Security Management System (ISMS) aligned with <span className="font-semibold">ISO 27001</span> and other industry standards.
        </p>
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          We conduct comprehensive audits to validate compliance, assess risks, and provide actionable recommendations for continuous improvement — ensuring a resilient and sustainable security framework.
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">ISMS Design & Implementation</h3>
            <p className="text-gray-600">
              Establish policies, controls, and processes tailored to your organization’s risk profile and compliance requirements.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">ISO 27001 Readiness</h3>
            <p className="text-gray-600">
              Prepare for certification with gap assessments, documentation support, and implementation of required controls.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Internal & External Audits</h3>
            <p className="text-gray-600">
              Conduct formal ISMS audits to identify risks, ensure compliance, and validate adherence to international standards.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Continuous Improvement</h3>
            <p className="text-gray-600">
              Provide actionable insights and recommendations to evolve your ISMS in line with emerging threats and regulations.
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

export default ISMSImplementationAndAudit;

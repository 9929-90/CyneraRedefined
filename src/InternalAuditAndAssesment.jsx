import React from "react";
import { ArrowLeft } from "lucide-react";

const InternalAuditAssessment = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-thin tracking-tight text-gray-900 text-center mb-12">
          Internal Audit & Assessment
        </h2>

        {/* Intro */}
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          Our <span className="font-semibold">Internal Audit & Assessment</span> services provide
          organizations with independent evaluations of their risk management, governance, and
          compliance practices. We identify gaps, benchmark against standards, and recommend
          actionable improvements.
        </p>
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          Through a structured approach, we ensure your business operations are transparent,
          well-controlled, and aligned with <span className="font-semibold">regulatory
          requirements</span> and <span className="font-semibold">industry best practices</span>.
        </p>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Risk & Control Evaluation</h3>
            <p className="text-gray-600">
              Assess internal processes and controls to identify weaknesses, mitigate risks, and
              strengthen operational resilience.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Regulatory Compliance</h3>
            <p className="text-gray-600">
              Ensure adherence to laws, regulations, and frameworks such as ISO 27001, SOX, GDPR,
              and other industry-specific standards.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Operational Efficiency</h3>
            <p className="text-gray-600">
              Streamline workflows, reduce redundancies, and optimize processes by uncovering
              inefficiencies during audit assessments.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Comprehensive Reporting</h3>
            <p className="text-gray-600">
              Gain clear insights through detailed audit reports with prioritized recommendations
              for corrective action and continuous improvement.
            </p>
          </div>
        </div>

        {/* CTA */}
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

export default InternalAuditAssessment;

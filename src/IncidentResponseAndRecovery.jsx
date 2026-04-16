import React from "react";
import { ArrowLeft } from "lucide-react";

const IncidentResponseAndRecovery = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-thin tracking-tight text-gray-900 text-center mb-12">
          Incident Response and Recovery
        </h2>

        {/* Intro */}
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          Our <span className="font-semibold">Incident Response and Recovery</span> service provides rapid containment and resolution of security incidents. We deploy expert teams to minimize damage, restore operations swiftly, and ensure critical systems remain secure.
        </p>
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          After containment, we conduct detailed forensic investigations, root cause analysis, and implement recovery plans to prevent recurrence — safeguarding your organization’s <span className="font-semibold">business continuity and resilience</span>.
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">24/7 Incident Response</h3>
            <p className="text-gray-600">
              Get immediate support from our cybersecurity experts to contain and neutralize threats in real time.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Forensic Investigation</h3>
            <p className="text-gray-600">
              Perform root cause analysis and evidence gathering to understand attack vectors and strengthen defenses.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Business Continuity Planning</h3>
            <p className="text-gray-600">
              Design recovery strategies and redundancies to ensure minimal downtime and uninterrupted operations.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Post-Incident Reporting</h3>
            <p className="text-gray-600">
              Receive detailed reports with actionable insights, compliance documentation, and long-term remediation plans.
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

export default IncidentResponseAndRecovery;

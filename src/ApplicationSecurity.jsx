import React from "react";
import { ArrowLeft } from "lucide-react";

const ApplicationSecurity = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-thin tracking-tight text-gray-900 text-center mb-12">
          Application Security
        </h2>

        {/* Intro */}
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          Our <span className="font-semibold">Application Security</span> service protects your software applications from vulnerabilities through code reviews, penetration testing, and secure development practices.
        </p>
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          We ensure applications are resilient against attacks like SQL injection, cross-site scripting (XSS), and insecure authentication flows—safeguarding both <span className="font-semibold">user data</span> and <span className="font-semibold">business integrity</span>.
        </p>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Code Review & Auditing</h3>
            <p className="text-gray-600">
              Identify vulnerabilities early in the software development lifecycle with expert-led secure code reviews and automated static analysis.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Penetration Testing</h3>
            <p className="text-gray-600">
              Simulate real-world attacks to discover weaknesses in your applications before malicious actors do.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Secure SDLC Integration</h3>
            <p className="text-gray-600">
              Embed security at every phase of development with secure coding guidelines, automated testing, and developer training.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Compliance & Reporting</h3>
            <p className="text-gray-600">
              Ensure compliance with industry standards like OWASP, PCI-DSS, and ISO 27001 with detailed reports and remediation guidance.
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

export default ApplicationSecurity;

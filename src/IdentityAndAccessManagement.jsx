import React from "react";
import { ArrowLeft } from "lucide-react";

const IdentityAndAccessManagement = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-thin tracking-tight text-gray-900 text-center mb-12">
          Identity and Access Management
        </h2>

        {/* Intro */}
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          Our <span className="font-semibold">Identity and Access Management (IAM)</span> service strengthens security by controlling and monitoring digital identities across your organization. With SSO, multi-factor authentication, and role-based access control, we ensure the right people have the right access at the right time.
        </p>
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          We continuously monitor access patterns, enforce least-privilege policies, and revoke privileges when necessary — protecting your most critical systems and sensitive data.
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Single Sign-On (SSO)</h3>
            <p className="text-gray-600">
              Simplify access while improving security by enabling users to log in once and gain access to multiple applications.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Multi-Factor Authentication (MFA)</h3>
            <p className="text-gray-600">
              Add an extra layer of protection with MFA, preventing unauthorized access even if passwords are compromised.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Role-Based Access Control</h3>
            <p className="text-gray-600">
              Enforce least-privilege principles by granting access based on roles and responsibilities, reducing insider risks.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Access Monitoring & Reporting</h3>
            <p className="text-gray-600">
              Track login activity, detect anomalies, and generate compliance-ready reports to meet regulatory standards.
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

export default IdentityAndAccessManagement;

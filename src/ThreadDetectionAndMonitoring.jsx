import React from "react";
import { ArrowLeft } from "lucide-react";

const ThreatDetectionAndMonitoring = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-thin tracking-tight text-gray-900 text-center mb-12">
          Threat Detection and Monitoring
        </h2>

        {/* Intro */}
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          Our <span className="font-semibold">Threat Detection and Monitoring</span> service delivers continuous, real-time surveillance of your IT environment to identify and neutralize risks before they escalate. Leveraging AI-driven analytics, we track anomalies, malware activity, and intrusion attempts across your network.
        </p>
        <p className="text-black text-lg md:text-xl font-thin leading-relaxed mb-6">
          With 24/7 monitoring, automated alerts, and in-depth intelligence reports, we empower your organization to respond quickly and effectively to evolving cyber threats — minimizing downtime, financial loss, and reputational damage.
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">24/7 Security Operations</h3>
            <p className="text-gray-600">
              Around-the-clock monitoring from a dedicated Security Operations Center (SOC) to ensure constant vigilance.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">AI-Driven Analytics</h3>
            <p className="text-gray-600">
              Leverage machine learning to detect unusual activity patterns and identify potential insider and external threats.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Automated Alerts</h3>
            <p className="text-gray-600">
              Receive real-time alerts on suspicious activity, enabling rapid response and containment of potential incidents.
            </p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Threat Intelligence Reports</h3>
            <p className="text-gray-600">
              Stay informed with detailed reports on emerging threats, vulnerabilities, and recommended security actions.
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

export default ThreatDetectionAndMonitoring;

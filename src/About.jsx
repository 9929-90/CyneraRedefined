export default function About() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600&display=swap');
        .about-root { font-family: 'Open Sans', sans-serif; }
      `}</style>

      <div className="about-root max-w-5xl mx-auto px-6 py-12 leading-relaxed" style={{ fontWeight: 300 }}>

        {/* About Us */}
        <h1 className="text-4xl mb-6" style={{ fontWeight: 300 }}>
          <span className="text-red-600">About</span>{" "}
          <span className="text-black">Us</span>
        </h1>
        <p className="text-gray-700 mb-6">
          cynerasecurity stands as a leading enterprise security service provider,
          dedicated to safeguarding organizations across the Asia Pacific region.
          With over a decade of industry experience, we bring unparalleled
          expertise in a wide array of security domains, including Identity and
          Access Management, ISO 27001-2022 ISMS Implementation, Auditing
          Vulnerability and Risk Management, Multi-Factor Verification, Security
          Engineering, and Managed Detection and Response services. Our mission is
          to empower businesses to build robust security frameworks and transform
          their cybersecurity postures to meet the evolving challenges of the
          digital landscape.
        </p>

        <p className="text-gray-700 mb-6">
          At cynerasecurity, we leverage innovative products and cutting-edge services to
          mitigate risks effectively. Our solutions are designed to enhance
          security resilience by minimizing the occurrence of sophisticated
          cyberattacks and threats. We provide comprehensive 360-degree visibility
          and protection across enterprise infrastructure, ensuring that our
          clients can operate with confidence in an increasingly complex threat
          environment. Our team of certified security experts works tirelessly to
          deliver tailored strategies that align with global standards and local
          regulatory requirements.
        </p>

        {/* Vision */}
        <h2 className="text-2xl mb-4" style={{ fontWeight: 300 }}>
          <span className="text-red-600">Our</span> Vision
        </h2>
        <p className="text-gray-700 mb-6">
          We aspire to be the trusted partner for organizations seeking to fortify
          their digital defenses. By staying ahead of emerging threats and
          technological advancements, cynerasecurity aims to set new benchmarks in
          the cybersecurity industry, fostering a safer digital future for
          businesses of all sizes.
        </p>

        {/* Values */}
        <h2 className="text-2xl mb-4" style={{ fontWeight: 300 }}>
          <span className="text-red-600">Our</span> Values
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
          <li>
            <span style={{ fontWeight: 500 }}>Integrity:</span> Upholding the
            highest ethical standards in all our operations.
          </li>
          <li>
            <span style={{ fontWeight: 500 }}>Innovation:</span> Continuously
            exploring new technologies to enhance security solutions.
          </li>
          <li>
            <span style={{ fontWeight: 500 }}>Collaboration:</span> Partnering with
            clients to achieve shared security goals.
          </li>
          <li>
            <span style={{ fontWeight: 500 }}>Excellence:</span> Delivering superior
            service and results with unwavering commitment.
          </li>
        </ul>

        {/* Services */}
        <h2 className="text-2xl mb-4" style={{ fontWeight: 300 }}>
          <span className="text-red-600">Our</span> Services
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
          <li>
            <span style={{ fontWeight: 500 }}>Identity and Access Management:</span>{" "}
            Streamlining user access while ensuring security compliance.
          </li>
          <li>
            <span style={{ fontWeight: 500 }}>Vulnerability and Risk Assessments:</span>{" "}
            Identifying and addressing potential security gaps.
          </li>
          <li>
            <span style={{ fontWeight: 500 }}>Security Engineering:</span> Designing
            and implementing robust security architectures.
          </li>
          <li>
            <span style={{ fontWeight: 500 }}>Managed Detection and Response:</span>{" "}
            Providing real-time threat detection and response capabilities.
          </li>
          <li>
            <span style={{ fontWeight: 500 }}>Compliance Support:</span> Assisting
            with ISO 27001, GDPR, and other regulatory frameworks.
          </li>
        </ul>

        {/* Why Choose Us */}
        <h2 className="text-2xl mb-4" style={{ fontWeight: 300 }}>
          <span className="text-red-600">Why</span> Choose cynerasecurity?
        </h2>
        <p className="text-gray-700">
          With a client-centric approach, cynerasecurity combines technical
          expertise with a proactive mindset. Our 24/7 support team ensures rapid
          response to incidents, while our continuous training programs keep our
          professionals updated on the latest cybersecurity trends. As of August
          2025, we proudly serve over 150 organizations, helping them navigate the
          complexities of modern cybersecurity with confidence.
        </p>

      </div>
    </>
  );
}
import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Stats from "./Stats";
import Partners from "./Partner";
import Industries from "./Industries";

// Lazy-loaded main pages
const Service = lazy(() => import("./Service"));
const About = lazy(() => import("./About"));
const ThreatDetectionAndMonitoring = lazy(() => import("./ThreadDetectionAndMonitoring"));
const AssessmentAndSecurityConsulting = lazy(() => import("./AssesmentAndSecurityConsulting"));
const DataProtectionAndPrivacy = lazy(() => import("./DataProtectionAndPrivacy"));
const IncidentResponseAndRecovery = lazy(() => import("./IncidentResponseAndRecovery"));
const ManagedSecurityServices = lazy(() => import("./ManagedSecurityAndServices"));
const IdentityAndAccessManagement = lazy(() => import("./IdentityAndAccessManagement"));
const ApplicationSecurity = lazy(() => import("./ApplicationSecurity"));
const NetworkSecurity = lazy(() => import("./NetworkSecurity"));
const InternalAuditAssessment = lazy(() => import("./InternalAuditAndAssesment"));
const UpcomingProducts = lazy(() => import("./UpcomingProducts"));
const Projects = lazy(() => import("./Projects"));
const Contact = lazy(() => import("./Contact"));
const Faq = lazy(() => import("./Faq"));
const Hero = lazy(() => import("./Hero"));
const Contact1 = lazy(() => import("./Contact1"));
const LiveChat = lazy(() => import("./LiveChat"));

// 🔥 Lazy-load ISMS sub-service components individually
const ISMSImplementation = lazy(() => import("./projects/Isms"));
const ISMSAudit = lazy(() => import("./projects/IsmsAudit"));
const DesignSecurityArchitecture = lazy(() => import("./projects/DesignAndSecurity"));
const VAPT = lazy(() => import("./projects/VAPT"));
const DataLossPrevention = lazy(() => import("./projects/DataLoss"));
const VCISO = lazy(() => import("./projects/Vciso"));
const WebApplicationVAPT = lazy(() => import("./projects/WebApplicationvapt"));
const InfrastructureVAPT = lazy(() => import("./projects/Infrastructurevapt"));

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={<div className="flex flex-col items-center justify-center py-10 text-gray-600">
  <svg
    className="animate-spin h-10 w-10 text-red-600 mb-4"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    ></circle>
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
    ></path>
  </svg>
  <p className="text-lg font-medium animate-pulse">Loading, please wait...</p>
</div>
}>
            <Routes>
              {/* Home Page */}
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <Service />
                    <UpcomingProducts />
                    <Stats />
                    <Projects />
                    <Partners />
                    <Contact />
                    <Faq />
                    <LiveChat />
                  </>
                }
              />

              {/* Main Routes */}
              <Route path="/about" element={<About />} />
              <Route path="/service" element={<Service />} />
              <Route path="/products" element={<UpcomingProducts />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact1 />} />
              <Route path="/industries" element={<Industries />} />

              {/* Services */}
              <Route path="/services/threat-detection-and-monitoring" element={<ThreatDetectionAndMonitoring />} />
              <Route path="/services/assessment-and-security-consulting" element={<AssessmentAndSecurityConsulting />} />
              <Route path="/services/data-protection-and-privacy" element={<DataProtectionAndPrivacy />} />
              <Route path="/services/incident-response-and-recovery" element={<IncidentResponseAndRecovery />} />
              <Route path="/services/managed-security-services" element={<ManagedSecurityServices />} />
              <Route path="/services/identity-and-access-management" element={<IdentityAndAccessManagement />} />
              <Route path="/services/application-security" element={<ApplicationSecurity />} />
              <Route path="/services/network-security" element={<NetworkSecurity />} />
              <Route path="/services/internal-audit-assessment" element={<InternalAuditAssessment/>} />
              
              {/* 🔥 ISMS Implementation and Audit Sub-Routes */}
              <Route path="/services/isms-implementation-and-audit/isms-implementation" element={<ISMSImplementation />} />
              <Route path="/services/isms-implementation-and-audit/isms-audit" element={<ISMSAudit />} />
              <Route path="/services/isms-implementation-and-audit/design-security-architecture" element={<DesignSecurityArchitecture />} />
              <Route path="/services/isms-implementation-and-audit/vapt" element={<VAPT />} />
              <Route path="/services/isms-implementation-and-audit/data-loss-prevention" element={<DataLossPrevention />} />
              <Route path="/services/isms-implementation-and-audit/vciso" element={<VCISO />} />
              <Route path="/services/isms-implementation-and-audit/web-application-vapt" element={<WebApplicationVAPT />} />
              <Route path="/services/isms-implementation-and-audit/infrastructure-vapt" element={<InfrastructureVAPT />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

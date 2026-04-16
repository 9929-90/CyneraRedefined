import ISMSImplementation from "./Isms";
import ISMSAudit from "./IsmsAudit";
import DesignSecurityArchitecture from "./DesignAndSecurity";
import VAPT from "./VAPT";
import DataLossPrevention from "./DataLoss";
import VCISO from "./Vciso";
import WebApplicationVAPT from "./WebApplicationvapt";
import InfrastructureVAPT from "./Infrastructurevapt";

// Export all components as a default object for easy importing
const ServiceComponents = {
  ISMSImplementation,
  ISMSAudit,
  DesignSecurityArchitecture,
  VAPT,
  DataLossPrevention,
  VCISO,
  WebApplicationVAPT,
  InfrastructureVAPT
};

export default ServiceComponents;
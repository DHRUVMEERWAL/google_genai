"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { AlertTriangle, Info, AlertCircle, MessageSquare, Highlighter as Highlight } from "lucide-react"

interface DocumentAnnotationProps {
  onTextSelect?: (text: string) => void
}

const mockDocumentContent = `
PROFESSIONAL SERVICES AGREEMENT

This Professional Services Agreement ("Agreement") is entered into on January 15, 2024 by and between TechCorp Solutions Inc., a Delaware corporation ("Client"), and Digital Innovation Partners LLC, a California limited liability company ("Service Provider").

RECITALS

WHEREAS, Client desires to engage Service Provider to provide certain professional services related to software development, technical consulting, and digital transformation initiatives; and

WHEREAS, Service Provider has the expertise, experience, and resources necessary to provide such services;

NOW, THEREFORE, in consideration of the mutual covenants and agreements contained herein, the parties agree as follows:

1. SERVICES

1.1 Scope of Services. Service Provider agrees to provide the following services ("Services"):
- Custom software development and application architecture
- Technical consulting and system integration services
- Project management and delivery coordination
- Quality assurance and testing services
- Documentation and training materials development
- Ongoing maintenance and support services

1.2 Service Specifications. The specific deliverables, timelines, and acceptance criteria for each phase of the Services shall be set forth in one or more Statements of Work ("SOW") to be executed by both parties. Each SOW shall be deemed incorporated into and made a part of this Agreement.

1.3 Performance Standards. Service Provider shall perform all Services in a professional and workmanlike manner in accordance with industry best practices and standards. All Services shall be performed by qualified personnel with appropriate skills and experience.

1.4 Service Level Agreements. Service Provider agrees to maintain the following service levels:
- System uptime of 99.5% or greater during business hours
- Response time to critical issues within 2 hours
- Response time to non-critical issues within 24 hours
- Monthly performance reporting and review meetings

1.5 Change Management. Any modifications to the scope of Services must be documented through a formal change request process. Changes affecting timeline, budget, or deliverables require written approval from both parties' authorized representatives.

2. COMPENSATION AND PAYMENT TERMS

2.1 Fees. Client agrees to pay Service Provider the fees set forth in the applicable SOW. Unless otherwise specified, all fees are quoted in U.S. dollars and are non-refundable.

2.2 Payment Terms. Invoices shall be submitted monthly and are due and payable within thirty (30) days of receipt ("Net 30"). Late payments shall incur a service charge of one and one-half percent (1.5%) per month or the maximum rate permitted by law, whichever is less.

2.3 Expenses. Client shall reimburse Service Provider for all reasonable out-of-pocket expenses incurred in connection with the performance of Services, provided such expenses are pre-approved in writing by Client and supported by appropriate documentation.

2.4 Taxes. Each party shall be responsible for its own taxes arising from or relating to this Agreement. Service Provider shall be responsible for all taxes based on its income, and Client shall be responsible for any applicable sales, use, or similar taxes.

2.5 Currency and Exchange Rates. All payments shall be made in U.S. dollars. If any costs are incurred in foreign currencies, they shall be converted to U.S. dollars at the exchange rate published by the Federal Reserve Bank of New York on the date of the expense.

2.6 Disputed Invoices. Client may dispute any invoice by providing written notice within fifteen (15) days of receipt. Undisputed portions of invoices remain due according to the payment terms. Disputed amounts shall be resolved through good faith negotiations.

3. TERM AND TERMINATION

3.1 Term. This Agreement shall commence on the Effective Date and shall continue until December 31, 2024, unless terminated earlier in accordance with the provisions hereof.

3.2 Termination for Convenience. Either party may terminate this Agreement at any time with thirty (30) days prior written notice to the other party.

3.3 Termination for Cause. Either party may terminate this Agreement immediately upon written notice if the other party: (a) materially breaches this Agreement and fails to cure such breach within fifteen (15) days after written notice thereof; (b) becomes insolvent or makes an assignment for the benefit of creditors; or (c) files or has filed against it a petition in bankruptcy.

3.4 Effect of Termination. Upon termination of this Agreement: (a) all rights and obligations of the parties shall cease except those that by their nature should survive; (b) Client shall pay Service Provider for all Services performed and expenses incurred through the date of termination; and (c) each party shall return or destroy all Confidential Information of the other party.

3.5 Transition Services. Upon termination, Service Provider agrees to provide reasonable transition services for up to sixty (60) days to ensure continuity of operations. Such services shall be billed at Service Provider's standard hourly rates.

4. INTELLECTUAL PROPERTY

4.1 Work Product. All work product, deliverables, inventions, discoveries, improvements, and intellectual property created, developed, or conceived by Service Provider in connection with the Services ("Work Product") shall be deemed "work made for hire" under U.S. copyright law. To the extent any Work Product is not deemed work made for hire, Service Provider hereby assigns all right, title, and interest therein to Client.

4.2 Pre-Existing IP. Each party retains all rights in its pre-existing intellectual property. Service Provider grants Client a non-exclusive, royalty-free license to use Service Provider's pre-existing intellectual property solely to the extent necessary to use the Work Product.

4.3 Third-Party IP. Service Provider represents and warrants that the Work Product will not infringe any third-party intellectual property rights. Service Provider shall defend, indemnify, and hold harmless Client from any claims of intellectual property infringement arising from the Work Product.

4.4 Moral Rights. To the extent permitted by law, Service Provider waives any moral rights in the Work Product and agrees not to assert any such rights against Client or its successors and assigns.

4.5 Patent Rights. If any Work Product is subject to patent protection, Service Provider hereby assigns all patent rights to Client and agrees to execute any documents necessary to perfect such assignment.

5. CONFIDENTIALITY

5.1 Definition. "Confidential Information" means any non-public, proprietary, or confidential information disclosed by one party to the other, whether orally, in writing, or in any other form, including but not limited to technical data, trade secrets, know-how, research, product plans, products, services, customers, customer lists, markets, software, developments, inventions, processes, formulas, technology, designs, drawings, engineering, hardware configuration information, marketing, finances, or other business information.

5.2 Obligations. Each party agrees to: (a) hold all Confidential Information in strict confidence; (b) not disclose Confidential Information to any third party without prior written consent; (c) use Confidential Information solely for the purposes of this Agreement; and (d) protect Confidential Information with the same degree of care used to protect its own confidential information, but in no event less than reasonable care.

5.3 Exceptions. The obligations set forth in Section 5.2 shall not apply to information that: (a) is or becomes publicly available through no breach of this Agreement; (b) is rightfully received from a third party without breach of any confidentiality obligation; (c) is independently developed without use of Confidential Information; or (d) is required to be disclosed by law or court order.

5.4 Return of Information. Upon termination of this Agreement or upon request, each party shall promptly return or destroy all Confidential Information and any copies thereof in its possession or control.

5.5 Remedies. Each party acknowledges that disclosure of Confidential Information would cause irreparable harm for which monetary damages would be inadequate. Therefore, each party shall be entitled to seek injunctive relief to enforce the confidentiality obligations.

6. WARRANTIES AND REPRESENTATIONS

6.1 Mutual Warranties. Each party represents and warrants that: (a) it has full corporate power and authority to enter into this Agreement; (b) the execution of this Agreement has been duly authorized; (c) this Agreement has been duly executed and delivered and constitutes a legal, valid, and binding obligation; and (d) the execution and performance of this Agreement will not violate any other agreement to which it is a party.

6.2 Service Provider Warranties. Service Provider represents and warrants that: (a) it has the necessary skills, experience, and resources to perform the Services; (b) the Services will be performed in a professional and workmanlike manner; (c) the Work Product will be original and will not infringe any third-party rights; and (d) it will comply with all applicable laws and regulations in performing the Services.

6.3 Client Warranties. Client represents and warrants that: (a) it has the right to use and disclose any information provided to Service Provider; (b) such information does not infringe any third-party rights; and (c) it will provide accurate and complete information necessary for Service Provider to perform the Services.

6.4 DISCLAIMER. EXCEPT AS EXPRESSLY SET FORTH HEREIN, EACH PARTY DISCLAIMS ALL OTHER WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.

7. INDEMNIFICATION

7.1 Service Provider Indemnification. Service Provider shall defend, indemnify, and hold harmless Client and its officers, directors, employees, and agents from and against any and all claims, damages, losses, costs, and expenses (including reasonable attorneys' fees) arising out of or resulting from: (a) Service Provider's breach of this Agreement; (b) Service Provider's negligent or wrongful acts or omissions; (c) infringement of third-party intellectual property rights by the Work Product; or (d) violation of applicable laws by Service Provider.

7.2 Client Indemnification. Client shall defend, indemnify, and hold harmless Service Provider and its officers, directors, employees, and agents from and against any and all claims, damages, losses, costs, and expenses (including reasonable attorneys' fees) arising out of or resulting from: (a) Client's breach of this Agreement; (b) Client's negligent or wrongful acts or omissions; or (c) Client's use of the Work Product in a manner not contemplated by this Agreement.

7.3 Indemnification Procedures. The indemnified party shall: (a) promptly notify the indemnifying party of any claim; (b) cooperate in the defense of such claim; and (c) allow the indemnifying party to control the defense and settlement of such claim, provided that no settlement shall be made without the indemnified party's consent if it affects the indemnified party's rights or interests.

8. LIMITATION OF LIABILITY

8.1 Limitation. IN NO EVENT SHALL EITHER PARTY BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION LOST PROFITS, LOST DATA, OR BUSINESS INTERRUPTION, REGARDLESS OF THE THEORY OF LIABILITY AND EVEN IF SUCH PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

8.2 Cap on Liability. EXCEPT FOR BREACHES OF CONFIDENTIALITY OR INDEMNIFICATION OBLIGATIONS, EACH PARTY'S TOTAL LIABILITY ARISING OUT OF OR RELATING TO THIS AGREEMENT SHALL NOT EXCEED THE TOTAL AMOUNT PAID OR PAYABLE BY CLIENT TO SERVICE PROVIDER UNDER THIS AGREEMENT IN THE TWELVE (12) MONTHS PRECEDING THE EVENT GIVING RISE TO LIABILITY.

8.3 Essential Purpose. THE PARTIES ACKNOWLEDGE THAT THE LIMITATIONS OF LIABILITY SET FORTH IN THIS SECTION 8 ARE ESSENTIAL ELEMENTS OF THE BARGAIN AND THAT WITHOUT SUCH LIMITATIONS, THE ECONOMIC TERMS OF THIS AGREEMENT WOULD BE SUBSTANTIALLY DIFFERENT.

9. FORCE MAJEURE

9.1 Force Majeure Events. Neither party shall be liable for any failure or delay in performance under this Agreement which is due to fire, flood, earthquake, elements of nature, acts of God, acts of war, terrorism, riots, civil disorders, rebellions, or other causes beyond the reasonable control of such party, provided that such party gives prompt written notice of such cause to the other party.

9.2 Mitigation. Each party shall use reasonable efforts to mitigate the effects of any force majeure event and to resume performance as soon as reasonably practicable.

9.3 Extended Force Majeure. If a force majeure event continues for more than sixty (60) days, either party may terminate this Agreement upon written notice to the other party.

10. INDEPENDENT CONTRACTOR

10.1 Relationship. Service Provider is an independent contractor and not an employee, agent, or representative of Client. Service Provider shall have no authority to bind Client or to incur any obligation on behalf of Client.

10.2 Taxes and Benefits. Service Provider shall be solely responsible for all taxes, withholdings, and other statutory or contractual obligations of any sort, including workers' compensation insurance. Service Provider shall not be entitled to any employee benefits from Client.

10.3 Personnel. Service Provider may engage subcontractors to perform portions of the Services, provided that: (a) Service Provider remains fully responsible for all Services; (b) all subcontractors are bound by confidentiality obligations at least as restrictive as those in this Agreement; and (c) Client consents to the use of such subcontractors, which consent shall not be unreasonably withheld.

11. NON-SOLICITATION

11.1 Employee Non-Solicitation. During the term of this Agreement and for a period of twelve (12) months thereafter, neither party shall, without the prior written consent of the other party, directly or indirectly solicit, induce, recruit, or encourage any employee of the other party to leave their employment or to accept employment with any competitor of such party.

11.2 Customer Non-Solicitation. During the term of this Agreement and for a period of twelve (12) months thereafter, Service Provider shall not directly or indirectly solicit or attempt to solicit any customer or client of Client for services competitive with those provided under this Agreement.

12. DATA PROTECTION AND PRIVACY

12.1 Data Protection Laws. Both parties shall comply with all applicable data protection and privacy laws, including but not limited to the General Data Protection Regulation (GDPR), California Consumer Privacy Act (CCPA), and any other applicable state, federal, or international privacy laws.

12.2 Data Processing. If Service Provider processes personal data on behalf of Client, Service Provider shall: (a) process such data only in accordance with Client's written instructions; (b) implement appropriate technical and organizational measures to protect the data; (c) not transfer data to third countries without adequate safeguards; and (d) assist Client in responding to data subject requests.

12.3 Data Breach Notification. Service Provider shall notify Client within 24 hours of becoming aware of any actual or suspected data breach involving Client's data and shall cooperate in any investigation or remediation efforts.

13. COMPLIANCE AND REGULATORY MATTERS

13.1 Legal Compliance. Each party shall comply with all applicable laws, regulations, and industry standards in the performance of its obligations under this Agreement.

13.2 Export Controls. Service Provider acknowledges that the Work Product may be subject to export control laws and regulations. Service Provider shall comply with all applicable export control requirements.

13.3 Anti-Corruption. Neither party shall engage in any corrupt practices, including but not limited to bribery, kickbacks, or other improper payments in connection with this Agreement.

14. DISPUTE RESOLUTION

14.1 Negotiation. The parties shall attempt to resolve any dispute arising under this Agreement through good faith negotiations between senior executives of each party.

14.2 Mediation. If the dispute cannot be resolved through negotiation within thirty (30) days, the parties shall submit the dispute to mediation before a mutually agreed mediator.

14.3 Arbitration. If mediation is unsuccessful, any remaining dispute shall be resolved through binding arbitration in accordance with the Commercial Arbitration Rules of the American Arbitration Association.

14.4 Injunctive Relief. Notwithstanding the foregoing, either party may seek injunctive relief in any court of competent jurisdiction to protect its intellectual property rights or confidential information.

15. GENERAL PROVISIONS

15.1 Governing Law. This Agreement shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of laws principles.

15.2 Jurisdiction. Any legal action or proceeding arising under this Agreement shall be brought exclusively in the federal or state courts located in San Francisco County, California, and the parties hereby consent to the personal jurisdiction and venue therein.

15.3 Entire Agreement. This Agreement, together with any SOWs executed hereunder, constitutes the entire agreement between the parties and supersedes all prior and contemporaneous agreements, representations, and understandings of the parties.

15.4 Amendment. This Agreement may be amended only by a written instrument signed by both parties.

15.5 Waiver. No waiver of any provision of this Agreement shall be deemed or shall constitute a waiver of any other provision. No waiver shall be effective unless in writing and signed by the party to be charged.

15.6 Severability. If any provision of this Agreement is held to be invalid or unenforceable, the remaining provisions shall remain in full force and effect, and the invalid or unenforceable provision shall be replaced with a valid and enforceable provision that most closely approximates the intent of the original provision.

15.7 Assignment. Neither party may assign this Agreement without the prior written consent of the other party, except that either party may assign this Agreement to an affiliate or in connection with a merger, acquisition, or sale of all or substantially all of its assets.

15.8 Notices. All notices required or permitted hereunder shall be in writing and shall be deemed given when delivered personally, sent by confirmed facsimile, sent by confirmed email, or sent by certified or registered mail, return receipt requested, to the addresses set forth below or to such other address as either party may specify in writing.

15.9 Counterparts. This Agreement may be executed in counterparts, each of which shall be deemed an original and all of which together shall constitute one and the same instrument. Electronic signatures shall be deemed original signatures for all purposes.

15.10 Survival. The provisions of Sections 4 (Intellectual Property), 5 (Confidentiality), 7 (Indemnification), 8 (Limitation of Liability), 11 (Non-Solicitation), 12 (Data Protection), and 15 (General Provisions) shall survive termination of this Agreement.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

TECHCORP SOLUTIONS INC.

By: _________________________
Name: Sarah Johnson
Title: Chief Executive Officer
Date: January 15, 2024

DIGITAL INNOVATION PARTNERS LLC

By: _________________________
Name: Michael Chen
Title: Managing Partner
Date: January 15, 2024

EXHIBIT A - STATEMENT OF WORK #1

Project: Customer Portal Development

1. PROJECT OVERVIEW
Service Provider shall develop a comprehensive customer portal web application for Client's existing customer base, including user authentication, account management, order tracking, and customer support features.

2. DELIVERABLES
- Technical architecture and design documentation
- Frontend web application (React.js with TypeScript)
- Backend API services (Node.js/Express with GraphQL)
- Database design and implementation (PostgreSQL with Redis caching)
- User authentication and authorization system (OAuth 2.0/OIDC)
- Payment processing integration (Stripe and PayPal)
- Real-time notifications system (WebSocket implementation)
- Responsive mobile design (Progressive Web App features)
- Comprehensive testing suite (Unit, Integration, E2E testing)
- CI/CD pipeline setup (GitHub Actions with automated deployments)
- Monitoring and logging infrastructure (DataDog integration)
- Security scanning and vulnerability assessment
- Performance optimization and load testing
- Deployment and hosting setup (AWS with auto-scaling)
- User documentation and training materials
- Administrative dashboard for client management

3. TIMELINE
Phase 1 (Weeks 1-4): Requirements gathering and technical design
- Stakeholder interviews and requirements documentation
- Technical architecture design and technology stack selection
- Database schema design and API specification
- UI/UX wireframes and design mockups
- Security and compliance requirements analysis

Phase 2 (Weeks 5-12): Core development and integration
- Backend API development and database implementation
- Frontend application development with responsive design
- User authentication and authorization implementation
- Payment processing integration and testing
- Real-time features development (notifications, live chat)
- Administrative dashboard development

Phase 3 (Weeks 13-16): Testing, refinement, and deployment
- Comprehensive testing (unit, integration, end-to-end)
- Performance optimization and load testing
- Security testing and vulnerability assessment
- User acceptance testing with client stakeholders
- Production deployment and monitoring setup

Phase 4 (Weeks 17-18): Training and knowledge transfer
- User training sessions for client staff
- Administrative training for system management
- Documentation handover and knowledge transfer
- Post-launch support and issue resolution

4. ACCEPTANCE CRITERIA
Each deliverable must meet the specifications outlined in the technical requirements document and pass all defined test cases. Client shall have five (5) business days to review and approve each deliverable. Acceptance criteria include:
- All functional requirements implemented and tested
- Performance benchmarks met (page load times under 2 seconds)
- Security requirements satisfied (penetration testing passed)
- Cross-browser compatibility verified
- Mobile responsiveness confirmed
- Accessibility standards compliance (WCAG 2.1 AA)

5. PROJECT FEES
Total project fee: $125,000
Payment schedule:
- 25% ($31,250) upon execution of this SOW
- 25% ($31,250) upon completion of Phase 1
- 25% ($31,250) upon completion of Phase 2
- 25% ($31,250) upon final acceptance of all deliverables

6. CHANGE REQUESTS
Any changes to the scope of work must be documented in writing and approved by both parties. Additional fees for change requests shall be calculated at Service Provider's standard hourly rates:
- Senior Developer: $175 per hour
- Project Manager: $150 per hour
- UI/UX Designer: $125 per hour
- Quality Assurance: $100 per hour

EXHIBIT B - DATA SECURITY REQUIREMENTS

1. SECURITY STANDARDS
Service Provider shall implement and maintain security measures that comply with industry standards including but not limited to:
- SOC 2 Type II compliance with annual audits
- GDPR and CCPA privacy requirements compliance
- PCI DSS Level 1 compliance for payment processing
- ISO 27001 information security management standards
- NIST Cybersecurity Framework implementation
- Regular security audits and penetration testing (quarterly)
- Vulnerability assessments and remediation procedures

2. DATA HANDLING
All client data shall be:
- Encrypted in transit using TLS 1.3 or higher
- Encrypted at rest using AES-256 encryption
- Stored in secure, access-controlled environments with multi-factor authentication
- Backed up regularly with tested recovery procedures (RTO: 4 hours, RPO: 1 hour)
- Subject to data retention and deletion policies per regulatory requirements
- Classified and handled according to sensitivity levels
- Monitored for unauthorized access or suspicious activity

3. ACCESS CONTROLS
- Multi-factor authentication required for all system access
- Role-based access controls with principle of least privilege
- Regular access reviews and deprovisioning procedures (monthly)
- Privileged access management for administrative functions
- Session management with automatic timeout policies
- Audit logging of all data access and modifications
- Network segmentation and firewall protection
- VPN access required for remote connections

4. INCIDENT RESPONSE
Service Provider shall maintain a comprehensive incident response plan including:
- 24/7 security monitoring and alerting
- Incident classification and escalation procedures
- Client notification within 24 hours of any suspected security incident
- Forensic investigation capabilities and evidence preservation
- Communication plan for stakeholders and regulatory bodies
- Business continuity and disaster recovery procedures
- Post-incident review and improvement processes

5. COMPLIANCE MONITORING
- Continuous compliance monitoring and reporting
- Regular security awareness training for all personnel
- Third-party security assessments and certifications
- Vendor risk management for all subcontractors
- Security metrics and KPI tracking
- Regulatory compliance reporting and documentation

EXHIBIT C - SERVICE LEVEL AGREEMENT

1. AVAILABILITY COMMITMENTS
- System uptime: 99.9% availability during business hours (6 AM - 10 PM PST)
- Planned maintenance windows: Maximum 4 hours per month, scheduled during off-peak hours
- Unplanned downtime: Maximum 2 hours per month
- Network connectivity: 99.5% availability with redundant internet connections

2. PERFORMANCE STANDARDS
- Page load times: Under 2 seconds for 95% of requests
- API response times: Under 500ms for 99% of requests
- Database query performance: Under 100ms for standard operations
- File upload/download speeds: Minimum 10 Mbps throughput
- Concurrent user support: Up to 1,000 simultaneous users

3. SUPPORT RESPONSE TIMES
Critical Issues (System down, security breach):
- Initial response: Within 1 hour
- Status updates: Every 2 hours until resolution
- Resolution target: Within 4 hours

High Priority Issues (Major functionality impaired):
- Initial response: Within 4 hours
- Status updates: Every 8 hours until resolution
- Resolution target: Within 24 hours

Medium Priority Issues (Minor functionality issues):
- Initial response: Within 8 hours
- Resolution target: Within 72 hours

Low Priority Issues (Enhancement requests, documentation):
- Initial response: Within 24 hours
- Resolution target: Within 1 week

4. MONITORING AND REPORTING
- Real-time system monitoring with automated alerting
- Monthly performance reports with SLA compliance metrics
- Quarterly business reviews with stakeholder presentations
- Annual capacity planning and infrastructure assessments
- 24/7 network operations center (NOC) monitoring

5. REMEDIES FOR SLA FAILURES
Service credits shall be applied to Client's account for SLA failures:
- Availability below 99.9%: 5% credit of monthly fees
- Availability below 99.5%: 10% credit of monthly fees
- Availability below 99.0%: 25% credit of monthly fees
- Critical issue response time exceeded: $500 credit per incident
- High priority response time exceeded: $250 credit per incident

EXHIBIT D - INTELLECTUAL PROPERTY SCHEDULE

1. CLIENT PRE-EXISTING IP
- TechCorp trademark and brand assets
- Existing customer database and business processes
- Proprietary algorithms and business logic
- Legacy system integrations and data formats

2. SERVICE PROVIDER PRE-EXISTING IP
- Development frameworks and code libraries
- Project management methodologies and templates
- Testing tools and automation scripts
- Monitoring and deployment infrastructure

3. THIRD-PARTY LICENSES
- React.js (MIT License)
- Node.js and npm packages (Various open source licenses)
- PostgreSQL database (PostgreSQL License)
- AWS services (Commercial license)
- Stripe payment processing (Commercial API license)
- DataDog monitoring (Commercial SaaS license)

4. WORK PRODUCT OWNERSHIP
All custom code, configurations, and documentation created specifically for this project shall be owned by Client, including:
- Custom React components and applications
- API endpoints and business logic
- Database schemas and stored procedures
- Configuration files and deployment scripts
- User documentation and training materials
- Test suites and quality assurance procedures

EXHIBIT E - CHANGE MANAGEMENT PROCEDURES

1. CHANGE REQUEST PROCESS
- All changes must be submitted in writing using the standard change request form
- Changes must include detailed description, business justification, and impact analysis
- Technical feasibility assessment required within 5 business days
- Cost and timeline estimates provided within 10 business days
- Client approval required before implementation begins

2. CHANGE CATEGORIES
Minor Changes (Under $5,000):
- Approved by project manager
- Implementation within current sprint cycle
- No formal change control board review required

Major Changes ($5,000 - $25,000):
- Requires change control board approval
- Impact assessment on timeline and budget
- Formal documentation and approval process

Significant Changes (Over $25,000):
- Executive sponsor approval required
- Comprehensive impact analysis
- Potential SOW amendment required
- Stakeholder communication plan

3. EMERGENCY CHANGES
- Security-related changes may be implemented immediately
- Post-implementation documentation required within 24 hours
- Retroactive approval process for emergency changes
- Root cause analysis and prevention measures

This comprehensive agreement demonstrates the platform's ability to analyze complex legal documents with multiple exhibits, detailed clauses, and various risk levels across different sections.
`

const annotations = [
  {
    id: "ann1",
    startIndex: 1200,
    endIndex: 1280,
    text: "Custom software development and application architecture",
    type: "info",
    title: "Service Scope",
    summary: "Broadly defined services - consider adding more specific deliverables and success metrics",
    riskLevel: "medium",
  },
  {
    id: "ann2",
    startIndex: 2100,
    endIndex: 2180,
    text: "Late payments shall incur a service charge of one and one-half percent (1.5%) per month",
    type: "warning",
    title: "Late Payment Penalty",
    summary: "High penalty rate - above market standard of 1-1.2% per month",
    riskLevel: "high",
  },
  {
    id: "ann3",
    startIndex: 2800,
    endIndex: 2880,
    text: "Either party may terminate this Agreement at any time with thirty (30) days prior written notice",
    type: "critical",
    title: "Termination for Convenience",
    summary: "Allows termination without cause - may impact project continuity and investment recovery",
    riskLevel: "high",
  },
  {
    id: "ann4",
    startIndex: 4200,
    endIndex: 4350,
    text: "All work product, deliverables, inventions, discoveries, improvements, and intellectual property created, developed, or conceived by Service Provider",
    type: "info",
    title: "IP Ownership",
    summary: "Work-for-hire clause ensures client owns all deliverables - standard and favorable",
    riskLevel: "low",
  },
  {
    id: "ann5",
    startIndex: 6800,
    endIndex: 6950,
    text: "Service Provider represents and warrants that the Work Product will not infringe any third-party intellectual property rights",
    type: "warning",
    title: "IP Indemnification",
    summary: "Strong IP warranty but consider adding insurance requirements for large projects",
    riskLevel: "medium",
  },
  {
    id: "ann6",
    startIndex: 9200,
    endIndex: 9400,
    text: "IN NO EVENT SHALL EITHER PARTY BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES",
    type: "critical",
    title: "Liability Limitation",
    summary: "Broad exclusion of consequential damages - standard but may limit recovery for business losses",
    riskLevel: "medium",
  },
  {
    id: "ann7",
    startIndex: 9600,
    endIndex: 9800,
    text: "EACH PARTY'S TOTAL LIABILITY ARISING OUT OF OR RELATING TO THIS AGREEMENT SHALL NOT EXCEED THE TOTAL AMOUNT PAID OR PAYABLE BY CLIENT",
    type: "warning",
    title: "Liability Cap",
    summary: "Liability capped at contract value - reasonable but consider if adequate for potential damages",
    riskLevel: "medium",
  },
  {
    id: "ann8",
    startIndex: 11000,
    endIndex: 11150,
    text: "During the term of this Agreement and for a period of twelve (12) months thereafter, neither party shall directly or indirectly solicit",
    type: "info",
    title: "Non-Solicitation",
    summary: "Mutual non-solicitation clause - standard 12-month period is reasonable",
    riskLevel: "low",
  },
  {
    id: "ann9",
    startIndex: 15200,
    endIndex: 15350,
    text: "Service Provider shall notify Client within 24 hours of becoming aware of any actual or suspected data breach",
    type: "info",
    title: "Data Breach Notification",
    summary: "24-hour notification requirement aligns with GDPR and industry best practices",
    riskLevel: "low",
  },
  {
    id: "ann10",
    startIndex: 18500,
    endIndex: 18650,
    text: "If mediation is unsuccessful, any remaining dispute shall be resolved through binding arbitration",
    type: "warning",
    title: "Mandatory Arbitration",
    summary: "Binding arbitration clause limits access to courts - consider implications for complex disputes",
    riskLevel: "medium",
  },
]

interface TooltipProps {
  annotation: (typeof annotations)[0]
  position: { x: number; y: number }
  visible: boolean
}

function AnnotationTooltip({ annotation, position, visible }: TooltipProps) {
  if (!visible) return null

  return (
    <div
      className="fixed z-50 max-w-sm p-3 bg-popover border rounded-lg shadow-lg pointer-events-none"
      style={{
        left: Math.min(position.x, window.innerWidth - 300),
        top: Math.max(position.y - 100, 10),
      }}
    >
      <div className="flex items-start gap-2">
        {annotation.type === "critical" && <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />}
        {annotation.type === "warning" && <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />}
        {annotation.type === "info" && <Info className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />}
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm text-popover-foreground">{annotation.title}</p>
          <p className="text-xs text-muted-foreground mt-1">{annotation.summary}</p>
          <Badge
            className={`text-xs mt-2 ${
              annotation.riskLevel === "high"
                ? "bg-red-500/10 text-red-400 border-red-500/20"
                : annotation.riskLevel === "medium"
                  ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                  : "bg-green-500/10 text-green-400 border-green-500/20"
            }`}
          >
            {annotation.riskLevel} risk
          </Badge>
        </div>
      </div>
    </div>
  )
}

export function DocumentAnnotation({ onTextSelect }: DocumentAnnotationProps) {
  const [selectedText, setSelectedText] = useState("")
  const [hoveredAnnotation, setHoveredAnnotation] = useState<string | null>(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })
  const documentRef = useRef<HTMLDivElement>(null)

  const handleTextSelection = () => {
    const selection = window.getSelection()
    if (selection && selection.toString().trim()) {
      const text = selection.toString().trim()
      setSelectedText(text)
      if (onTextSelect) {
        onTextSelect(text)
      }
    }
  }

  const renderAnnotatedText = () => {
    let result = mockDocumentContent
    let offset = 0

    const sortedAnnotations = [...annotations].sort((a, b) => a.startIndex - b.startIndex)

    sortedAnnotations.forEach((annotation) => {
      const startIndex = annotation.startIndex + offset
      const endIndex = annotation.endIndex + offset

      const beforeText = result.substring(0, startIndex)
      const annotatedText = result.substring(startIndex, endIndex)
      const afterText = result.substring(endIndex)

      const isHovered = hoveredAnnotation === annotation.id

      const highlightClass = isHovered
        ? "bg-primary/40 text-primary-foreground"
        : annotation.type === "critical"
          ? "bg-red-100 text-red-900 dark:bg-red-900/30 dark:text-red-100 hover:bg-red-200 dark:hover:bg-red-900/50"
          : annotation.type === "warning"
            ? "bg-yellow-100 text-yellow-900 dark:bg-yellow-900/30 dark:text-yellow-100 hover:bg-yellow-200 dark:hover:bg-yellow-900/50"
            : "bg-blue-100 text-blue-900 dark:bg-blue-900/30 dark:text-blue-100 hover:bg-blue-200 dark:hover:bg-blue-900/50"

      const annotationElement = `<span 
        class="cursor-pointer transition-all duration-200 ${highlightClass} px-1 py-0.5 rounded-sm border-b-2 ${
          annotation.type === "critical"
            ? "border-red-400"
            : annotation.type === "warning"
              ? "border-yellow-400"
              : "border-blue-400"
        }" 
        data-annotation-id="${annotation.id}"
      >${annotatedText}</span>`

      result = beforeText + annotationElement + afterText
      offset += annotationElement.length - annotatedText.length
    })

    return result
  }

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.dataset.annotationId) {
        setHoveredAnnotation(target.dataset.annotationId)
        setTooltipPosition({ x: e.clientX, y: e.clientY })
      }
    }

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const relatedTarget = e.relatedTarget as HTMLElement

      // Only clear if we're not moving to another annotated element
      if (target.dataset.annotationId && (!relatedTarget || !relatedTarget.dataset.annotationId)) {
        setHoveredAnnotation(null)
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.dataset.annotationId && hoveredAnnotation) {
        setTooltipPosition({ x: e.clientX, y: e.clientY })
      }
    }

    const handleDocumentMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest("[data-annotation-id]")) {
        setHoveredAnnotation(null)
      }
    }

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.dataset.annotationId) {
        const annotation = annotations.find((ann) => ann.id === target.dataset.annotationId)
        if (annotation && onTextSelect) {
          onTextSelect(annotation.text)
        }
      }
    }

    if (documentRef.current) {
      const element = documentRef.current
      element.addEventListener("mouseover", handleMouseOver)
      element.addEventListener("mouseout", handleMouseOut)
      element.addEventListener("mousemove", handleMouseMove)
      element.addEventListener("mouseleave", handleDocumentMouseLeave)
      element.addEventListener("click", handleClick)

      return () => {
        element.removeEventListener("mouseover", handleMouseOver)
        element.removeEventListener("mouseout", handleMouseOut)
        element.removeEventListener("mousemove", handleMouseMove)
        element.removeEventListener("mouseleave", handleDocumentMouseLeave)
        element.removeEventListener("click", handleClick)
      }
    }
  }, [onTextSelect]) // Removed hoveredAnnotation from dependencies to prevent re-binding

  const hoveredAnnotationData = annotations.find((ann) => ann.id === hoveredAnnotation)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Annotated Document</h2>
          <p className="text-muted-foreground">
            Hover over highlighted text for explanations, or select text to ask questions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Highlight className="h-4 w-4 mr-2" />
            Highlight Mode
          </Button>
          <Button variant="outline" size="sm">
            <MessageSquare className="h-4 w-4 mr-2" />
            Ask AI
          </Button>
        </div>
      </div>

      {selectedText && (
        <Card className="border-primary">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <MessageSquare className="h-5 w-5 text-primary mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-sm">Selected Text:</p>
                <p className="text-sm text-muted-foreground italic">"{selectedText}"</p>
                <Button size="sm" className="mt-2" onClick={() => onTextSelect?.(selectedText)}>
                  Ask AI about this text
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5" />
            Document Content
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[700px] pr-4">
            <div
              ref={documentRef}
              className="prose prose-sm max-w-none text-foreground leading-relaxed"
              style={{ whiteSpace: "pre-wrap", lineHeight: "1.7" }}
              onMouseUp={handleTextSelection}
              dangerouslySetInnerHTML={{ __html: renderAnnotatedText() }}
            />
          </ScrollArea>
        </CardContent>
      </Card>

      {hoveredAnnotationData && (
        <AnnotationTooltip
          annotation={hoveredAnnotationData}
          position={tooltipPosition}
          visible={!!hoveredAnnotation}
        />
      )}
    </div>
  )
}

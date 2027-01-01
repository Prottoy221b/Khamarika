

# Software Requirements Specification
## KHAMARIKA---- —A connected platform with full crop & livestock management systems, vet appointments & disease diagnosis, agri-inputs trading, and direct farm-to-buyer produce sales — all in one place.


**Version:** 0.2 — Draft  
**Date:** January 1, 2027  
**Course:** CSE 3412 · System Analysis and Design Lab · Section B · Fall 2026  
**Team:** Syndicate-1  
**Prepared by:** Nagib Mahmud Prottoy-0112430215 (Project Manager and Development Lead)
Sazzad Bashar Nihal-0112430220 (System Analyst/UX)
Md Mahir Abdur Rohman-0112430233 (QA Lead and Development)

  
**Course Teacher:** Rejwan Ahmed, CSE Department, United International University (UIU)  
**Status:** On going
---


## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 0.1 | 2026-12-14 | Nagib Mahmud Prottoy | First draft: Sections 1–2 (scope and product description) |

| 0.1 | 2027-01-01 | Nagib Mahmud Prottoy  | Aligned product vision, six signup roles, cross-platform scope, proposed architecture, integrations, and operational requirements; corrected copied and inconsistent content. |

> **---

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) defines all functional and non-functional requirements for **KHAMARIKA** — a digital agriculture and livestock management platform designed to support farmers and other agriculture-related stakeholders in Bangladesh.

The primary purpose of this document is to establish a clear and comprehensive understanding of the system's objectives, features, functionalities, constraints, and expected behavior. It serves as a formal reference for identifying what the system is expected to accomplish and how different users will interact with its services. The document will guide the system analysis, design, development, testing, and future maintenance activities of the Khamarika platform.
This document is intended for the following readers:
- **Development team** — to understand the system requirements and use them as a foundation for system design and implementation.

- **Course Teacher and evaluators** — to review the system specifications, assess project completeness, and understand the system for future improvements and maintenance.

- **QA team** — to identify test scenarios and verify whether the system satisfies its specified requirements.

- **Stakeholders and future maintainers** — to understand the services and functionalities the platform aims to provide.


---

### 1.2 Scope

**System name:**KHAMARIKA

Khamarika is a digital agriculture and livestock management platform designed to connect farmers, poultry owners, cow owners, agricultural experts, rural veterinary practitioners, buyers, and sellers through a unified platform. The system aims to simplify agricultural and livestock-related activities by providing farm management facilities, expert consultation services, health management support, and an agricultural marketplace

#### What the system WILL do (Must / Should from MoSCoW):

Allow users to register and access the platform based on their respective roles, including Crop Owner/Farmer, Poultry Owner, Cow Owner, Agronomist/Krishibid, Veterinary Doctor, and Buyer/Seller. Admin access shall be assigned internally.
Allow farmers to manage crop-related information and maintain records of their agricultural activities.
Allow poultry and cow owners to maintain livestock records and monitor their farming activities.
Provide information and support related to common agricultural and livestock diseases and health management.
Allow farmers to discover and connect with Krishibid for agricultural advice and consultation.
Allow poultry and cow owners to discover and connect with Veterinary Doctor for livestock health-related assistance.
Support consultation requests and appointment management between users and agricultural or veterinary experts.
Provide an agricultural marketplace where users can buy and sell products such as seeds, fertilizers, agricultural medicines, eggs, milk, vegetables, and other farming-related products.
Allow sellers to manage product listings and relevant product information.
Provide accounting facilities to record farming-related income, expenses, and other financial activities.
Generate relevant reports to help users monitor their farming activities and financial performance.
Allow administrators to manage users, verify experts, monitor marketplace activities, and oversee the overall platform.


#### What the system WON'T do — MoSCoW Won't (explicitly out of scope):

- 
Provide automated AI-based disease diagnosis or treatment recommendations.
Replace physical consultations, field visits, or professional veterinary examinations.
Directly manufacture, store, or physically distribute agricultural products, medicines, seeds, or fertilizers.
Provide automated delivery and transportation services for marketplace products.
Guarantee agricultural production, livestock health, or financial profitability.
Provide government-level agricultural subsidies, loan approval, or financial disbursement services.
Integrate with external government agricultural information systems unless explicitly included in a future development phase.
Support offline operation without an internet connection.


#### Business goals:

Business Goals:

G1 — Consultation Commission: Generate revenue by collecting a predefined percentage of the consultation fees from appointments booked with Krishibid and Veterinary Doctors through the Khamarika platform.
G2 — Marketplace Commission: Generate revenue by collecting a predefined percentage of successful sales transactions when farmers, poultry owners, and cow owners sell their agricultural and livestock products through the marketplace.
G3 — Own Shop Revenue: Generate direct revenue by selling agricultural products, including fertilizers, medicines, and other farming-related products through Khamarika's own online shop.
G4 — Premium Subscription Revenue: Generate recurring revenue by offering premium subscription plans that provide users with additional features, services, and benefits beyond the standard version.
G5 — Advertisement Revenue: Generate additional revenue by providing advertising opportunities to relevant businesses, brands, and agricultural product suppliers within the Khamarika platform.
G6 — Third-Party Seller Commission: Generate revenue by collecting a predefined percentage of sales made by third-party sellers who list and sell products such as fertilizers, agricultural medicines, seeds, and other farming-related products through the platform.
G7 — Business Growth and Sustainability: Establish a sustainable digital agricultural business model by combining consultation commissions, marketplace transactions, direct product sales, premium subscriptions, and advertising revenue.


---

### 1.3 Definitions, Acronyms and Abbreviations
1.3 Definitions, Acronyms and Abbreviations
Term	Definition
Khamarika--	A digital agriculture and livestock management platform that connects farmers, livestock owners, agricultural experts, veterinary doctors, buyers, and sellers.
Farmer--	A registered user who manages agricultural activities, including crop cultivation and related farm operations.
Poultry Owner	--A registered user who manages poultry farming activities, including bird records, production, and health management.
Cow Owner	--A registered user who manages cattle farming activities, including animal records, production, and health management.
Krishibid--	An agricultural expert who provides professional agricultural information, advice, and consultation to farmers.
Veterinary-- Doctor	A qualified professional who provides veterinary consultation and healthcare-related services for livestock and poultry.
Admin--	An authorized system administrator responsible for managing users, monitoring platform activities, and maintaining overall system operations.
Buyer	--A platform user who purchases agricultural, livestock, or farming-related products through the marketplace.
Seller--	A platform user or business that lists and sells agricultural or livestock-related products through the marketplace.
Marketplace	--An online platform within Khamarika where buyers and sellers can trade agricultural and livestock-related products.
Own Shop--	The dedicated online store operated by Khamarika for selling its own agricultural products, medicines, fertilizers, and other farming supplies.
Third-Party Seller--	An external seller who uses the Khamarika marketplace to list and sell products.
Consultation--	A professional advisory session between a user and a Krishibid or Veterinary Doctor.
Commission--	A predefined percentage of a transaction or service fee collected by Khamarika as revenue.
Premium Subscription--	A paid subscription plan that provides users with additional features or services beyond the standard platform offerings.
Dashboard--	A personalized interface that displays relevant information, activities, and management options based on a user's role.
AI--	Artificial Intelligence — technology that enables computer systems to perform tasks that typically require human intelligence.
SRS--	Software Requirements Specification — a document describing the functional and non-functional requirements of a software system.
FR--	Functional Requirement — a specification describing a function or service that the system must provide.
NFR--	Non-Functional Requirement — a specification describing the quality attributes, constraints, or performance expectations of the system.
UI--	User Interface — the visual components through which users interact with the system.
UX--	User Experience — the overall experience a user has while interacting with the system.
RBAC--	Role-Based Access Control — a security mechanism that determines user permissions based on assigned roles.
OTP--	One-Time Password — a temporary verification code used to authenticate or verify a user.
API--	Application Programming Interface — a mechanism that allows different software systems to communicate with each other.
DB--	Database — an organized collection of data stored and managed electronically.
RTM--	Requirements Traceability Matrix — a document that links system requirements to their corresponding design elements and test cases.
MoSCoW--	A prioritization technique that categorizes requirements as Must have, Should have, Could have, and Won't have.


### 1.4 References

1.4 References
The following references provide the foundational information, guidelines, and technical standards used in the analysis, specification, and development of the Khamarika platform.
Project Team — Khamarika Project Proposal, including the project objectives, proposed features, business model, and system scope.
Project Team — Stakeholder Interview Records: Interviews with farmers, poultry owners, and cow owners regarding their farming activities, management challenges, and digital service requirements. (Add actual interview dates.)
Project Team — Expert Interview Records: Interviews with Krishibid and Veterinary Doctors regarding agricultural consultation, livestock health management, and appointment-related requirements. (Add actual interview dates.)
Project Team — Stakeholder Survey: Questionnaire responses collected from potential Khamarika users regarding agricultural services, farm management, marketplace requirements, and digital platform preferences. (Add survey date and number of respondents, if conducted.)
Bangladesh Bureau of Statistics (BBS) — Yearbook of Agricultural Statistics of Bangladesh 2024. Bangladesh Bureau of Statistics, 2025.
Department of Agricultural Extension (DAE), Bangladesh — Agricultural Extension Manual. Ministry of Agriculture, Government of the People's Republic of Bangladesh.
Department of Livestock Services (DLS), Bangladesh — National Guidelines on Good Livestock Production Practices. Government of the People's Republic of Bangladesh.
Bangladesh Agricultural Research Council (BARC) — Bangladesh Journal of Agriculture and other relevant agricultural research publications.
IEEE — IEEE Std 830-1998: IEEE Recommended Practice for Software Requirements Specifications.
ISO/IEC/IEEE — ISO/IEC/IEEE 29148:2018: Systems and Software Engineering — Life Cycle Processes — Requirements Engineering.
OWASP Foundation — OWASP Top 10: Web Application Security Risks. https://owasp.org/www-project-top-ten/
Payment Service Provider Documentation — Official API and integration documentation of the payment service providers selected for Khamarika, if online payment integration is included.
Project Team — Khamarika UI/UX Design and Prototype Documentation, including interface designs, user flows, and system models. (Add the actual Figma or prototype link when available.)

---

1.5 Overview
The remainder of this document is organized as follows:

Section 2 — Overall Description provides a general overview of the Khamarika platform, including its product perspective, major functions, user classes and characteristics, operating environment, design and implementation constraints, and assumptions and dependencies.
Section 3 — External Interface Requirements describes how Khamarika interacts with users, hardware, external software systems, and communication networks. It includes the requirements for user interfaces, hardware interfaces, software interfaces, and communication interfaces.
Section 4 — Functional Requirements specifies the detailed functional requirements of Khamarika, covering user management, farm management, crop and livestock management, disease and health management, expert consultation, appointment management, marketplace operations, product management, accounting, reporting, and administrative functionalities.
Section 5 — Non-Functional Requirements defines the quality attributes and operational expectations of the system, including performance, security, usability, reliability, availability, maintainability, scalability, and compatibility.
Section 6 — Other Requirements covers additional system requirements related to data retention, backup and recovery, legal and regulatory compliance, data migration, and user training.
Appendix A — Analysis and Design Models contains the system analysis and design diagrams, including the context diagram, Data Flow Diagrams (DFD), Use Case Diagram and descriptions, Activity Diagrams, Class Diagram, Sequence Diagrams, State Machine Diagrams, and Entity Relationship Diagram (ERD).
Appendix B — Requirements Traceability Matrix (RTM) provides traceability between the identified functional and non-functional requirements, their corresponding use cases, design elements, and test cases.
Appendix C — Supplementary Information contains additional project terminology, supporting information, and the team's AI-use disclosure statement.
## 2. Overall Description

### 2.1 Product Perspective

KHAMARIKA is an integrated AgriTech platform for Bangladesh, connecting crop farmers, poultry owners, cow owners, Agronomists/Krishibid, Veterinary Doctors, buyers, and sellers. It combines farm and livestock management, health information, expert discovery and consultation, a multi-vendor marketplace, Khamarika's own shop, accounting, reporting, payments, notifications, and administration.

The platform shall be accessible through a responsive web application and Android/iOS mobile applications. All clients shall use a shared backend API and central data store.

**Six public signup roles:** Crop Owner/Farmer, Poultry Owner, Cow Owner, Agronomist/Krishibid, Veterinary Doctor, and Buyer/Seller. Admin is a privileged role assigned internally and is not selectable during public registration. Buyer and seller functions are marketplace capabilities; eligible users may buy and sell using one account, subject to platform permissions.

**Major product areas:** (1) public homepage, registration, login, password recovery, and role-specific dashboards; (2) crop, poultry, and cattle records and activity tracking; (3) searchable crop/livestock disease information; (4) verified expert profiles, location-aware search, consultation requests, availability, and appointments; (5) third-party marketplace listings, cart, checkout, and order tracking; (6) separate Khamarika shop catalogue, stock, and orders; (7) farm income/expense accounting and reports; and (8) subscriptions, advertisements, payments, notifications, moderation, and admin operations.

The initial release provides informational disease content and access to qualified experts; it does not automatically diagnose disease or prescribe treatment. Physical examinations and professional judgment remain the responsibility of qualified practitioners.

**External integrations:** Potential integrations include approved Bangladesh payment providers (such as bKash/Nagad through a supported provider), SMS/OTP, email, push notifications (such as Firebase Cloud Messaging), maps/geocoding, and video/voice consultation services. These are conditional until providers, API terms, costs, credentials, and sandbox access are confirmed. No diagnostic-centre portal or healthcare-specific integration is assumed.

**Architecture approach:** Start with a modular monolith backend and versioned APIs. Keep business domains separated so that services can be extracted later if justified; microservices are not required for the initial release.

2.2 Product Functions
The following section provides a summary of the major and supporting functions that the Khamarika platform is expected to provide.
Major Functions:
ID	Function	Description
F1	User Registration and Authentication	Allows users to register, log in, and access the platform according to their assigned roles and permissions.
F2	User Profile and Role Management	Allows users to manage their profiles and enables administrators to manage user roles and permissions.
F3	Crop Management	Allows farmers to manage crop information, cultivation activities, and agricultural records.
F4	Poultry Management	Allows poultry owners to maintain poultry records, monitor production, and manage poultry farming activities.
F5	Cattle Management	Allows cow owners to maintain cattle records and monitor livestock-related farming activities.
F6	Disease and Health Management	Provides agricultural and livestock-related disease information and health management support.
F7	Expert Discovery and Consultation	Allows users to find and connect with Krishibid and Veterinary Doctors for professional consultation.
F8	Appointment Management	Allows users and experts to request, schedule, manage, and track consultation appointments.
F9	Agricultural Marketplace	Allows users to buy and sell agricultural and livestock-related products through an integrated marketplace.
F10	Own Shop Management	Allows customers to browse and purchase fertilizers, agricultural medicines, and other farming-related products directly from Khamarika.
F11	Product and Seller Management	Allows third-party sellers to list and manage their products and enables administrators to monitor seller activities.
F12	Accounting and Financial Management	Allows farmers and livestock owners to record farming-related income, expenses, and other financial transactions.
F13	Reporting and Analytics	Generates reports and summaries to help users monitor farming activities and financial performance.
Supporting and Business Functions:
ID	Function	Description
F14	Premium Subscription Management	Allows users to subscribe to paid plans and access additional platform features and services.
F15	Advertisement Management	Allows administrators to manage advertisements and provides advertising opportunities to relevant businesses and product suppliers.
F16	Payment Management	Handles payments related to consultations, marketplace purchases, own-shop orders, and premium subscriptions.
F17	Notification Management	Sends notifications regarding appointments, orders, payments, account activities, and other important platform updates.
F18	Admin Dashboard and Platform Management	Provides administrators with centralized facilities to manage users, verify experts, monitor transactions, manage products, handle complaints, and oversee platform operations.


2.3 User Classes and Characteristics

| User Class | Description | Technical Skill Level | Frequency |
|---|---|---|---|
| Crop Owner / Farmer | Manages crops, cultivation activities, farm expenses, seeks agronomy advice, and may buy or sell products. | Low to Medium | Daily to weekly |
| Poultry Owner | Manages poultry farms/flocks, feed, production, mortality, vaccination, and health records; may consult veterinary doctors. | Low to Medium | Daily |
| Cow Owner | Manages cattle, feeding, milk production, breeding, vaccination, and health records; may consult veterinary doctors. | Low to Medium | Daily to weekly |
| Agronomist / Krishibid | Maintains professional profile and qualifications, and manages consultation requests, availability, and appointments. | Medium | Daily or several times per week |
| Veterinary Doctor | Maintains professional profile and qualifications, and manages consultation requests, availability, and appointments. | Medium | Daily or several times per week |
| Buyer/Seller | Browses and purchases products; eligible accounts may also create listings and manage sales/orders. | Low to Medium | Weekly to daily |
| Platform Admin | Manages users, expert verification, marketplace moderation, own shop, orders, payments, subscriptions, advertisements, complaints, and settings. | High | Daily |

The six classes above are the public signup choices. Admin is assigned by an authorized administrator. Buyer and seller actions are marketplace permissions rather than separate account identities. The detailed role-permission matrix shall be defined during system design.

2.4 Operating Environment

KHAMARIKA will consist of a responsive web application, Android and iOS applications, and a shared backend API.

| Layer | Proposed baseline |
|---|---|
| Web frontend | Next.js, React, TypeScript |
| Mobile applications | Flutter and Dart |
| Backend | NestJS and TypeScript, REST/JSON APIs |
| Database | PostgreSQL; PostGIS may support location-aware discovery |
| Cache / background jobs | Redis where required |
| Media storage | S3-compatible object storage or equivalent |
| API transport | HTTPS, REST, JSON, UTF-8 |
| Notifications | In-app initially; email, SMS, and push providers when selected |
| Development | Git/GitHub, automated tests, environment-based configuration, CI/CD as appropriate |
| Clients | Modern browsers on desktop/tablet/mobile; Android and iOS apps |

This is the proposed target technology baseline and must be confirmed by the project team and Course Teacher where required. Exact versions, hosting, payment, SMS, maps, and other provider choices shall be documented in the technical design.

2.5 Design and Implementation Constraints

- **Cross-platform:** The product vision includes responsive web plus Android and iOS applications sharing one backend API.
- **Proposed stack:** Next.js/React/TypeScript for web, Flutter/Dart for mobile, NestJS/TypeScript for backend, and PostgreSQL for persistence. Final selection requires team and, where applicable, Course Teacher approval.
- **Architecture:** Use a modular monolith initially; microservices are not required for the first release.
- **Language:** Bangla is the primary interface language. English may be added later; recognized scientific terms may remain in English.
- **Responsive design:** Web layouts shall support 360–1920 CSS pixel widths; mobile apps shall support common Android/iOS screen sizes.
- **Connectivity:** Online services require internet. Full offline operation is outside the initial release unless separately approved.
- **Security:** Personal, farm, animal-health, professional, financial, and transaction data require authentication, server-side authorization, secure transport, and validation.
- **Payments:** Use a selected provider's approved integration. Do not store payment PINs, card security codes, or one-time payment credentials.
- **Budget:** Prefer free/open-source development tools. Paid hosting and external services require budget review.
- **Academic delivery:** Scope and delivery dates remain subject to team capacity and Course Teacher requirements.

2.6 Assumptions and Dependencies
Assumptions:
A1 — Farmers, poultry owners, and cow owners will have access to a smartphone, tablet, or computer with a modern web browser to access the Khamarika platform.
A2 — All users will have access to an active internet connection while using the platform. Offline functionality is not included in the initial version.
A3 — Users will provide accurate personal, agricultural, and livestock-related information during registration and while using the platform.
A4 — Krishibid and Veterinary Doctors will provide valid professional information and relevant qualifications during registration. Manual verification by the Admin will be acceptable for the academic prototype; integration with external government verification APIs is not planned.
A5 — Users will have sufficient understanding of Bangla to interact with the platform, as Bangla will be the primary language of the system.
A6 — The project team will have access to the necessary development tools and resources, including the approved web, mobile, backend, database, and version-control tools throughout the development process.
A7 — Farmers, livestock owners, experts, buyers, and sellers will be willing to use the platform for agricultural activities, expert consultations, and buying and selling agricultural and livestock-related products.
Dependencies:
D1 — A hosting environment compatible with the approved backend and frontend deployment architecture must be available before online deployment.
D2 — A PostgreSQL (or formally approved alternative) database environment must be configured before implementing features that require persistent data storage.
D3 — Payment gateway sandbox credentials and integration documentation must be obtained and tested before implementing and testing online payment functionality. Live payment processing is not required for the initial academic prototype.
D4 — The Course Teacher's instructions, project evaluation criteria, and submission deadlines must be available to guide the development and delivery of the academic project.
D5 — If SMS-based OTP verification or notifications are implemented, an appropriate SMS gateway account and testing credentials must be available before integrating those services.
D6 — If browser or device push notifications are implemented, the required third-party notification service and configuration credentials must be available before integration.
Dependency Ownership:
Dependency	Responsible Owner
D1 — Web Hosting	Student 1
D2 — PostgreSQL Database	Student 2
D3 — Payment Gateway	Student 3
D4 — Academic Requirements	Project Team Leader
D5 — SMS Gateway	Student 4
D6 — Push Notifications	Student 1

3. External Interface Requirements
3.1 User Interfaces
Khamarika will provide a responsive web interface and Android/iOS applications for Crop Owners/Farmers, Poultry Owners, Cow Owners, Agronomists/Krishibid, Veterinary Doctors, Buyer/Seller users, and administrators. The user interface will be primarily designed in Bangla to ensure accessibility and ease of use for the target users in Bangladesh.
The following screens are planned for the Khamarika platform:
Screen	User(s)	Key Design Requirements
Splash / Welcome Page	All	Platform logo, welcome message, brief introduction, and navigation options for registration and login.
User Registration	All	Registration form containing name, mobile number, email (if applicable), password, and user role selection.
Login	All	Login form with required credentials and a link to the registration page.
User Profile	All	Display and update personal information, contact details, profile photo, and role-specific information.
Farmer Dashboard	Farmer	Overview of crop records, farming activities, recent transactions, expert consultations, and notifications.
Poultry Management	Poultry Owner	Add and manage poultry batches, bird information, production records, feeding information, and health records.
Cattle Management	Cow Owner	Add and manage cattle information, breed, age, health records, milk production, and related activities.
Crop Management	Farmer	Add and manage crop details, crop types, cultivation dates, land information, and farming progress.
Disease and Health Information	Farmer, Poultry Owner, Cow Owner	Browse agricultural and livestock-related disease information, symptoms, preventive measures, and relevant guidance.
Expert Search	Farmer, Poultry Owner, Cow Owner	Search and filter Krishibid and Veterinary Doctors based on expertise, location, availability, and consultation fees.
Expert Profile	All Relevant Users	Display expert profile, qualifications, experience, specialization, consultation fees, and availability.
Consultation Booking	Farmer, Poultry Owner, Cow Owner	Select an expert, choose an available appointment slot, provide consultation details, and submit a booking request.
My Appointments	Users, Krishibid, Veterinary Doctor	Display upcoming and previous appointments with relevant status indicators, including Pending, Confirmed, Completed, and Cancelled.
Marketplace	Buyer, Seller	Browse, search, and filter agricultural and livestock-related products, including seeds, fertilizers, medicines, eggs, milk, and vegetables.
Product Details	Buyer	Display product images, description, price, seller information, availability, and purchase options.
Shopping Cart and Checkout	Buyer	Review selected products, update quantities, view order summary, select payment method, and confirm orders.
Seller Dashboard	Seller	Manage product listings, prices, stock availability, incoming orders, and sales information.
Khamarika Own Shop	Buyer	Browse and purchase products directly offered by Khamarika, including agricultural supplies, fertilizers, and medicines.
Accounting Dashboard	Farmer, Poultry Owner, Cow Owner	Record and manage income, expenses, and other financial activities related to farming and livestock operations.
Reports and Analytics	Farmer, Poultry Owner, Cow Owner, Admin	Display relevant summaries, financial reports, production records, and platform activity statistics.
Premium Subscription	Eligible Users	Display available subscription plans, plan details, pricing, benefits, and subscription options.
Admin Dashboard	Admin	Display user statistics, user management, expert verification requests, marketplace monitoring, order management, payment summaries, and platform activities.
UI Standards Applying to All Screens:
The primary language of the user interface must be Bangla. Common technical terms and scientific names may be displayed in English where necessary.
All screens must follow a responsive design approach to support smartphones, tablets, laptops, and desktop computers.
Interactive elements should have sufficiently large touch targets, preferably at least 44 × 44 CSS pixels, to support mobile usability.
The primary Bangla font should be Noto Sans Bengali to ensure proper rendering of Bangla text.
Body text should maintain a readable font size, preferably 14px or larger.
Text and background colors must maintain sufficient contrast to support readability and accessibility.
Error messages must be displayed clearly near the relevant form fields, with appropriate visual indicators.
Form validation feedback should be provided during user interaction, preferably when a field loses focus and when the form is submitted.
Loading states must be indicated through a spinner, progress indicator, or skeleton screen rather than displaying a blank screen.
Confirmation messages must be displayed after important actions such as registration, product listing, appointment booking, and order placement.
Navigation elements and dashboard layouts must be consistent across the platform to provide a familiar user experience.
Figma Prototype:
https://www.figma.com/design/cIHjcC3HshpAPXDk0edxtZ/Untitled?node-id=0-1&p=f&t=ZOkpqjFO3WCxVnds-0
---

3.2 Hardware Interfaces
Khamarika will operate through users' existing devices and support selected hardware components to facilitate agricultural activities, livestock management, and document handling.
Smartphones, Tablets, Laptops, and Desktop Computers — Users will access the platform through modern web browsers. The system must support different screen sizes and input methods, including touchscreens, keyboards, and mouse devices.
Camera — The system will allow users to capture or upload photographs of crops, livestock, poultry, and other agricultural-related information. Camera access must be requested through the web browser, and the system must handle permission denial gracefully.
Microphone — The system may use the device microphone to capture voice input or voice notes where supported. Microphone access must require user permission and must not cause application errors if permission is denied.
Printer — Users may print invoices, financial reports, transaction summaries, and other relevant documents generated by the platform. Printing will be supported through the device's available printing functionality and browser print interface.

Device Storage — Users may upload relevant images and documents and download generated reports, invoices, and other files using their device storage
The system will support these hardware interfaces through standard browser capabilities and will not require specialized hardware installation.

---

3.3 Software Interfaces

| Component / Service | Proposed technology / protocol | Purpose |
|---|---|---|
| Web client | Next.js, React, TypeScript | Responsive browser experience |
| Mobile clients | Flutter, Dart | Android and iOS applications |
| Backend API | NestJS, TypeScript, REST/JSON over HTTPS | Business logic, authentication, authorization |
| Database | PostgreSQL; PostGIS if needed | Platform records and geospatial queries |
| Cache / job queue | Redis where needed | Caching and asynchronous tasks |
| Object storage | S3-compatible storage or equivalent | Profile, crop, animal, product images, and documents |
| Payment provider | Selected provider REST/HTTPS API | Consultation, marketplace, shop, subscription payments |
| SMS/email | Selected provider HTTPS API | OTP and transactional messages when enabled |
| Push notification | FCM or equivalent | Mobile push notifications |
| Maps/geocoding | Selected provider | Location selection and nearby expert search |
| Video/voice | Selected provider, if enabled | Remote consultation |

External services remain conditional until provider, API version, pricing, privacy terms, credentials, and sandbox access are confirmed.

### 3.4 Communication Interfaces

- Web and mobile clients shall communicate with versioned backend REST APIs using JSON encoded in UTF-8.
- Production client-server communication shall use HTTPS with TLS 1.2 or higher.
- Protected API requests shall use the selected secure session/token strategy; credentials shall not be exposed in URLs or client logs.
- Only the backend shall connect directly to PostgreSQL. Database credentials shall remain server-side.
- Uploaded files shall pass file type, size, ownership, and access validation.
- Payment initiation and verification shall use the selected provider's secure API. Server-side verification is mandatory before confirming payment.
- In-app notifications shall be supported. SMS, email, and push notifications shall use configured providers.
- Map and video/voice services shall use approved APIs and request user permission where required.
- Network and provider failures shall produce clear status messages. Retries must not create duplicate orders, payments, or bookings.

## 4. Functional Requirements

---

4. Functional Requirements
This section describes the functional requirements of the Khamarika platform. It specifies the features and operations that the system must provide to its users, including farmers, poultry owners, cow owners, agricultural experts (Krishibid), veterinary doctors, buyers, sellers, and platform administrators.
4.1 User Registration and Authentication (FR-AUTH) — Must
Description and priority: Every user must create an account and authenticate before accessing protected features of the Khamarika platform. Users must register by providing the required personal information and selecting an appropriate user role. Krishibid and Veterinary Doctors must undergo Admin verification before accessing expert-specific functionalities. This feature group is Must because authentication and user identification are essential for secure platform access.
Stimulus / response sequences: A new user opens the Khamarika website → selects the registration option → chooses a user role → completes the registration form → submits the information → the system validates the submitted data → creates the account → the user logs in using registered credentials → the system grants access according to the assigned role.
ID	Requirement	Priority	Source
FR-AUTH-01	The system shall allow new users to register by providing their full name, mobile number, email address (if applicable), password, and user role.	Must	Project scope
FR-AUTH-02	The system shall allow registration under six public roles: Crop Owner/Farmer, Poultry Owner, Cow Owner, Agronomist/Krishibid, Veterinary Doctor, or Buyer/Seller. Admin shall be assigned internally. Buyer and seller capabilities shall be marketplace permissions and shall not require duplicate accounts.	Must	Project scope
FR-AUTH-03	The system shall validate registration information and prevent account creation when mandatory fields are missing or invalid.	Must	System validation requirement
FR-AUTH-04	The system shall allow registered users to log in using their registered credentials.	Must	Project scope
FR-AUTH-05	The system shall validate user credentials before granting access to protected platform features.	Must	Security requirement
FR-AUTH-06	The system shall allow authenticated users to log out securely.	Must	Security requirement
FR-AUTH-07	The system shall provide a password recovery mechanism for users who forget their passwords.	Must	Security requirement
FR-AUTH-08	The system shall restrict access to platform features according to the user's assigned role and authentication status.	Must	Role-Based Access Control
FR-AUTH-09	The system shall allow newly registered Krishibid and Veterinary Doctor accounts to remain in a Pending state until Admin verification and approval.	Must	Project scope
4.2 User Profile Management (FR-PROFILE) — Must
Description and priority: This feature allows registered users to manage their personal and professional profile information. Different user roles will have relevant profile fields according to their activities. Krishibid and Veterinary Doctors will be able to provide their qualifications, experience, and professional information for Admin verification. This feature group is Must because user profiles are required for personalized platform services and expert discovery.
Stimulus / response sequences: A registered user opens the profile settings → selects the edit profile option → updates personal or professional information → submits the changes → the system validates the information → saves the updated profile → displays the updated information.
ID	Requirement	Priority	Source
FR-PROFILE-01	The system shall allow authenticated users to view their personal profile information.	Must	Project scope
FR-PROFILE-02	The system shall allow users to update their personal information, including name and contact details.	Must	Project scope
FR-PROFILE-03	The system shall allow users to upload or change their profile photographs.	Should	Project scope
FR-PROFILE-04	The system shall maintain role-appropriate profile information for Crop Owners/Farmers, Poultry Owners, Cow Owners, Agronomists/Krishibid, Veterinary Doctors, and Buyer/Seller accounts.	Must	Project scope
FR-PROFILE-05	The system shall allow Krishibid and Veterinary Doctors to provide their professional qualifications and relevant experience.	Must	Project scope
FR-PROFILE-06	The system shall allow administrators to review and verify professional information submitted by Krishibid and Veterinary Doctors.	Must	Admin management requirement
4.3 Crop Management (FR-CROP) — Must
Description and priority: This feature allows farmers to maintain and manage information about their crops and agricultural activities. Farmers will be able to record crop details, monitor growth stages, and maintain information about fertilizer application, irrigation, pesticide usage, and other farming activities. This feature group is Must because crop management is one of the primary services of Khamarika.
Stimulus / response sequences: A farmer logs in → opens the Crop Management section → selects Add Crop → enters crop information → saves the record → the system stores the information → the farmer can view, update, or delete the crop record and monitor its progress.
ID	Requirement	Priority	Source
FR-CROP-01	The system shall allow farmers to add, update, and delete crop records.	Must	Project scope
FR-CROP-02	The system shall allow farmers to record crop information, including crop name, variety, planting date, land area, and expected harvesting date.	Must	Project scope
FR-CROP-03	The system shall allow farmers to maintain records of fertilizer application, irrigation, pesticide usage, and other farming activities.	Must	Project scope
FR-CROP-04	The system shall allow farmers to monitor the growth stages and current status of their crops.	Should	Project scope
FR-CROP-05	The system shall allow farmers to view and maintain historical records of their agricultural activities.	Should	Project scope
4.4 Poultry Management (FR-POULTRY) — Must
Description and priority: This feature allows poultry owners to manage poultry farm information and maintain records of poultry-related activities. Users will be able to record bird details, feed consumption, egg production, mortality, vaccination, and health-related information. This feature group is Must because it supports the management needs of poultry owners.
Stimulus / response sequences: A poultry owner logs in → opens Poultry Management → adds a poultry farm or flock record → enters bird information → records feeding, production, or health activities → saves the information → the system stores and displays the updated poultry records.
ID	Requirement	Priority	Source
FR-POULTRY-01	The system shall allow poultry owners to add, update, and manage poultry farm information.	Must	Project scope
FR-POULTRY-02	The system shall allow poultry owners to record poultry details, including bird type, breed, quantity, and purchase date.	Must	Project scope
FR-POULTRY-03	The system shall allow poultry owners to maintain records of feed consumption, egg production, mortality, and other relevant activities.	Must	Project scope
FR-POULTRY-04	The system shall allow poultry owners to record poultry health conditions, vaccination information, and disease-related incidents.	Must	Project scope
FR-POULTRY-05	The system shall allow poultry owners to view their previous poultry management records.	Should	Project scope
4.5 Cattle Management (FR-CATTLE) — Must
Description and priority: This feature allows cow owners to maintain and manage cattle-related information. Users will be able to record cattle identification, breed, age, feeding, milk production, breeding, vaccination, and medical history. This feature group is Must because cattle management is an essential component of the Khamarika platform.
Stimulus / response sequences: A cow owner logs in → opens Cattle Management → selects Add Cattle → enters cattle information → saves the record → the system stores the information → the owner can update cattle details and maintain feeding, production, breeding, and health records.
ID	Requirement	Priority	Source
FR-CATTLE-01	The system shall allow cow owners to add, update, and manage cattle information.	Must	Project scope
FR-CATTLE-02	The system shall allow cow owners to record cattle details, including breed, age, gender, identification, and purchase information.	Must	Project scope
FR-CATTLE-03	The system shall allow cow owners to maintain milk production, feeding, breeding, and other relevant livestock records.	Must	Project scope
FR-CATTLE-04	The system shall allow cow owners to record vaccination schedules, medical history, and disease-related information.	Must	Project scope
FR-CATTLE-05	The system shall allow cow owners to view historical cattle management records.	Should	Project scope
4.6 Disease and Health Information Management (FR-DISEASE) — Must
Description and priority: This feature provides users with relevant agricultural and livestock-related disease information. Users will be able to browse and search disease information based on categories and view symptoms, prevention methods, and recommendations for professional consultation. Administrators will manage the published information. This feature group is Must because it supports agricultural and livestock health awareness.
Stimulus / response sequences: A user opens the Disease and Health Information section → selects a disease category or enters a search term → the system retrieves matching information → displays disease details, symptoms, and prevention methods → the user can explore related information or seek professional consultation.
ID	Requirement	Priority	Source
FR-DISEASE-01	The system shall provide agricultural and livestock-related disease information to users.	Must	Project scope
FR-DISEASE-02	The system shall allow users to browse disease information by category, including crop diseases, poultry diseases, and cattle diseases.	Must	Project scope
FR-DISEASE-03	The system shall display relevant information about disease symptoms, prevention methods, and recommended professional consultation.	Must	Project scope
FR-DISEASE-04	The system shall allow users to search for specific disease and health-related information.	Should	Project scope
FR-DISEASE-05	The system shall allow administrators to add, update, and manage disease-related information.	Must	Admin management requirement
4.7 Expert Discovery and Consultation (FR-EXPERT) — Must
Description and priority: This feature allows farmers, poultry owners, and cow owners to discover and connect with relevant agricultural experts and veterinary doctors. Users will be able to search for experts based on expertise, specialization, and location, view professional profiles, and submit consultation requests. This feature group is Must because expert support is a core service of Khamarika.
Stimulus / response sequences: A user logs in → opens the Expert Consultation section → selects Krishibid or Veterinary Doctor → searches or filters available experts → views an expert profile → selects an expert → submits a consultation request → the expert receives the request and can manage it.
ID	Requirement	Priority	Source
FR-EXPERT-01	The system shall allow farmers to search for and view available Krishibid profiles.	Must	Project scope
FR-EXPERT-02	The system shall allow poultry and cow owners to search for and view Veterinary Doctor profiles.	Must	Project scope
FR-EXPERT-03	The system shall allow users to search for experts based on expertise, specialization, and location.	Should	Project scope
FR-EXPERT-04	The system shall display expert profiles containing relevant professional information, qualifications, experience, and consultation fees where applicable.	Must	Project scope
FR-EXPERT-05	The system shall allow users to submit consultation requests to selected experts.	Must	Project scope
FR-EXPERT-06	The system shall allow experts to view and manage consultation requests received from users.	Must	Project scope
4.8 Appointment Management (FR-APPOINTMENT) — Must
Description and priority: This feature allows users to book and manage appointments with Krishibid and Veterinary Doctors. Experts will be able to manage their availability, accept or reject appointment requests, and maintain their schedules. Users will be able to view upcoming and previous appointments and cancel appointments according to platform rules. This feature group is Must because appointment booking is the primary mechanism for arranging professional consultations.
Stimulus / response sequences: A user searches for an expert → views the expert's available schedule → selects a suitable date and time → submits an appointment request → the expert receives the request → accepts or rejects it → the system updates the appointment status → the user receives a notification.
ID	Requirement	Priority	Source
FR-APPOINTMENT-01	The system shall allow users to book appointments with available Krishibid and Veterinary Doctors.	Must	Project scope
FR-APPOINTMENT-02	The system shall allow experts to manage their appointment availability and schedules.	Must	Project scope
FR-APPOINTMENT-03	The system shall allow experts to accept or reject appointment requests.	Must	Project scope
FR-APPOINTMENT-04	The system shall allow users to view their upcoming and previous appointments.	Must	Project scope
FR-APPOINTMENT-05	The system shall allow users to cancel appointments according to the platform's cancellation rules.	Should	Project scope
FR-APPOINTMENT-06	The system shall notify users and experts about appointment confirmations, cancellations, and schedule updates.	Must	Project scope
4.9 Agricultural Marketplace (FR-MARKETPLACE) — Must
Description and priority: This feature provides an online marketplace where registered buyers and sellers can interact and conduct agricultural and livestock-related product transactions. Sellers will be able to manage product listings, while buyers will be able to browse, search, filter, and place orders for available products. This feature group is Must because it supports the buying and selling activities of the platform.
Stimulus / response sequences: A buyer opens the Marketplace → browses or searches for a product → views product details → selects an available product → places an order → the system records the order → the buyer and seller can view the order information and status.
ID	Requirement	Priority	Source
FR-MARKETPLACE-01	The system shall provide a marketplace where registered users can browse agricultural and livestock-related products.	Must	Project scope
FR-MARKETPLACE-02	The system shall allow authorized sellers to add, update, and remove their product listings.	Must	Project scope
FR-MARKETPLACE-03	The system shall allow sellers to provide product information, including product name, category, description, price, quantity, and photographs.	Must	Project scope
FR-MARKETPLACE-04	The system shall allow buyers to search and filter products by name, category, and price.	Should	Project scope
FR-MARKETPLACE-05	The system shall allow buyers to view detailed product information before making a purchase.	Must	Project scope
FR-MARKETPLACE-06	The system shall allow buyers to place orders for available marketplace products.	Must	Project scope
FR-MARKETPLACE-07	The system shall allow buyers and sellers to view their respective order information and order status.	Must	Project scope
4.10 Khamarika Own Shop Management (FR-SHOP) — Must
Description and priority: This feature provides a dedicated online shop where Khamarika directly manages and sells agricultural supplies, medicines, fertilizers, and other relevant products. Administrators will manage product information, categories, pricing, and stock, while users will be able to browse and purchase available products. This feature group is Must because Khamarika's own shop is a separate business component of the platform.
Stimulus / response sequences: An administrator opens the Shop Management dashboard → adds or updates a product → provides product details and stock information → saves the changes → the product becomes available in the Khamarika shop → a user browses the shop → selects a product → places an order → the system records the order.
ID	Requirement	Priority	Source
FR-SHOP-01	The system shall provide a dedicated online shop for products managed and sold directly by Khamarika.	Must	Project scope
FR-SHOP-02	The system shall allow administrators to add, update, and remove products from the Khamarika shop.	Must	Project scope
FR-SHOP-03	The system shall allow administrators to manage product categories, prices, descriptions, and available stock.	Must	Project scope
FR-SHOP-04	The system shall allow users to browse and purchase products from the Khamarika shop.	Must	Project scope
FR-SHOP-05	The system shall maintain order records for products purchased from the Khamarika shop.	Must	Project scope
4.11 Accounting and Financial Management (FR-ACCOUNTING) — Must
Description and priority: This feature allows farmers, poultry owners, and cow owners to maintain financial records related to their agricultural and livestock activities. Users will be able to record income and expenses, categorize financial transactions, view transaction history, and calculate their financial performance. This feature group is Must because financial record management helps users monitor the economic performance of their farming activities.
Stimulus / response sequences: A user opens the Accounting section → selects Add Income or Add Expense → enters the amount, category, date, and relevant description → saves the transaction → the system stores the record and recalculates the financial summary → the user views the updated financial information.
ID	Requirement	Priority	Source
FR-ACCOUNTING-01	The system shall allow farmers, poultry owners, and cow owners to record their income and expenses.	Must	Project scope
FR-ACCOUNTING-02	The system shall allow users to categorize financial records, such as feed costs, fertilizer costs, medicine expenses, labor costs, and product sales.	Must	Project scope
FR-ACCOUNTING-03	The system shall allow users to view their financial transaction history.	Must	Project scope
FR-ACCOUNTING-04	The system shall calculate total income, total expenses, and net profit or loss based on recorded financial data.	Must	Project scope
FR-ACCOUNTING-05	The system shall allow users to filter financial records by date and category.	Should	Project scope
4.12 Reporting and Analytics (FR-REPORT) — Should
Description and priority: This feature allows users to generate reports and view summaries based on their agricultural, livestock, and financial records. The system will provide relevant visual representations through charts and graphs and allow users to select date ranges for generating reports. This feature group is Should because it provides additional analytical support for better farm and financial management.
Stimulus / response sequences: A user opens the Reports and Analytics section → selects a report category → chooses a date range → requests report generation → the system retrieves relevant records → generates the report and visual summaries → the user views, downloads, or prints the report.
ID	Requirement	Priority	Source
FR-REPORT-01	The system shall generate agricultural and livestock management reports based on user-recorded information.	Should	Project scope
FR-REPORT-02	The system shall generate financial summaries showing income, expenses, and profit or loss.	Must	Project scope
FR-REPORT-03	The system shall provide visual representations of relevant records and financial information through charts and graphs.	Should	Project scope
FR-REPORT-04	The system shall allow users to select a date range when generating reports.	Should	Project scope
FR-REPORT-05	The system shall allow users to download or print available reports.	Should	Project scope
4.13 Premium Subscription Management (FR-SUBSCRIPTION) — Should
Description and priority: This feature allows users to access additional platform services through paid subscription plans. Users will be able to view available plans, compare their benefits, purchase or renew subscriptions, and monitor subscription status. Administrators will manage subscription plans and associated features. This feature group is Should because premium subscriptions provide additional business and revenue opportunities for Khamarika.
Stimulus / response sequences: A user opens the Premium Subscription section → views available plans and benefits → selects a preferred plan → proceeds to payment → completes the payment process → the system verifies the transaction → activates the subscription → displays the subscription status and expiry date.
ID	Requirement	Priority	Source
FR-SUBSCRIPTION-01	The system shall provide premium subscription plans with defined features and pricing.	Should	Project scope
FR-SUBSCRIPTION-02	The system shall allow users to view available subscription plans and their associated benefits.	Should	Project scope
FR-SUBSCRIPTION-03	The system shall allow users to purchase or renew a premium subscription through the available payment system.	Should	Project scope
FR-SUBSCRIPTION-04	The system shall maintain users' subscription information, including subscription status, start date, and expiry date.	Should	Project scope
FR-SUBSCRIPTION-05	The system shall provide premium features according to the user's active subscription plan.	Should	Project scope
4.14 Advertisement Management (FR-ADVERTISEMENT) — Could
Description and priority: This feature allows platform administrators to manage advertisements displayed on Khamarika. Administrators will be able to create, update, remove, and control advertisements based on their content and display periods. Active advertisements will appear in designated areas of the platform. This feature group is Could because advertisement management is an additional platform revenue opportunity rather than a core agricultural management function.
Stimulus / response sequences: An administrator opens Advertisement Management → selects Add Advertisement → enters the advertisement title, description, image, and display period → saves the advertisement → the system stores the information → displays the advertisement during its active period.
ID	Requirement	Priority	Source
FR-ADVERTISEMENT-01	The system shall allow administrators to create, update, and remove advertisements displayed on the platform.	Could	Project scope
FR-ADVERTISEMENT-02	The system shall allow administrators to manage advertisement information, including title, image, description, and display period.	Could	Project scope
FR-ADVERTISEMENT-03	The system shall display active advertisements in designated areas of the platform.	Could	Project scope
FR-ADVERTISEMENT-04	The system shall allow administrators to manage advertisement status and visibility.	Could	Project scope
4.15 Payment Management (FR-PAYMENT) — Must
Description and priority: This feature manages online payment transactions for eligible services offered through Khamarika. Users will be able to make payments for expert consultations, marketplace purchases, Khamarika shop orders, and premium subscriptions through an integrated payment gateway. The system will record transaction details and update relevant service or order statuses based on payment confirmation. This feature group is Must because online payment is an important part of the platform's business model.
Stimulus / response sequences: A user selects a paid service or product → proceeds to checkout → selects an available payment method → the system initiates a payment request through the payment gateway → the user completes the payment → the gateway returns the transaction result → the system verifies the payment status → updates the relevant transaction, order, appointment, or subscription information → notifies the user.
ID	Requirement	Priority	Source
FR-PAYMENT-01	The system shall allow users to make online payments for eligible services, including expert consultations, marketplace purchases, Khamarika shop orders, and premium subscriptions.	Must	Project scope
FR-PAYMENT-02	The system shall communicate with the selected payment gateway to initiate and process payment transactions.	Must	Project scope
FR-PAYMENT-03	The system shall record transaction details, including transaction reference, payment amount, date, and payment status.	Must	Project scope
FR-PAYMENT-04	The system shall update the relevant order, appointment, or subscription status after successful payment confirmation.	Must	Payment processing requirement
FR-PAYMENT-05	The system shall notify users about successful, failed, or pending payment transactions.	Must	Project scope
4.16 Notification Management (FR-NOTIFICATION) — Should
Description and priority: This feature provides users with notifications about important activities and updates within the Khamarika platform. Notifications will cover appointment activities, order status changes, payments, subscriptions, and other relevant events. The platform will support in-app notifications and may integrate SMS or push notification services where available. This feature group is Should because it improves communication and user awareness.
Stimulus / response sequences: An important platform event occurs → the system identifies the relevant user → generates a notification → delivers the notification through the available notification channel → the user views the notification.
ID	Requirement	Priority	Source
FR-NOTIFICATION-01	The system shall provide notifications about important platform activities.	Should	Project scope
FR-NOTIFICATION-02	The system shall notify users about appointment confirmations, cancellations, and updates.	Must	Project scope
FR-NOTIFICATION-03	The system shall notify buyers and sellers about relevant order status changes.	Should	Project scope
FR-NOTIFICATION-04	The system shall provide relevant subscription and payment notifications.	Should	Project scope
FR-NOTIFICATION-05	The system shall support in-platform notifications and, where integrated, SMS or push notifications.	Should	Project scope
4.17 Admin Dashboard and Platform Management (FR-ADMIN) — Must
Description and priority: This feature provides administrators with centralized control over the Khamarika platform. Administrators will be able to manage user accounts, verify expert profiles, monitor marketplace activities, manage Khamarika shop products, control subscription plans and advertisements, and review platform-related records. This feature group is Must because administrative control is essential for maintaining platform operations and managing user activities.
Stimulus / response sequences: An administrator logs in → opens the Admin Dashboard → selects a management section → views relevant platform information → performs an administrative action, such as verifying an expert, managing a user account, or updating a product → the system validates the action → updates the relevant information → displays the result.
ID	Requirement	Priority	Source
FR-ADMIN-01	The system shall provide a dedicated dashboard for platform administrators.	Must	Project scope
FR-ADMIN-02	The system shall allow administrators to view and manage registered user accounts.	Must	Project scope
FR-ADMIN-03	The system shall allow administrators to activate, deactivate, or suspend user accounts when necessary.	Must	Admin management requirement
FR-ADMIN-04	The system shall allow administrators to review and verify Krishibid and Veterinary Doctor profiles.	Must	Project scope
FR-ADMIN-05	The system shall allow administrators to manage marketplace product listings and reported content.	Must	Project scope
FR-ADMIN-06	The system shall allow administrators to manage Khamarika shop products, orders, and stock information.	Must	Project scope
FR-ADMIN-07	The system shall allow administrators to manage subscription plans, advertisements, and platform-related settings.	Should	Project scope
FR-ADMIN-08	The system shall allow administrators to monitor platform activities, payment records, and relevant system reports.	Should	Project scope

5. Non-Functional Requirements
Guidance: Every Non-Functional Requirement (NFR) shall be measurable and verifiable through testing or inspection. Each requirement shall define a specific performance target, security condition, usability standard, or quality expectation.
The following categories are used: PERF (Performance), SEC (Security), USE (Usability), AVL (Availability), REL (Reliability), MNT (Maintainability), and SCL (Scalability).
ID	Category	Requirement
NFR-PERF-01	Performance	The main dashboard shall load within 3 seconds for 95% of requests under a simulated load of 50 concurrent users on a stable internet connection.
NFR-PERF-02	Performance	Search results for agricultural products, disease information, and expert profiles shall be returned within 3 seconds for 95% of requests under normal operating conditions.
NFR-PERF-03	Performance	Standard database operations, including creating crop records, updating poultry information, updating cattle records, and editing user profiles, shall complete within 2 seconds for 95% of requests, excluding file uploads.
NFR-PERF-04	Performance	The system shall display the first 20 records of agricultural activities, livestock records, products, and financial transactions within 2 seconds under normal operating conditions. Additional records shall be accessible through pagination without unnecessary full-page data retrieval.
NFR-PERF-05	Performance	The system shall complete the upload of an image file of up to 5 MB within 10 seconds under a stable internet connection with an upload speed of at least 5 Mbps.
NFR-SEC-01	Security	All user passwords shall be stored using a secure one-way password hashing algorithm, such as bcrypt or Argon2. Plaintext or reversibly encrypted passwords shall never be stored in the database.
NFR-SEC-02	Security	Every protected server-side operation shall verify the requesting user's authentication status and assigned role before allowing access to the requested functionality. Unauthorized requests shall be rejected and recorded where appropriate.
NFR-SEC-03	Security	All client-server communication in the production environment shall use HTTPS with TLS 1.2 or higher to protect user credentials, personal information, and financial data during transmission.
NFR-SEC-04	Security	All database queries involving user-supplied information shall use parameterized queries or prepared statements to prevent SQL injection attacks.
NFR-SEC-05	Security	The system shall implement appropriate protection against Cross-Site Scripting (XSS) and Cross-Site Request Forgery (CSRF) attacks for applicable user interactions.
NFR-SEC-06	Security	The system shall ensure that users can access or modify only their own agricultural, livestock, and financial records unless access has been explicitly authorized through an administrative role.
NFR-SEC-07	Security	The system shall validate uploaded files by checking their permitted file types and sizes. Image uploads shall not exceed 5 MB, and unsupported or potentially harmful files shall be rejected.
NFR-SEC-08	Security	The system shall automatically terminate authenticated sessions after 30 minutes of inactivity and require users to authenticate again before accessing protected features.
NFR-SEC-09	Security	The system shall verify payment gateway responses on the server side using the selected provider's documented verification mechanism before marking any transaction as successful. Client-submitted payment status shall not be treated as confirmation.
NFR-SEC-10	Security	The system shall limit repeated authentication attempts to a maximum of 5 consecutive failed login attempts within 15 minutes. Further attempts shall be temporarily restricted for at least 15 minutes.
NFR-USE-01	Usability	A first-time user shall be able to complete account registration and access their role-specific dashboard within 5 minutes without external assistance. At least 8 out of 10 participants in usability testing shall successfully complete the task.
NFR-USE-02	Usability	All primary navigation labels, form labels, instructions, and error messages shall be available in Bangla, which is the primary language of the platform.
NFR-USE-03	Usability	The user interface shall support responsive layouts for smartphones, tablets, laptops, and desktop computers with screen widths ranging from 360 CSS pixels to 1920 CSS pixels.
NFR-USE-04	Usability	All primary navigation controls and interactive elements shall be usable through both keyboard and touchscreen input methods.
NFR-USE-05	Usability	The system shall display a clear validation or error message within 2 seconds whenever a user submits incomplete or invalid form information.
NFR-USE-06	Usability	Normal body text shall maintain a minimum font size of 14 CSS pixels, and text and interface elements shall follow WCAG 2.1 Level AA contrast requirements where applicable.
NFR-AVL-01	Availability	The deployed production platform shall target at least 98% monthly availability, excluding scheduled maintenance periods announced at least 24 hours in advance.
NFR-AVL-02	Availability	If the application server or an integrated external service becomes unavailable, the system shall display an appropriate error message within 5 seconds of detecting the failure instead of displaying an unhandled application error.
NFR-REL-01	Reliability	The system shall preserve successfully submitted agricultural, livestock, user profile, and financial records after confirming that the corresponding database operation has completed successfully.
NFR-REL-02	Reliability	The system shall prevent duplicate order and payment records when a user accidentally submits the same transaction request more than once.
NFR-REL-03	Reliability	The appointment booking process shall prevent two users from receiving confirmed appointments for the same expert and time slot. Database transactions or equivalent consistency controls shall be used to maintain appointment integrity.
NFR-REL-04	Reliability	If a payment gateway request fails or times out, the system shall not mark the related order, appointment, or subscription as paid without successful payment confirmation. It shall display an appropriate error or pending status within 5 seconds of detecting the failure.
NFR-REL-05	Reliability	The system shall perform database backups at least once every 24 hours in the production environment and retain at least the latest 7 daily backup copies.
NFR-REL-06	Reliability	The system shall support restoration of the latest available database backup within 8 hours of a confirmed database failure under the documented backup and recovery procedure.
NFR-MNT-01	Maintainability	The application source code shall be organized into separate functional modules for authentication, user management, crop management, poultry management, cattle management, marketplace, payment, and administration.
NFR-MNT-02	Maintainability	The project shall maintain documented database schemas describing tables, fields, primary keys, foreign keys, and relationships.
NFR-MNT-03	Maintainability	At least 60% of the critical backend business logic shall be covered by automated tests, measured using a test coverage tool compatible with the selected backend language and framework.
NFR-MNT-04	Maintainability	The project shall maintain installation, configuration, database setup, and deployment documentation, updating the documentation whenever relevant configuration or deployment procedures change.
NFR-MNT-05	Maintainability	All major functional modules shall use meaningful names and consistent coding conventions to support future debugging and maintenance.
NFR-SCL-01	Scalability	The system shall support at least 100 registered users and 50 concurrent users during performance testing while meeting the specified performance requirements.
NFR-SCL-02	Scalability	The database structure shall support the addition of new users, agricultural records, livestock records, products, appointments, and transactions without requiring a complete redesign of the existing database schema.
NFR-SCL-03	Scalability	The system architecture shall allow additional functional modules and services to be introduced without requiring a complete redesign of the existing application.
NFR-SCL-04	Scalability	The database shall use appropriate indexes on frequently searched fields, including user identifiers, product categories, product names, appointment dates, and transaction references, where applicable.

5.1 Security and Privacy — STRIDE-lite Analysis
Guidance: STRIDE is a threat modelling framework used to identify potential security threats. It includes Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege. The following table identifies potential security threats associated with important Khamarika use cases and describes the corresponding mitigation strategies. Each mitigation is linked to relevant Functional Requirements (FR) or Non-Functional Requirements (NFR).
Use Case	Threat Type (STRIDE)	Threat Description	Mitigation	Requirement ID
User Login	Spoofing	An attacker attempts to access another user's account by guessing or using stolen login credentials.	Store passwords using secure password hashing, restrict repeated failed login attempts, use HTTPS, and validate user credentials before granting access.	FR-AUTH-04, FR-AUTH-05, NFR-SEC-01, NFR-SEC-03, NFR-SEC-10
Marketplace Product Purchase	Tampering	A malicious buyer modifies the product price or quantity in a client-side request to pay less than the actual product price.	Retrieve product prices and availability from the database and calculate the final order amount on the server side. Never trust price information submitted directly by the client.	FR-MARKETPLACE-03, FR-MARKETPLACE-06, FR-PAYMENT-01, NFR-SEC-02, NFR-SEC-09
Appointment Booking	Tampering	Two users attempt to book the same expert and time slot, resulting in conflicting confirmed appointments.	Validate expert availability on the server side and use database transactions or equivalent consistency controls to prevent duplicate confirmed bookings.	FR-APPOINTMENT-01, FR-APPOINTMENT-02, FR-APPOINTMENT-03, NFR-REL-03
Financial Record Management	Repudiation	A user denies having created or modified an income or expense record, causing disputes about financial information.	Maintain transaction timestamps and user identifiers for financial record creation and modification. Preserve relevant transaction history where required.	FR-ACCOUNTING-01, FR-ACCOUNTING-03, FR-ACCOUNTING-04, NFR-REL-01
Agricultural and Livestock Records	Information Disclosure	An authenticated user attempts to access another user's crop, poultry, cattle, or financial records by changing a record identifier in a request.	Verify record ownership on the server side before every protected read or modification operation. Reject unauthorized requests.	FR-CROP-01, FR-POULTRY-01, FR-CATTLE-01, FR-ACCOUNTING-01, NFR-SEC-02, NFR-SEC-06
File Upload	Tampering	An attacker uploads a malicious or unsupported file disguised as an agricultural image or profile photograph.	Validate file extensions, MIME types, and file sizes. Reject unsupported files and use secure file storage practices.	FR-PROFILE-03, FR-MARKETPLACE-03, NFR-SEC-07
Admin Dashboard	Elevation of Privilege	An ordinary user attempts to access administrator functions by directly requesting an Admin-only page or server-side operation.	Enforce server-side role-based access control for every administrative operation. Reject unauthorized requests even if the user directly accesses an Admin URL.	FR-ADMIN-01, FR-ADMIN-02, FR-ADMIN-04, NFR-SEC-02
Payment Processing	Spoofing / Tampering	An attacker sends a forged or modified payment confirmation request to mark an unpaid order, appointment, or subscription as successful.	Verify payment responses through the selected payment provider's documented server-side verification mechanism. Validate transaction references, payment amounts, and transaction status before updating records.	FR-PAYMENT-02, FR-PAYMENT-03, FR-PAYMENT-04, NFR-SEC-09, NFR-REL-04
Disease Information Management	Tampering	An unauthorized user attempts to modify or replace published agricultural and livestock disease information.	Restrict disease information creation and modification to authorized administrators. Validate all submitted information on the server side.	FR-DISEASE-05, FR-ADMIN-01, NFR-SEC-02
Login and Search Services	Denial of Service	An attacker repeatedly submits login or search requests, consuming server resources and preventing legitimate users from accessing the platform.	Apply request rate limits to authentication and other sensitive endpoints. Validate incoming requests and return appropriate responses when request limits are exceeded.	FR-AUTH-05, FR-EXPERT-03, FR-MARKETPLACE-04, NFR-SEC-10
Expert Verification	Elevation of Privilege	An unverified Krishibid or Veterinary Doctor attempts to access expert-specific features before receiving Admin approval.	Maintain a separate verification status for expert accounts and check the approval status on the server side before allowing access to expert-specific functionalities.	FR-AUTH-09, FR-PROFILE-06, FR-EXPERT-06, NFR-SEC-02

6. Other Requirements
6.1 Data Retention

User account information, including name, contact details, and profile information, shall be retained while the account remains active.
Agricultural records, including crop information, farming activities, and production records, shall be retained as long as the associated user account remains active.
Poultry and cattle management records, including feeding, production, vaccination, and health information, shall be retained while the associated account remains active.
Financial records, including income, expenses, orders, and payment transaction details, shall be retained according to applicable business, financial, and legal requirements.
Appointment records, consultation requests, and expert-related information shall be retained for operational and record-keeping purposes according to the platform's data retention policy.
Upon an approved account deletion request, the system shall delete or anonymize personal information according to applicable legal requirements and the platform's data retention policy.
Database backup copies shall follow the retention schedule defined in Section 6.2.
6.2 Backup and Recovery
Daily Database Backup: The production PostgreSQL database (or finally approved DBMS) shall be backed up at least once every 24 hours in the production environment.
Weekly Full Backup: A complete database backup shall be created at least once every 7 days.
Backup Retention: The system shall retain at least 7 daily backup copies and 4 weekly full backup copies.
Uploaded Files Backup: Important uploaded files, including crop photographs, livestock images, profile photographs, and relevant documents, shall be included in the backup strategy.
Backup Security: Backup files shall be protected against unauthorized access and stored separately from the primary production database.
Recovery Point Objective (RPO): The maximum acceptable data loss following a system failure shall be 24 hours.
Recovery Time Objective (RTO): The system shall target restoration of essential platform services within 8 hours following a confirmed major failure.
Recovery Testing: The backup restoration procedure shall be tested periodically to verify the integrity and usability of backup data.
For the academic prototype, database backups may be performed manually using backup tools compatible with the selected DBMS. Automated backup scheduling shall be implemented when the platform is deployed in a production environment.
6.3 Legal and Regulatory Compliance
The platform shall display its Privacy Policy and Terms of Service during user registration. Users shall be required to provide explicit acceptance before completing registration.
The platform shall collect and process users' personal, agricultural, livestock, and financial information only for legitimate platform-related purposes.
The platform shall restrict access to personal and professional information according to the user's assigned role and authorization level.
Krishibid and Veterinary Doctors shall provide relevant professional qualifications and supporting information for Admin verification before accessing expert-specific services.
Expert consultation services shall be provided by appropriately qualified professionals. The platform shall not represent itself as a replacement for professional agricultural advice, physical veterinary examinations, or other necessary professional services.
Online payment processing shall follow the applicable requirements of Bangladesh Bank and the selected payment service provider.
Marketplace and Khamarika shop operations shall follow applicable consumer protection, e-commerce, product information, and transaction-related requirements in Bangladesh.
The platform shall follow applicable Bangladesh laws and regulations concerning personal data protection, information security, electronic transactions, and financial record management.
The platform shall not store sensitive payment credentials, such as users' mobile financial service PINs or OTPs, directly in its database.
6.4 Data Migration
Data migration shall not be applicable to the initial version (v1.0) of Khamarika because the platform is being developed as a new independent system without an existing predecessor application.
No migration of historical user accounts, agricultural records, livestock information, marketplace listings, or financial records shall be required during the initial deployment.
If data migration becomes necessary in future versions, the system shall support transferring relevant records through a validated and documented migration process while maintaining data integrity.
6.5 Training Requirements
Farmer Onboarding: Farmers shall receive basic guidance on account registration, profile management, crop management, agricultural activity records, expert discovery, and financial record management.
Poultry Owner Onboarding: Poultry owners shall receive basic guidance on managing poultry farm information, recording feed consumption, monitoring egg production, and maintaining health and vaccination records.
Cow Owner Onboarding: Cow owners shall receive basic guidance on adding cattle information, maintaining feeding and milk production records, and managing vaccination and health information.
Expert Onboarding: Krishibid and Veterinary Doctors shall receive guidance on completing professional profiles, managing consultation requests, setting appointment availability, and handling appointment schedules.
Buyer and Seller Onboarding: Buyers shall receive guidance on browsing products, placing orders, and tracking purchases. Sellers shall receive guidance on creating product listings, managing product information, and monitoring orders.
Admin Onboarding: Platform administrators shall receive training on user account management, expert verification, marketplace moderation, shop management, payment monitoring, advertisement management, and platform administration.
Training Materials: The platform shall provide basic user guidance through help pages, instructions, or user documentation in Bangla. Additional training materials may be provided when required.
6.6 Language and Localization
Bangla shall be the primary language of the Khamarika platform.
All major user interface elements, including navigation menus, buttons, form labels, instructions, and error messages, shall be displayed in Bangla.
The system shall support Unicode encoding to ensure proper storage, processing, and display of Bangla text.
The system shall support Bangla input through standard Unicode-compatible keyboards and input methods.
Agricultural and livestock-related scientific terms, disease names, medicine names, and other technical terminology may retain their commonly recognized English names where appropriate.
Dates, numbers, and currency values shall be displayed in a consistent format suitable for users in Bangladesh.
All financial amounts shall be displayed in Bangladeshi Taka (BDT).
---


*Khamarika SRS v0.1 · UIU SAD Lab Project · Course Teacher: Rejwan Ahmed, CSE Department, UIU · Fall 2026*  
*All persons, organisations, and data in this document are fictional and created solely for teaching purposes.*


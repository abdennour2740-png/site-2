export type Language = "en" | "ar";

export const WHATSAPP_URL = "https://wa.me/213669713675";
export const EMAIL = "borderlessfounders@gmail.com";
export const FACEBOOK_URL = "https://web.facebook.com/profile.php?id=61591957733783";
export const INSTAGRAM_URL = "https://www.instagram.com/borderlessfoundersus/";

export interface PackageItem {
  name: string;
  price: string;
  priceNote: string;
  desc: string;
  features: string[];
  featured?: boolean;
}

export interface ServiceItem {
  icon: string;
  title: string;
  desc: string;
}

export interface ProcessItem {
  step: string;
  title: string;
  desc: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface TrustBadge {
  icon: string;
  label: string;
}

export const content = {
  en: {
    dir: "ltr" as const,
    locale: "en-US",
    brand: "BORDERLESS FOUNDERS",
    slogan: "Global Business. Limitless Opportunities.",
    nav: [
      ["Services", "#services"],
      ["Packages", "#packages"],
      ["How It Works", "#process"],
      ["FAQ", "#faq"],
      ["Contact", "#contact"],
    ] as [string, string][],
    cta: "Get Started",
    mobileMenu: "Menu",
    closeMenu: "Close",

    /* ═══════════════════════════════════════════
       HERO SECTION
    ═══════════════════════════════════════════ */
    heroKicker: "BUILD YOUR BUSINESS. GO GLOBAL.",
    heroHeadline: "Empowering GCC Entrepreneurs to Launch US LLCs & Scale Global Payments",
    heroSub: "Global Business. Limitless Opportunities.",
    heroDesc: "Borderless Founders is your dedicated formation partner — helping entrepreneurs across Saudi Arabia, the UAE, and the entire GCC region establish fully compliant US Limited Liability Companies (LLCs), obtain official Federal EIN numbers from the IRS, prepare for global payment processing, and build world-class digital presence — all managed remotely with dedicated one-on-one support.",
    heroPrimary: "View Packages",
    heroSecondary: "Chat on WhatsApp",

    trustBadges: [
      { icon: "remote", label: "100% Remote Process" },
      { icon: "fast", label: "Fast State Filing" },
      { icon: "official", label: "Official IRS & State Filings" },
      { icon: "support", label: "Ongoing Dedicated Support" },
    ] as TrustBadge[],

    /* ═══════════════════════════════════════════
       WHY CHOOSE US
    ═══════════════════════════════════════════ */
    whyKicker: "Why Borderless Founders",
    whyTitle: "Built for International Founders. Perfected for the GCC Market.",
    whyDesc: "We understand the specific challenges that Saudi, Emirati, Kuwaiti, Qatari, Bahraini, Omani, and Algerian entrepreneurs face when entering the US market. Our services are designed to eliminate complexity and provide clarity at every step.",
    whyPoints: [
      "Specialized in serving founders from Saudi Arabia and all GCC countries",
      "Deep understanding of cross-border formation requirements for non-US residents",
      "Complete preparation and readiness guidance for global payment processors",
      "Dedicated bilingual support in Arabic and English via WhatsApp",
      "Transparent fixed pricing — no hidden fees, no surprise charges",
      "End-to-end coordination from formation through operational readiness",
    ],

    /* ═══════════════════════════════════════════
       WHY US LLC — EDUCATIONAL AUTHORITY CARDS
    ═══════════════════════════════════════════ */
    eduKicker: "Why a US LLC?",
    eduTitle: "Why a US LLC for Global & GCC Founders?",
    eduDesc: "A US Limited Liability Company (LLC) is the most powerful structure for international entrepreneurs. Here's why thousands of GCC founders choose this path.",
    eduCards: [
      {
        icon: "payment",
        title: "Global Payment Access",
        desc: "A US LLC enables you to onboard with world-class payment gateways and merchant processors, facilitating cross-border customer payments in 135+ currencies. Accept credit cards, bank transfers, and digital payments from anywhere in the world.",
      },
      {
        icon: "shield",
        title: "Asset Protection & Legal Structure",
        desc: "Operate under established US corporate legal frameworks. Wyoming and Delaware LLCs offer strong personal asset protection, minimal disclosure requirements, and internationally recognized legal standing for contracts and partnerships.",
      },
      {
        icon: "tax",
        title: "Direct IRS EIN Compliance",
        desc: "Your official Federal Tax ID (EIN) from the IRS establishes corporate legitimacy for invoicing, tax filing, banking, and payment processing. It's the foundation of your US business identity — recognized worldwide by banks and partners.",
      },
      {
        icon: "globe",
        title: "Borderless Digital Commerce",
        desc: "Run global B2B, SaaS, e-commerce, or consulting ventures remotely from Saudi Arabia and the GCC. A US LLC gives you the legal infrastructure to sell, invoice, and receive payments internationally without geographic limitations.",
      },
    ],

    /* ═══════════════════════════════════════════
       INTAKE FORM SECTION
    ═══════════════════════════════════════════ */
    formKicker: "Get Started",
    formTitle: "Start Your US Business Setup",
    formDesc: "Fill out the form below and our team will reach out within 24 hours to guide you through the entire formation process.",

    /* ═══════════════════════════════════════════
       SERVICES / FEATURES
    ═══════════════════════════════════════════ */
    servicesKicker: "Our Services",
    servicesTitle: "Comprehensive Business Formation & Digital Solutions",
    servicesDesc: "From entity registration to payment readiness to professional web presence — we deliver a full-spectrum suite of services tailored for international entrepreneurs who need compliant US business operations without the complexity.",
    services: [
      {
        icon: "building",
        title: "US LLC Formation (Wyoming / Delaware / New Mexico)",
        desc: "We coordinate the full formation of your US Limited Liability Company in business-friendly states — including Wyoming, Delaware, and New Mexico. Each state is selected based on your specific business needs, tax structure, and privacy requirements. You receive Articles of Organization, a customized Operating Agreement, and complete state registration documentation.",
      },
      {
        icon: "tax",
        title: "Federal EIN Registration (IRS)",
        desc: "We prepare and submit your application for an Employer Identification Number (EIN) directly through the Internal Revenue Service (IRS). Your EIN is the federal tax identification number required to open US business bank accounts, file tax returns, hire contractors, and operate your business in compliance with US federal regulations.",
      },
      {
        icon: "globe",
        title: "US Business Address & Registered Agent Service",
        desc: "Every US LLC requires a registered agent with a physical address in the state of formation. We provide a professional registered agent service for your first year, ensuring you receive all legal correspondence, state notices, and compliance documents on time. Your registered agent address serves as your official business address for state filings.",
      },
      {
        icon: "payment",
        title: "Payment Gateway Readiness & Preparation",
        desc: "We prepare your business documentation, company structure, and compliance profile to meet the onboarding requirements of leading global payment processors. This includes organizing your EIN confirmation, formation documents, business description, website presence, and operational policies — giving your application the strongest foundation for review by payment platforms.",
      },
      {
        icon: "web",
        title: "Premium Custom Business Websites",
        desc: "We design and develop high-end, conversion-optimized business websites tailored specifically for GCC founders entering the US and global markets. Every website includes responsive design for all devices, integrated legal pages (Terms of Service, Privacy Policy, Refund Policy), contact forms, payment link integration capabilities, and fast global hosting with Cloudflare CDN.",
      },
      {
        icon: "shield",
        title: "Legal Document Suite & Compliance Support",
        desc: "We prepare a comprehensive legal document package for your business — including your Operating Agreement, Terms of Service, Privacy Policy, Refund & Cancellation Policy, and service delivery disclosures. These documents are crafted to meet the compliance standards expected by US banking partners, payment processors, and regulatory platforms.",
      },
    ] as ServiceItem[],

    /* ═══════════════════════════════════════════
       PACKAGES
    ═══════════════════════════════════════════ */
    packagesKicker: "Transparent Pricing",
    packagesTitle: "Choose the Package That Matches Your Ambition",
    packagesDesc: "Every package includes dedicated one-on-one support, transparent deliverables, and no hidden fees. We work with you until every service is fully delivered and your business is operational.",
    packages: [
      {
        name: "Launch",
        price: "$399",
        priceNote: "One-time formation fee",
        desc: "Everything you need to legally establish your US LLC entity, obtain your federal EIN, and prepare your business for global operations — fully guided from start to finish.",
        features: [
          "US LLC Registration (Wyoming, Delaware, or New Mexico)",
          "State Filing Fees Guidance & Coordination",
          "Official IRS Federal EIN (Tax ID) Registration",
          "Registered Agent Service — Full First Year Included",
          "Customized Operating Agreement for Your LLC",
          "Readiness preparation for global payment processing setup",
          "Complete dedicated support until successful fulfillment",
        ],
      },
      {
        name: "Complete Pro",
        price: "$699",
        priceNote: "Best Value — All-in-One Solution",
        desc: "The ultimate package for serious founders. Full US LLC formation plus a premium custom business website — designed to meet the verification requirements of payment processors and establish your brand's global digital authority.",
        features: [
          "All features from the Launch Package ($399 value)",
          "Custom Professional Business Website tailored for your brand",
          "Designed to meet payment processor verification standards",
          "100% fully responsive design across all devices (mobile, tablet, desktop)",
          "Full Legal Pages suite: Terms, Privacy, Refund & Delivery Policies",
          "Domain configuration, SSL certificate & global Cloudflare hosting",
          "Priority 1-on-1 VIP Support with fast-track processing",
        ],
        featured: true,
      },
      {
        name: "Digital Presence",
        price: "$499",
        priceNote: "Professional website & branding",
        desc: "A world-class custom business website built to establish your brand's digital authority, integrate payment links and invoicing, and impress every client, partner, and payment platform that reviews your business.",
        features: [
          "Custom high-converting professional business website",
          "Fully responsive UI/UX with modern design & animations",
          "Payment links & invoicing page setup integration",
          "Domain configuration with SSL & fast Cloudflare CDN hosting",
          "SEO foundation, analytics tracking & performance optimization",
          "Full technical support & 30-day post-launch maintenance",
        ],
      },
    ] as PackageItem[],
    packageCta: "Get Started Now",
    popular: "Most Popular",
    installmentNote: "Flexible Installments Available: Pay in 2 or 3 milestone payments (100% completed upon final service delivery).",

    /* ═══════════════════════════════════════════
       HOW IT WORKS
    ═══════════════════════════════════════════ */
    processKicker: "How It Works",
    processTitle: "Three Simple Steps to Your Global Business",
    processDesc: "Our streamlined process takes the complexity out of US business formation. From your first message to your fully operational company — we handle every detail.",
    process: [
      {
        step: "01",
        title: "Choose Your Package & Submit Details",
        desc: "Select the package that fits your goals and provide your basic company information — preferred business name, state of formation, business activity description, and member details. We guide you through every field to ensure accuracy and completeness.",
      },
      {
        step: "02",
        title: "Legal Formation & IRS EIN Assignment",
        desc: "We coordinate your LLC formation with the state, prepare your Operating Agreement, and file your EIN application with the IRS. Throughout the process, you receive real-time updates via WhatsApp so you always know exactly where things stand.",
      },
      {
        step: "03",
        title: "Receive Documents & Launch Global Payments",
        desc: "You receive your official Articles of Organization, EIN Confirmation Letter (CP 575), Operating Agreement, and complete compliance documentation. Your business is now ready to open US bank accounts, apply for payment processing, and operate globally.",
      },
    ] as ProcessItem[],

    /* ═══════════════════════════════════════════
       FAQ
    ═══════════════════════════════════════════ */
    faqKicker: "Frequently Asked Questions",
    faqTitle: "Everything You Need to Know Before Getting Started",
    faqs: [
      {
        q: "Can I form a US LLC as a non-US resident living in Saudi Arabia or the GCC?",
        a: "Yes. US law allows non-US residents to legally form and fully own a US Limited Liability Company (LLC). There is no requirement for US citizenship, a US visa, or physical presence in the United States. Borderless Founders specializes exclusively in helping international founders — particularly from Saudi Arabia, the UAE, Kuwait, Qatar, Bahrain, Oman, and Algeria — establish compliant US entities remotely.",
      },
      {
        q: "How long does the complete LLC formation and EIN process take?",
        a: "LLC formation typically takes 5–15 business days depending on the state selected (Wyoming, Delaware, or New Mexico) and current government processing volumes. EIN assignment by the IRS is coordinated after your LLC is officially registered. We provide real-time status updates via WhatsApp throughout the entire process. Expedited state processing is available for select states at additional cost.",
      },
      {
        q: "What exactly is an EIN and why is it essential for my business?",
        a: "An EIN (Employer Identification Number) is your company's federal tax identification number, issued by the Internal Revenue Service (IRS). It is required to open a US business bank account, file federal and state tax returns, apply for payment processing platforms, hire employees or contractors, and establish credit for your business. Think of it as your company's Social Security number — it's the foundation of your US business identity.",
      },
      {
        q: "Will Borderless Founders help me prepare for payment processing platforms like Stripe?",
        a: "We prepare your complete business documentation and compliance profile to meet the onboarding requirements of major payment processors. This includes your formation documents, EIN confirmation, a professional business website with required legal pages, a clear business description, and an operational policies framework. While approval decisions are made solely by each payment platform based on their own review criteria, our preparation gives your application the strongest possible foundation.",
      },
      {
        q: "Which US state should I choose for my LLC — Wyoming, Delaware, or New Mexico?",
        a: "Each state offers distinct advantages. Wyoming is popular for its zero state income tax, strong privacy protections, and low annual fees. Delaware is preferred by businesses planning to raise investment due to its well-established corporate court system. New Mexico offers the lowest formation costs and no annual reporting requirements. During your consultation, we analyze your specific business activity, target market, and long-term goals to recommend the optimal state for your situation.",
      },
      {
        q: "What documents will I receive upon completion?",
        a: "You will receive: (1) Articles of Organization — your official state registration certificate, (2) EIN Confirmation Letter (IRS Form CP 575) — your federal tax ID document, (3) a customized Operating Agreement — your LLC's internal governance document, (4) Registered Agent confirmation for your first year, and (5) a complete compliance guide covering annual requirements, renewal dates, and best practices for maintaining your entity in good standing.",
      },
      {
        q: "Do you provide ongoing support after my company is formed?",
        a: "Absolutely. All packages include dedicated support through the complete fulfillment process. The Complete Pro package includes priority VIP support with faster response times. After formation, we remain available for questions about annual compliance, registered agent renewals, payment processing guidance, and any operational needs. We are committed to your long-term success, not just initial formation.",
      },
      {
        q: "Can I upgrade my package or add services later?",
        a: "Yes. You can start with the Launch package and add a professional website or additional services at any time. We apply fair credit toward upgrades. Many founders begin with formation and then add their website once their LLC and EIN are secured, ensuring their web presence reflects their official registered business information.",
      },
    ] as FaqItem[],

    /* ═══════════════════════════════════════════
       CONTACT
    ═══════════════════════════════════════════ */
    contactKicker: "Get In Touch",
    contactTitle: "Ready to Launch Your Global Business?",
    contactDesc: "Our team is available to answer your questions, help you select the right package, and guide you through the entire process. We typically respond within a few hours during business days.",
    contactWhatsApp: "Message on WhatsApp",
    contactEmail: "Send an Email",
    followUs: "Follow Us",

    /* ═══════════════════════════════════════════
       FOOTER
    ═══════════════════════════════════════════ */
    footerTagline: "Borderless Founders is a B2B business formation consultancy and digital services provider. We help international entrepreneurs establish US business entities, obtain federal tax identification, and build professional digital infrastructure for global operations.",
    footerQuickLinks: "Quick Links",
    footerLegal: "Legal & Compliance",
    terms: "Terms of Service",
    privacy: "Privacy Policy",
    refund: "Refund & Cancellation Policy",
    delivery: "Delivery & Fulfillment Policy",
    legalContact: "Contact & Legal Notice",
    rights: "All rights reserved.",
    footerDisclaimer: "Borderless Founders is not a law firm, accounting firm, or licensed financial advisor. We provide business formation coordination, digital development services, and operational readiness consulting. All government filings are submitted to official state and federal agencies. Processing timelines depend on government agency workloads. For legal, tax, or financial advice, please consult a qualified licensed professional in your jurisdiction.",

    /* ═══════════════════════════════════════════
       LEGAL MODALS — STRIPE & BANKING COMPLIANT
    ═══════════════════════════════════════════ */

    termsTitle: "Terms of Service",
    termsContent: `Effective Date: January 1, 2025
Last Updated: January 15, 2025

Welcome to Borderless Founders. These Terms of Service ("Terms") govern your access to and use of the services provided by Borderless Founders ("Company," "we," "us," or "our"). By purchasing or using any of our services, you ("Client," "you," or "your") agree to be bound by these Terms in full.

1. BUSINESS OVERVIEW & NATURE OF SERVICES

Borderless Founders is a B2B business formation consultancy and digital services provider. We offer the following services to international entrepreneurs and business owners:

• US Limited Liability Company (LLC) formation coordination in Wyoming, Delaware, and New Mexico
• Employer Identification Number (EIN) application preparation and filing through the Internal Revenue Service (IRS)
• Registered Agent services for the first year of business operation
• Operating Agreement preparation and customization
• Custom professional business website design and development
• Legal page preparation (Terms of Service, Privacy Policy, Refund Policy, Delivery Policy)
• Business readiness consulting for payment gateway onboarding
• Domain configuration, hosting setup, and technical infrastructure

We act as coordinators and facilitators of these services. We are not a law firm, certified public accounting firm, or licensed financial institution. We do not provide legal advice, tax advice, or financial advisory services.

2. SERVICE DELIVERY & TIMELINES

• LLC Formation: Processing times vary by state and are subject to government agency workloads. Typical timelines range from 5 to 15 business days after submission. Expedited processing may be available at additional cost.
• EIN Registration: EIN applications are filed with the IRS after successful LLC formation. IRS processing times may vary.
• Website Development: Custom websites are typically delivered within 7 to 14 business days after receiving all required content and brand assets from the client.
• Registered Agent: Service activates upon successful LLC formation and continues for one full year from the date of activation.

All stated timelines are estimates. Actual processing depends on government agencies, third-party providers, and client responsiveness in providing required information.

3. CLIENT RESPONSIBILITIES

You agree to:
• Provide accurate, complete, and truthful information for all business filings and registrations
• Respond to information requests within a reasonable timeframe to avoid processing delays
• Review and approve all documents before final submission
• Comply with all applicable laws and regulations in your jurisdiction
• Use our services solely for lawful business purposes

Any delays, errors, or rejections caused by inaccurate, incomplete, or misleading information provided by the client are the client's sole responsibility.

4. PAYMENT TERMS

• All prices are listed in US Dollars (USD) and are inclusive of our service fees
• Payment is due in full at the time of order placement
• Government filing fees, state fees, and third-party costs (if any) will be clearly disclosed before purchase
• We accept payments through our designated payment channels
• All transactions are processed in USD

5. INTELLECTUAL PROPERTY

• All website designs, source code, graphics, and digital assets created for clients become the client's property upon full and final payment
• Borderless Founders retains the right to display completed work in our portfolio unless the client requests otherwise in writing
• Templates, frameworks, and internal tools used in development remain the property of Borderless Founders

6. CONFIDENTIALITY

We treat all client information, business details, and personal data with strict confidentiality. We do not sell, lease, or share client information with third parties except:
• Government agencies as required for filings (IRS, state agencies)
• Service providers directly involved in delivering our services (registered agent providers, hosting companies)
• When required by law or legal process

7. LIMITATION OF LIABILITY

• Borderless Founders is not responsible for government processing delays, rejections, or changes in filing requirements
• We do not guarantee approval by any third-party platform, bank, or payment processor — as these decisions are made solely by those entities based on their own criteria
• Our total liability for any claim arising from our services shall not exceed the amount paid by the client for the specific service in question
• We are not liable for indirect, incidental, consequential, or punitive damages

8. DISPUTE RESOLUTION

Any disputes arising from these Terms or our services will be resolved through:
1. Good-faith direct negotiation between the parties (required first step)
2. If negotiation fails, mediation through a mutually agreed-upon mediator
3. If mediation fails, binding arbitration under applicable rules

9. AMENDMENTS

We reserve the right to update these Terms at any time. Changes become effective upon posting. Continued use of our services constitutes acceptance of updated Terms.

10. CONTACT INFORMATION

Borderless Founders
Email: borderlessfounders@gmail.com
WhatsApp: +213 669 713 675
Facebook: facebook.com/borderlessfounders
Instagram: @borderlessfoundersus`,

    privacyTitle: "Privacy Policy",
    privacyContent: `Effective Date: January 1, 2025
Last Updated: January 15, 2025

Borderless Founders ("Company," "we," "us," or "our") is committed to protecting the privacy and security of your personal information. This Privacy Policy explains how we collect, use, store, disclose, and protect your data when you use our services or interact with our website.

This policy is designed to comply with applicable international privacy standards, including principles from the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA).

1. INFORMATION WE COLLECT

We collect information that you voluntarily provide to us in connection with our services:

Personal Identification Information:
• Full legal name
• Email address
• Phone number (including WhatsApp contact)
• Country of residence
• National identification information (as required for government filings)

Business Information:
• Desired business name(s)
• Business activity description
• State of formation preference
• Member/owner details for LLC formation
• Business address information

Payment Information:
• Payment method details (processed through our secure payment provider)
• Transaction records and receipts

Technical Information (Collected Automatically):
• IP address and browser type when visiting our website
• Device information and operating system
• Website usage analytics (pages visited, time on site)
• Cookies and similar tracking technologies

2. HOW WE USE YOUR INFORMATION

We use your information exclusively for the following purposes:
• To provide and deliver our services (LLC formation, EIN filing, website development)
• To communicate with you about your projects, orders, and service delivery
• To prepare and submit government filings on your behalf (IRS, state agencies)
• To send important updates about your business filings and compliance deadlines
• To process payments and maintain transaction records
• To improve our services and user experience
• To comply with legal obligations and respond to lawful requests

3. LEGAL BASES FOR PROCESSING (GDPR COMPLIANCE)

We process your personal data based on:
• Contractual Necessity — processing required to fulfill our service agreement with you
• Legitimate Interests — processing necessary for our business operations and service improvement
• Legal Obligation — processing required to comply with applicable laws
• Consent — where specifically requested, such as for marketing communications

4. DATA SHARING & THIRD-PARTY DISCLOSURE

We share your personal information only with:
• Government Agencies: IRS, state filing offices, and regulatory bodies — as required to complete your business formation and EIN registration
• Registered Agent Providers: to establish and maintain your registered agent service
• Hosting & Technical Providers: for website hosting, domain registration, and email services
• Payment Processors: to securely process your transactions

We NEVER sell, rent, lease, or trade your personal information to third parties for marketing or any other purpose.

5. DATA SECURITY

We implement appropriate technical and organizational measures to protect your data:
• Encrypted communications for all sensitive data transfers
• Secure document storage with access controls
• Regular security reviews and updates
• Staff confidentiality obligations

6. DATA RETENTION

We retain your personal data for as long as necessary to:
• Provide our services and fulfill our contractual obligations
• Comply with legal, accounting, and reporting requirements
• Resolve disputes and enforce our agreements
• Maintain business records as required by applicable law

When data is no longer needed, it is securely deleted or anonymized.

7. YOUR RIGHTS

Under applicable privacy laws, you have the right to:
• Access — request a copy of the personal data we hold about you
• Correction — request correction of inaccurate or incomplete data
• Deletion — request deletion of your personal data (subject to legal retention requirements)
• Portability — request your data in a structured, machine-readable format
• Objection — object to certain processing of your data
• Withdraw Consent — withdraw consent for processing based on consent

To exercise any of these rights, contact us at: borderlessfounders@gmail.com

8. COOKIES & TRACKING

Our website may use cookies and similar technologies to:
• Ensure website functionality
• Analyze website traffic and usage patterns
• Improve user experience

You can control cookie settings through your browser preferences.

9. INTERNATIONAL DATA TRANSFERS

As an international service provider, your data may be processed in jurisdictions outside your country of residence. We ensure appropriate safeguards are in place for any cross-border data transfers.

10. CHILDREN'S PRIVACY

Our services are designed for business professionals and entrepreneurs. We do not knowingly collect personal data from individuals under 18 years of age.

11. CHANGES TO THIS POLICY

We may update this Privacy Policy periodically. Changes are effective upon posting on our website. We will notify clients of material changes via email or WhatsApp.

12. CONTACT FOR PRIVACY INQUIRIES

Borderless Founders — Data Protection
Email: borderlessfounders@gmail.com
WhatsApp: +213 669 713 675`,

    refundTitle: "Refund & Cancellation Policy",
    refundContent: `Effective Date: January 1, 2025
Last Updated: January 15, 2025

Borderless Founders ("Company," "we," "us," or "our") is committed to transparency and client satisfaction. This Refund & Cancellation Policy explains the terms under which refunds may be requested, processed, or declined.

1. GENERAL POLICY

We stand behind the quality of our services. If you are not satisfied, we encourage you to contact us first so we can resolve any issues. Refund eligibility depends on the type of service and the stage of fulfillment at the time of the request.

2. REFUND ELIGIBILITY WINDOW

• Refund requests must be submitted within seven (7) calendar days of payment
• Requests submitted after 7 days will be reviewed on a case-by-case basis but are not guaranteed
• All refund requests must be submitted in writing to: borderlessfounders@gmail.com

3. REFUNDABLE SERVICES

The following may be eligible for a full or partial refund, provided that service delivery has NOT yet begun:
• Service consulting fees where no work has been initiated
• Website development projects where design work has not commenced
• Package fees where no government filings have been submitted

4. NON-REFUNDABLE ITEMS

The following are non-refundable once processing or delivery has begun:
• Government filing fees paid to state agencies on your behalf
• IRS EIN application processing fees
• Registered agent service fees (once activated)
• Domain registration and hosting fees (once purchased)
• Third-party service fees incurred on your behalf
• Website development work after design approval has been provided by the client
• Services that have been fully delivered and completed

5. PARTIAL REFUNDS

If a service has been partially delivered, we may issue a partial refund based on:
• The percentage of work completed at the time of cancellation
• Government and third-party fees already incurred
• Time and resources already invested in the project

6. CANCELLATION PROCESS

To cancel a service or request a refund:
1. Contact us at borderlessfounders@gmail.com with your full name, order details, and reason for cancellation
2. Our team will review your request and respond within 48 business hours
3. If approved, we will confirm the refund amount and processing timeline

7. REFUND PROCESSING

• Approved refunds are processed within 5–10 business days
• Refunds are issued to the original payment method used at purchase
• Processing times may vary depending on your bank or payment provider
• You will receive email confirmation once the refund has been initiated

8. CHARGEBACKS & DISPUTES

We strongly encourage clients to contact us directly before initiating any payment dispute or chargeback. We are committed to resolving all concerns through direct communication. Initiating a chargeback without first contacting us may result in suspension of services and will be contested with supporting documentation.

9. SERVICE MODIFICATIONS

• You may request modifications to your service scope (e.g., upgrading from Launch to Complete Pro) at any time before service completion
• Fair credit from your original purchase will be applied toward the upgrade
• Price adjustments are calculated based on the current published pricing

10. CONTACT FOR REFUND REQUESTS

Borderless Founders
Email: borderlessfounders@gmail.com
WhatsApp: +213 669 713 675
Response Time: Within 48 business hours`,

    deliveryTitle: "Delivery & Fulfillment Policy",
    deliveryContent: `Effective Date: January 1, 2025
Last Updated: January 15, 2025

Borderless Founders ("Company," "we," "us," or "our") provides digital business formation consulting services and website development services. As all our services are delivered digitally and remotely, this Delivery & Fulfillment Policy outlines what you can expect regarding service timelines, delivery methods, and fulfillment standards.

1. NATURE OF SERVICES

All services provided by Borderless Founders are digital and professional in nature. No physical products are shipped. Our services include:
• US LLC Formation Coordination
• IRS EIN (Employer Identification Number) Registration
• Registered Agent Service Activation
• Operating Agreement Preparation
• Custom Website Design & Development
• Legal Document Preparation
• Business Readiness Consulting

2. SERVICE DELIVERY TIMELINES

Launch Package (US LLC + EIN):
• LLC Formation: 5–15 business days from submission of complete client information, depending on the state selected and current government processing volumes
• EIN Registration: Processed after LLC formation is complete. IRS processing times may vary from 1–8 weeks for international applicants
• Operating Agreement: Delivered within 2–3 business days of LLC approval
• Registered Agent: Activated upon successful LLC formation

Complete Pro Package (LLC + EIN + Website):
• All formation services follow the timelines above
• Website Development: 7–14 business days after receiving all client content, brand assets, and design preferences
• Legal Pages: Delivered with the website as integrated pages
• Domain & Hosting: Configured within 1–2 business days of domain availability confirmation

Digital Presence Package (Website Only):
• Website Development: 7–14 business days after receiving complete content and design direction
• Domain & Hosting: 1–2 business days
• Post-Launch Support: 30 calendar days from the date of website delivery

3. DELIVERY METHOD

All deliverables are provided digitally through:
• Secure email delivery of official documents (PDF format)
• WhatsApp communication for real-time updates and document sharing
• Direct upload to hosting platform for website deliverables
• Shared document links for review and approval workflows

4. CLIENT RESPONSIBILITIES FOR TIMELY DELIVERY

Timely service delivery depends on client cooperation. You are responsible for:
• Providing accurate and complete information as requested
• Responding to questions and approval requests within a reasonable timeframe
• Providing website content, logos, and brand assets when requested
• Reviewing and approving drafts within 3 business days of submission

Delays in client responses will extend the delivery timeline accordingly.

5. GOVERNMENT PROCESSING DISCLAIMER

LLC formation and EIN registration involve submissions to US government agencies (state filing offices and the IRS). Processing times are determined by these agencies and are outside the control of Borderless Founders. We provide estimated timelines based on current processing speeds but cannot guarantee specific dates for government actions.

6. COMPLETION CONFIRMATION

Upon completion of each service component, you will receive:
• A delivery confirmation via email and/or WhatsApp
• All relevant documents in digital format
• Instructions for next steps and ongoing compliance requirements
• A summary of what has been completed and any remaining action items

7. POST-DELIVERY SUPPORT

• Launch Package: Ongoing support for questions related to your formation
• Complete Pro Package: Priority VIP support for all formation and website questions
• Digital Presence Package: 30-day post-launch technical support and maintenance

8. CONTACT FOR DELIVERY INQUIRIES

Borderless Founders
Email: borderlessfounders@gmail.com
WhatsApp: +213 669 713 675
Response Time: Within 24 business hours`,

    legalContactTitle: "Contact & Legal Notice",
    legalContactContent: `LEGAL ENTITY INFORMATION

Business Name: Borderless Founders
Business Type: B2B Business Formation Consultancy & Digital Services Provider

DESCRIPTION OF SERVICES

Borderless Founders provides professional consulting and coordination services for international entrepreneurs seeking to establish business operations in the United States. Our core services include:

• US LLC (Limited Liability Company) formation coordination in Wyoming, Delaware, and New Mexico
• Federal EIN (Employer Identification Number) registration through the IRS
• Registered Agent services
• Operating Agreement and legal document preparation
• Custom professional website design and development
• Business readiness consulting for payment processor onboarding
• Domain, hosting, and digital infrastructure setup

OFFICIAL CONTACT CHANNELS

Primary Email: borderlessfounders@gmail.com
WhatsApp & Phone: +213 669 713 675
Facebook: https://web.facebook.com/profile.php?id=61591957733783
Instagram: https://www.instagram.com/borderlessfoundersus/

Response Time: We respond to all inquiries within 24 hours during business days (Sunday–Thursday). Weekend and holiday inquiries are addressed on the next business day.

IMPORTANT LEGAL DISCLAIMERS

1. Not a Law Firm: Borderless Founders is NOT a law firm, attorney, or legal practice. We do not provide legal advice, legal representation, or legal opinions. Our services consist of business formation coordination, document preparation, and consulting. For legal advice, please consult a licensed attorney in your jurisdiction.

2. Not a CPA or Tax Advisor: We do not provide tax advice, tax preparation, or accounting services. We coordinate EIN registration with the IRS as part of our formation services. For tax planning and compliance advice, please consult a licensed CPA or tax professional.

3. Not a Financial Institution: We do not provide banking services, lending, investment advice, or financial planning. We help prepare business documentation that may be used in banking and payment processing applications, but approval decisions are made solely by those institutions.

4. Government Processing: All government filings (state formations, IRS registrations) are subject to processing timelines determined by the respective government agencies. We provide estimates based on current processing speeds but cannot guarantee specific dates.

5. Third-Party Platform Approval: We prepare businesses for payment processor onboarding and banking applications. We do not guarantee approval by any third-party platform — such decisions are made solely by those platforms based on their own review criteria and policies.

DISPUTE RESOLUTION

We are committed to resolving any disputes or concerns through direct communication. If you have a complaint or dispute:
1. Contact us at borderlessfounders@gmail.com with a detailed description
2. We will acknowledge receipt within 24 hours
3. We will investigate and provide a resolution within 5 business days
4. If not resolved, we agree to participate in good-faith mediation

GOVERNING PRINCIPLES

These terms and our business operations are governed by applicable commercial laws and international business standards. We operate with integrity, transparency, and a commitment to client satisfaction.`,
  },

  /* ═══════════════════════════════════════════════════════════════
     ═══════════════════════════════════════════════════════════════
                          ARABIC CONTENT
     ═══════════════════════════════════════════════════════════════
     ═══════════════════════════════════════════════════════════════ */

  ar: {
    dir: "rtl" as const,
    locale: "ar-SA",
    brand: "BORDERLESS FOUNDERS",
    slogan: "أعمال عالمية. فرص بلا حدود.",
    nav: [
      ["الخدمات", "#services"],
      ["الباقات", "#packages"],
      ["آلية العمل", "#process"],
      ["الأسئلة", "#faq"],
      ["تواصل معنا", "#contact"],
    ] as [string, string][],
    cta: "ابدأ الآن",
    mobileMenu: "القائمة",
    closeMenu: "إغلاق",

    /* ═══════ HERO ═══════ */
    heroKicker: "ابنِ شركتك. وتوسّع عالمياً.",
    heroHeadline: "نمكّن رواد أعمال الخليج من تأسيس شركات أمريكية وتوسيع المدفوعات العالمية",
    heroSub: "أعمال عالمية. فرص بلا حدود.",
    heroDesc: "Borderless Founders شريكك المتخصص في التأسيس — نساعد رواد الأعمال في السعودية والإمارات ودول الخليج على تأسيس شركات LLC أمريكية متوافقة بالكامل، واستخراج رقم EIN الضريبي الفيدرالي من مصلحة الضرائب الأمريكية، والتحضير لمعالجة المدفوعات العالمية، وبناء حضور رقمي احترافي — كل ذلك عن بُعد بالكامل مع دعم مخصص فردي.",
    heroPrimary: "استكشف الباقات",
    heroSecondary: "تحدث مع مستشار عبر واتساب",

    trustBadges: [
      { icon: "remote", label: "عملية عن بُعد 100%" },
      { icon: "fast", label: "تسجيل حكومي سريع" },
      { icon: "official", label: "إيداعات رسمية لدى IRS والولاية" },
      { icon: "support", label: "دعم مخصص مستمر" },
    ] as TrustBadge[],

    /* ═══════ WHY CHOOSE US ═══════ */
    whyKicker: "لماذا Borderless Founders",
    whyTitle: "بُنيت للمؤسسين الدوليين. صُقلت لسوق الخليج.",
    whyDesc: "نفهم التحديات الخاصة التي يواجهها رواد الأعمال السعوديون والإماراتيون والكويتيون والقطريون والبحرينيون والعمانيون والجزائريون عند دخول السوق الأمريكي. خدماتنا مصممة لإزالة التعقيدات وتقديم وضوح تام في كل خطوة.",
    whyPoints: [
      "متخصصون في خدمة المؤسسين من السعودية وجميع دول الخليج",
      "فهم عميق لمتطلبات التأسيس العابر للحدود لغير المقيمين في أمريكا",
      "تحضير كامل وإرشاد جاهزية لمعالجات الدفع العالمية",
      "دعم مخصص ثنائي اللغة بالعربية والإنجليزية عبر واتساب",
      "تسعير ثابت وشفاف — بدون رسوم مخفية، بدون مفاجآت",
      "تنسيق شامل من التأسيس إلى الجاهزية التشغيلية",
    ],

    /* ═══════ WHY US LLC — EDUCATIONAL ═══════ */
    eduKicker: "لماذا شركة LLC أمريكية؟",
    eduTitle: "لماذا شركة LLC أمريكية لمؤسسي الخليج والعالم؟",
    eduDesc: "شركة المسؤولية المحدودة الأمريكية (LLC) هي الهيكل الأقوى لرواد الأعمال الدوليين. إليك لماذا يختار آلاف مؤسسي الخليج هذا المسار.",
    eduCards: [
      {
        icon: "payment",
        title: "وصول عالمي للمدفوعات",
        desc: "تمكّنك شركة LLC أمريكية من التسجيل لدى بوابات الدفع العالمية ومعالجات التجار، مما يسهّل استقبال المدفوعات العابرة للحدود بأكثر من 135 عملة. اقبل بطاقات الائتمان والتحويلات البنكية والمدفوعات الرقمية من أي مكان في العالم.",
      },
      {
        icon: "shield",
        title: "حماية الأصول والهيكل القانوني",
        desc: "اعمل تحت أطر قانونية مؤسسية أمريكية راسخة. شركات LLC في وايومنغ وديلاوير توفر حماية قوية للأصول الشخصية، ومتطلبات إفصاح محدودة، ومكانة قانونية معترف بها دولياً للعقود والشراكات.",
      },
      {
        icon: "tax",
        title: "امتثال مباشر لرقم EIN من IRS",
        desc: "رقمك الضريبي الفيدرالي الرسمي (EIN) من مصلحة الضرائب يؤسس الشرعية المؤسسية للفوترة وتقديم الإقرارات الضريبية والخدمات المصرفية ومعالجة المدفوعات. إنه أساس هوية عملك الأمريكي — معترف به عالمياً من البنوك والشركاء.",
      },
      {
        icon: "globe",
        title: "تجارة رقمية بلا حدود",
        desc: "أدر مشاريع B2B أو SaaS أو التجارة الإلكترونية أو الاستشارات العالمية عن بُعد من السعودية ودول الخليج. شركة LLC أمريكية تمنحك البنية التحتية القانونية للبيع والفوترة واستقبال المدفوعات دولياً بدون قيود جغرافية.",
      },
    ],

    /* ═══════ INTAKE FORM ═══════ */
    formKicker: "ابدأ الآن",
    formTitle: "ابدأ تأسيس شركتك الأمريكية",
    formDesc: "أكمل النموذج أدناه وسيتواصل فريقنا معك خلال 24 ساعة لإرشادك خلال عملية التأسيس بالكامل.",

    /* ═══════ SERVICES ═══════ */
    servicesKicker: "خدماتنا",
    servicesTitle: "حلول شاملة لتأسيس الأعمال والحضور الرقمي",
    servicesDesc: "من تسجيل الكيان التجاري إلى جاهزية المدفوعات إلى الحضور الرقمي الاحترافي — نقدم مجموعة خدمات متكاملة مصممة خصيصاً لرواد الأعمال الدوليين الذين يحتاجون عمليات تجارية أمريكية متوافقة بدون تعقيد.",
    services: [
      {
        icon: "building",
        title: "تأسيس شركة LLC أمريكية (وايومنغ / ديلاوير / نيو مكسيكو)",
        desc: "ننسق التأسيس الكامل لشركتك ذات المسؤولية المحدودة (LLC) في ولايات صديقة للأعمال — تشمل وايومنغ وديلاوير ونيو مكسيكو. يتم اختيار كل ولاية بناءً على احتياجات عملك المحددة وهيكلك الضريبي ومتطلبات الخصوصية. تحصل على شهادة التأسيس واتفاقية تشغيل مخصصة ووثائق التسجيل الحكومي الكاملة.",
      },
      {
        icon: "tax",
        title: "استخراج رقم EIN الضريبي الفيدرالي (IRS)",
        desc: "نحضّر ونقدم طلبك للحصول على رقم تعريف صاحب العمل (EIN) مباشرة من خلال مصلحة الضرائب الأمريكية (IRS). رقم EIN هو رقم التعريف الضريبي الفيدرالي المطلوب لفتح حسابات بنكية تجارية أمريكية، وتقديم الإقرارات الضريبية، والتعاقد مع مقاولين، وتشغيل عملك وفقاً للوائح الفيدرالية الأمريكية.",
      },
      {
        icon: "globe",
        title: "عنوان تجاري أمريكي وخدمة الوكيل المسجّل",
        desc: "تتطلب كل شركة LLC أمريكية وكيلاً مسجلاً بعنوان فعلي في ولاية التأسيس. نوفر خدمة وكيل مسجل احترافية للسنة الأولى، لضمان استلام جميع المراسلات القانونية وإشعارات الولاية ومستندات الامتثال في الوقت المحدد. يعمل عنوان وكيلك المسجل كعنوان عملك الرسمي للإيداعات الحكومية.",
      },
      {
        icon: "payment",
        title: "تحضير وجاهزية بوابات الدفع",
        desc: "نحضّر وثائق عملك وهيكل شركتك وملف الامتثال الخاص بك لتلبية متطلبات التسجيل لدى معالجات الدفع العالمية الرائدة. يشمل ذلك تنظيم تأكيد EIN ووثائق التأسيس ووصف النشاط التجاري والحضور الإلكتروني والسياسات التشغيلية — مما يمنح طلبك أقوى أساس للمراجعة من قبل منصات الدفع.",
      },
      {
        icon: "web",
        title: "مواقع أعمال احترافية مخصصة",
        desc: "نصمم ونطور مواقع أعمال فاخرة ومحسّنة للتحويل، مصممة خصيصاً لمؤسسي الخليج الذين يدخلون الأسواق الأمريكية والعالمية. كل موقع يتضمن تصميماً متجاوباً لجميع الأجهزة، وصفحات قانونية متكاملة (شروط الخدمة، سياسة الخصوصية، سياسة الاسترداد)، ونماذج اتصال، وإمكانيات تكامل روابط الدفع، واستضافة عالمية سريعة عبر Cloudflare CDN.",
      },
      {
        icon: "shield",
        title: "حزمة المستندات القانونية ودعم الامتثال",
        desc: "نحضّر حزمة مستندات قانونية شاملة لعملك — تشمل اتفاقية التشغيل وشروط الخدمة وسياسة الخصوصية وسياسة الاسترداد والإلغاء وإفصاحات تسليم الخدمات. هذه المستندات مصاغة لتلبية معايير الامتثال المطلوبة من الشركاء المصرفيين الأمريكيين ومعالجات الدفع والمنصات التنظيمية.",
      },
    ] as ServiceItem[],

    /* ═══════ PACKAGES ═══════ */
    packagesKicker: "أسعار شفافة",
    packagesTitle: "اختر الباقة التي تناسب طموحك",
    packagesDesc: "كل باقة تتضمن دعماً مخصصاً فردياً، ومخرجات واضحة، وبدون رسوم مخفية. نعمل معك حتى يتم تسليم كل خدمة بالكامل ويصبح عملك جاهزاً للتشغيل.",
    packages: [
      {
        name: "الانطلاق",
        price: "$399",
        priceNote: "رسوم تأسيس لمرة واحدة",
        desc: "كل ما تحتاجه لتأسيس شركة LLC أمريكية بشكل قانوني، والحصول على رقم EIN الفيدرالي، وتحضير عملك للعمليات العالمية — مع إرشاد كامل من البداية للنهاية.",
        features: [
          "تسجيل شركة LLC أمريكية (وايومنغ أو ديلاوير أو نيو مكسيكو)",
          "إرشاد وتنسيق رسوم الإيداع الحكومي",
          "استخراج رقم EIN الضريبي الفيدرالي الرسمي من IRS",
          "خدمة وكيل مسجّل — السنة الأولى كاملة مشمولة",
          "اتفاقية تشغيل مخصصة لشركتك LLC",
          "تحضير الجاهزية لإعداد معالجة المدفوعات العالمية",
          "دعم مخصص كامل حتى إتمام التسليم بنجاح",
        ],
      },
      {
        name: "الاحترافية المتكاملة",
        price: "$699",
        priceNote: "أفضل قيمة — الحل الشامل",
        desc: "الباقة المثالية للمؤسسين الجادين. تأسيس شركة LLC أمريكية بالكامل مع موقع أعمال احترافي مخصص — مصمم لتلبية متطلبات التحقق لمعالجات الدفع وتأسيس سلطة علامتك التجارية الرقمية عالمياً.",
        features: [
          "جميع مميزات باقة الانطلاق (بقيمة $399)",
          "موقع أعمال احترافي مخصص ومصمم لعلامتك التجارية",
          "مصمم لتلبية معايير التحقق لمعالجات الدفع",
          "تصميم متجاوب 100% عبر جميع الأجهزة (جوال، تابلت، سطح مكتب)",
          "حزمة صفحات قانونية كاملة: شروط الخدمة، الخصوصية، الاسترداد والتسليم",
          "ضبط النطاق، شهادة SSL واستضافة Cloudflare العالمية",
          "دعم VIP فردي بأولوية مع معالجة سريعة",
        ],
        featured: true,
      },
      {
        name: "التواجد الرقمي",
        price: "$499",
        priceNote: "موقع احترافي وهوية رقمية",
        desc: "موقع أعمال مخصص عالمي المستوى مصمم لتأسيس سلطة علامتك التجارية الرقمية، ودمج روابط الدفع والفواتير، وإبهار كل عميل وشريك ومنصة دفع تراجع نشاطك التجاري.",
        features: [
          "موقع أعمال احترافي مخصص عالي التحويل",
          "واجهة مستخدم متجاوبة بالكامل مع تصميم حديث ورسوم متحركة",
          "إعداد تكامل صفحة روابط الدفع والفواتير",
          "ضبط النطاق مع SSL واستضافة CDN سريعة عبر Cloudflare",
          "أساس SEO وتتبع التحليلات وتحسين الأداء",
          "دعم تقني كامل وصيانة 30 يوماً بعد الإطلاق",
        ],
      },
    ] as PackageItem[],
    packageCta: "ابدأ الآن",
    popular: "الأكثر طلباً",
    installmentNote: "إمكانية الدفع بالتقسيط المريح: ادفع على دفعتين أو 3 دفعات (يُستكمل كامل المبلغ عند انتهاء وتسليم الخدمة بالكامل).",

    /* ═══════ HOW IT WORKS ═══════ */
    processKicker: "آلية العمل",
    processTitle: "ثلاث خطوات بسيطة نحو شركتك العالمية",
    processDesc: "عمليتنا المبسطة تزيل التعقيد من تأسيس الأعمال الأمريكية. من رسالتك الأولى إلى شركتك الجاهزة للتشغيل — نتولى كل التفاصيل.",
    process: [
      {
        step: "01",
        title: "اختر باقتك وقدّم بياناتك",
        desc: "اختر الباقة التي تناسب أهدافك وقدّم معلومات شركتك الأساسية — الاسم التجاري المفضل، ولاية التأسيس، وصف النشاط التجاري، وتفاصيل الأعضاء. نرشدك في كل حقل لضمان الدقة والاكتمال.",
      },
      {
        step: "02",
        title: "التأسيس القانوني واستخراج رقم EIN",
        desc: "ننسق تأسيس شركتك LLC مع الولاية، ونحضّر اتفاقية التشغيل، ونقدم طلب EIN لدى مصلحة الضرائب الأمريكية. طوال العملية، تتلقى تحديثات فورية عبر واتساب لتعرف دائماً أين وصلت الأمور بالضبط.",
      },
      {
        step: "03",
        title: "استلم الوثائق وأطلق مدفوعاتك العالمية",
        desc: "تستلم شهادة التأسيس الرسمية، وخطاب تأكيد EIN (نموذج CP 575)، واتفاقية التشغيل، ووثائق الامتثال الكاملة. عملك الآن جاهز لفتح حسابات بنكية أمريكية، والتقدم لمعالجة المدفوعات، والعمل عالمياً.",
      },
    ] as ProcessItem[],

    /* ═══════ FAQ ═══════ */
    faqKicker: "الأسئلة الشائعة",
    faqTitle: "كل ما تحتاج معرفته قبل البدء",
    faqs: [
      {
        q: "هل يمكنني تأسيس شركة LLC أمريكية كمقيم خارج أمريكا من السعودية أو الخليج؟",
        a: "نعم. يسمح القانون الأمريكي لغير المقيمين بتأسيس وامتلاك شركة ذات مسؤولية محدودة (LLC) أمريكية بشكل كامل وقانوني. لا يُشترط الجنسية الأمريكية أو تأشيرة أمريكية أو التواجد الفعلي في الولايات المتحدة. تتخصص Borderless Founders حصرياً في مساعدة المؤسسين الدوليين — خاصة من السعودية والإمارات والكويت وقطر والبحرين وعُمان والجزائر — على تأسيس كيانات أمريكية متوافقة عن بُعد.",
      },
      {
        q: "كم تستغرق عملية تأسيس الشركة واستخراج رقم EIN بالكامل؟",
        a: "يستغرق تأسيس الشركة عادةً من 5 إلى 15 يوم عمل حسب الولاية المختارة (وايومنغ أو ديلاوير أو نيو مكسيكو) وأحجام المعالجة الحكومية الحالية. يتم تنسيق استخراج رقم EIN من مصلحة الضرائب بعد تسجيل شركتك رسمياً. نقدم تحديثات فورية عن الحالة عبر واتساب طوال العملية بالكامل. التسريع متاح لولايات محددة بتكلفة إضافية.",
      },
      {
        q: "ما هو رقم EIN بالضبط ولماذا هو ضروري لعملي؟",
        a: "رقم EIN (رقم تعريف صاحب العمل) هو رقم التعريف الضريبي الفيدرالي لشركتك، يصدره مصلحة الضرائب الأمريكية (IRS). هو مطلوب لفتح حساب بنكي تجاري أمريكي، وتقديم الإقرارات الضريبية الفيدرالية وعلى مستوى الولاية، والتقدم لمنصات معالجة المدفوعات، وتوظيف موظفين أو مقاولين، وتأسيس ائتمان لعملك. اعتبره رقم الهوية الوطنية لشركتك — هو أساس هوية عملك الأمريكي.",
      },
      {
        q: "هل ستساعدني Borderless Founders في التحضير لمنصات معالجة المدفوعات مثل Stripe؟",
        a: "نحضّر وثائق عملك الكاملة وملف الامتثال لتلبية متطلبات التسجيل لدى معالجات الدفع الرئيسية. يشمل ذلك وثائق التأسيس وتأكيد EIN وموقع أعمال احترافي بالصفحات القانونية المطلوبة ووصف نشاط تجاري واضح وإطار سياسات تشغيلية. بينما قرارات القبول تتخذها كل منصة دفع بناءً على معايير المراجعة الخاصة بها، فإن تحضيرنا يمنح طلبك أقوى أساس ممكن.",
      },
      {
        q: "أي ولاية أمريكية يجب أن أختار لشركتي — وايومنغ أم ديلاوير أم نيو مكسيكو؟",
        a: "كل ولاية تقدم مزايا مميزة. وايومنغ تُفضّل لعدم وجود ضريبة دخل على مستوى الولاية وحماية خصوصية قوية ورسوم سنوية منخفضة. ديلاوير تُفضّل من قبل الشركات التي تخطط لجمع استثمارات بفضل نظامها القضائي المؤسسي الراسخ. نيو مكسيكو تقدم أقل تكاليف تأسيس وبدون متطلبات تقارير سنوية. خلال استشارتك، نحلل نشاطك التجاري المحدد وسوقك المستهدف وأهدافك طويلة المدى لتوصيتك بالولاية المثلى لوضعك.",
      },
      {
        q: "ما هي الوثائق التي سأستلمها عند الانتهاء؟",
        a: "ستستلم: (1) شهادة التأسيس (Articles of Organization) — شهادة التسجيل الرسمية من الولاية، (2) خطاب تأكيد EIN (نموذج IRS CP 575) — وثيقة الرقم الضريبي الفيدرالي، (3) اتفاقية تشغيل مخصصة — وثيقة الحوكمة الداخلية لشركتك، (4) تأكيد الوكيل المسجّل للسنة الأولى، و(5) دليل امتثال شامل يغطي المتطلبات السنوية وتواريخ التجديد وأفضل الممارسات للحفاظ على كيانك في وضع جيد.",
      },
      {
        q: "هل توفرون دعماً مستمراً بعد تأسيس الشركة؟",
        a: "بالتأكيد. جميع الباقات تتضمن دعماً مخصصاً طوال عملية التسليم الكاملة. باقة الاحترافية المتكاملة تشمل دعم VIP بأولوية مع أوقات استجابة أسرع. بعد التأسيس، نبقى متاحين للأسئلة حول الامتثال السنوي وتجديد الوكيل المسجّل وإرشاد معالجة المدفوعات وأي احتياجات تشغيلية. نحن ملتزمون بنجاحك على المدى الطويل، وليس فقط التأسيس الأولي.",
      },
      {
        q: "هل يمكنني ترقية باقتي أو إضافة خدمات لاحقاً؟",
        a: "نعم. يمكنك البدء بباقة الانطلاق وإضافة موقع احترافي أو خدمات إضافية في أي وقت. نطبق رصيداً عادلاً نحو الترقيات. يبدأ كثير من المؤسسين بالتأسيس ثم يضيفون موقعهم بعد تأمين LLC وEIN، لضمان أن حضورهم الرقمي يعكس معلومات عملهم المسجل رسمياً.",
      },
    ] as FaqItem[],

    /* ═══════ CONTACT ═══════ */
    contactKicker: "تواصل معنا",
    contactTitle: "مستعد لإطلاق عملك العالمي؟",
    contactDesc: "فريقنا متاح للإجابة على أسئلتك، ومساعدتك في اختيار الباقة المناسبة، وإرشادك خلال العملية بالكامل. نرد عادةً خلال ساعات قليلة خلال أيام العمل.",
    contactWhatsApp: "راسلنا على واتساب",
    contactEmail: "أرسل بريداً إلكترونياً",
    followUs: "تابعنا",

    /* ═══════ FOOTER ═══════ */
    footerTagline: "Borderless Founders هي شركة استشارات تأسيس أعمال B2B ومزود خدمات رقمية. نساعد رواد الأعمال الدوليين على تأسيس كيانات تجارية أمريكية، والحصول على التعريف الضريبي الفيدرالي، وبناء البنية التحتية الرقمية الاحترافية للعمليات العالمية.",
    footerQuickLinks: "روابط سريعة",
    footerLegal: "القانوني والامتثال",
    terms: "شروط الخدمة",
    privacy: "سياسة الخصوصية",
    refund: "سياسة الاسترداد والإلغاء",
    delivery: "سياسة تسليم الخدمات والمدة الزمنية",
    legalContact: "التواصل والإشعار القانوني",
    rights: "جميع الحقوق محفوظة.",
    footerDisclaimer: "Borderless Founders ليست مكتب محاماة أو شركة محاسبة أو مستشار مالي مرخص. نقدم تنسيق تأسيس الأعمال وخدمات التطوير الرقمي واستشارات الجاهزية التشغيلية. جميع الإيداعات الحكومية تُقدم للوكالات الرسمية على مستوى الولاية والمستوى الفيدرالي. تعتمد الجداول الزمنية للمعالجة على أحمال عمل الوكالات الحكومية. للحصول على استشارات قانونية أو ضريبية أو مالية، يرجى استشارة متخصص مرخص مؤهل في ولايتك القضائية.",

    /* ═══════ LEGAL MODALS ═══════ */

    termsTitle: "شروط الخدمة",
    termsContent: `تاريخ السريان: 1 يناير 2025
آخر تحديث: 15 يناير 2025

مرحباً بك في Borderless Founders. تحكم شروط الخدمة هذه ("الشروط") وصولك إلى واستخدامك للخدمات المقدمة من Borderless Founders ("الشركة" أو "نحن" أو "لنا"). بشرائك أو استخدامك لأي من خدماتنا، فإنك ("العميل" أو "أنت") توافق على الالتزام بهذه الشروط بالكامل.

1. نظرة عامة على الأعمال وطبيعة الخدمات

Borderless Founders هي شركة استشارات تأسيس أعمال B2B ومزود خدمات رقمية. نقدم الخدمات التالية لرواد الأعمال الدوليين وأصحاب الأعمال:

• تنسيق تأسيس شركات ذات مسؤولية محدودة (LLC) أمريكية في وايومنغ وديلاوير ونيو مكسيكو
• تحضير وتقديم طلب رقم تعريف صاحب العمل (EIN) من خلال مصلحة الضرائب الأمريكية (IRS)
• خدمات الوكيل المسجّل للسنة الأولى من تشغيل العمل
• إعداد وتخصيص اتفاقية التشغيل
• تصميم وتطوير مواقع أعمال احترافية مخصصة
• إعداد الصفحات القانونية (شروط الخدمة، سياسة الخصوصية، سياسة الاسترداد، سياسة التسليم)
• استشارات جاهزية الأعمال لتسجيل بوابات الدفع
• ضبط النطاق، إعداد الاستضافة، والبنية التحتية التقنية

نعمل كمنسقين وميسّرين لهذه الخدمات. لسنا مكتب محاماة أو شركة محاسبة معتمدة أو مؤسسة مالية مرخصة. لا نقدم استشارات قانونية أو ضريبية أو استشارات مالية.

2. تسليم الخدمات والجداول الزمنية

• تأسيس LLC: تختلف أوقات المعالجة حسب الولاية وتخضع لأحمال عمل الوكالات الحكومية. الجداول الزمنية النموذجية تتراوح من 5 إلى 15 يوم عمل بعد التقديم.
• تسجيل EIN: تُقدم طلبات EIN لدى IRS بعد نجاح تأسيس LLC. قد تختلف أوقات معالجة IRS.
• تطوير المواقع: تُسلّم المواقع المخصصة عادةً خلال 7 إلى 14 يوم عمل بعد استلام جميع المحتوى والأصول المطلوبة.
• الوكيل المسجّل: تُفعّل الخدمة عند نجاح تأسيس LLC وتستمر لسنة كاملة.

جميع الجداول الزمنية المذكورة تقديرات. تعتمد المعالجة الفعلية على الوكالات الحكومية ومقدمي الخدمات الخارجيين واستجابة العميل.

3. مسؤوليات العميل

توافق على:
• تقديم معلومات دقيقة وكاملة وصادقة لجميع الإيداعات والتسجيلات التجارية
• الرد على طلبات المعلومات ضمن إطار زمني معقول لتجنب تأخير المعالجة
• مراجعة واعتماد جميع الوثائق قبل التقديم النهائي
• الامتثال لجميع القوانين واللوائح المعمول بها في ولايتك القضائية
• استخدام خدماتنا فقط لأغراض تجارية مشروعة

4. شروط الدفع

• جميع الأسعار مدرجة بالدولار الأمريكي (USD) وشاملة لرسوم خدمتنا
• يستحق الدفع بالكامل عند تقديم الطلب
• رسوم الإيداع الحكومي ورسوم الولاية والتكاليف الخارجية يتم الإفصاح عنها بوضوح قبل الشراء
• جميع المعاملات تُعالج بالدولار الأمريكي

5. الملكية الفكرية

• جميع تصاميم المواقع والكود المصدري والرسومات والأصول الرقمية المنشأة للعملاء تصبح ملكاً للعميل عند الدفع الكامل والنهائي
• تحتفظ Borderless Founders بحق عرض الأعمال المكتملة في معرض أعمالنا ما لم يطلب العميل خلاف ذلك كتابياً

6. السرية

نتعامل مع جميع معلومات العملاء وتفاصيل الأعمال والبيانات الشخصية بسرية تامة. لا نبيع أو نؤجر أو نشارك معلومات العملاء مع أطراف ثالثة إلا:
• الوكالات الحكومية كما هو مطلوب للإيداعات
• مقدمي الخدمات المشاركين مباشرة في تقديم خدماتنا
• عندما يقتضي القانون أو الإجراءات القانونية

7. حدود المسؤولية

• لسنا مسؤولين عن تأخيرات المعالجة الحكومية أو الرفض أو التغييرات في متطلبات الإيداع
• لا نضمن الموافقة من أي منصة خارجية أو بنك أو معالج مدفوعات — حيث تتخذ هذه القرارات تلك الجهات بناءً على معاييرها الخاصة
• إجمالي مسؤوليتنا عن أي مطالبة لا يتجاوز المبلغ المدفوع من العميل للخدمة المحددة المعنية

8. حل النزاعات

أي نزاعات ناشئة عن هذه الشروط تُحل من خلال: (1) التفاوض المباشر بحسن نية، (2) الوساطة عبر وسيط متفق عليه، (3) التحكيم الملزم.

9. التواصل

Borderless Founders
البريد: borderlessfounders@gmail.com
واتساب: +213 669 713 675`,

    privacyTitle: "سياسة الخصوصية",
    privacyContent: `تاريخ السريان: 1 يناير 2025
آخر تحديث: 15 يناير 2025

تلتزم Borderless Founders ("الشركة" أو "نحن") بحماية خصوصية وأمان معلوماتك الشخصية. توضح سياسة الخصوصية هذه كيفية جمعنا واستخدامنا وتخزيننا وحمايتنا لبياناتك عند استخدام خدماتنا أو التفاعل مع موقعنا.

هذه السياسة مصممة للتوافق مع المعايير الدولية للخصوصية، بما في ذلك مبادئ النظام العام لحماية البيانات (GDPR) وقانون خصوصية المستهلك في كاليفورنيا (CCPA).

1. المعلومات التي نجمعها

معلومات التعريف الشخصي:
• الاسم القانوني الكامل
• عنوان البريد الإلكتروني
• رقم الهاتف (بما في ذلك واتساب)
• بلد الإقامة
• معلومات الهوية الوطنية (كما هو مطلوب للإيداعات الحكومية)

معلومات الأعمال:
• اسم الشركة المطلوب
• وصف النشاط التجاري
• تفضيل ولاية التأسيس
• تفاصيل الأعضاء/المالكين

معلومات الدفع:
• تفاصيل طريقة الدفع (تُعالج عبر مزود الدفع الآمن)
• سجلات المعاملات والإيصالات

2. كيف نستخدم معلوماتك

• لتقديم وتسليم خدماتنا (تأسيس LLC، استخراج EIN، تطوير المواقع)
• للتواصل معك بشأن مشاريعك وطلباتك
• لتحضير وتقديم الإيداعات الحكومية نيابة عنك
• لإرسال تحديثات مهمة عن إيداعات عملك ومواعيد الامتثال
• لمعالجة المدفوعات والحفاظ على سجلات المعاملات
• للامتثال للالتزامات القانونية

3. الأساس القانوني للمعالجة (توافق GDPR)

نعالج بياناتك الشخصية بناءً على:
• الضرورة التعاقدية — المعالجة المطلوبة لتنفيذ اتفاقية الخدمة
• المصالح المشروعة — المعالجة الضرورية لعملياتنا التجارية
• الالتزام القانوني — المعالجة المطلوبة للامتثال للقوانين المعمول بها
• الموافقة — حيث يُطلب تحديداً

4. مشاركة البيانات والإفصاح لأطراف ثالثة

نشارك معلوماتك فقط مع:
• الوكالات الحكومية: IRS ومكاتب الإيداع بالولاية — كما هو مطلوب لإتمام تأسيس عملك
• مقدمي خدمة الوكيل المسجّل
• مزودي الاستضافة والخدمات التقنية
• معالجي المدفوعات

لا نبيع أو نؤجر أو نتاجر ببياناتك الشخصية مطلقاً لأطراف ثالثة.

5. أمن البيانات

ننفذ إجراءات تقنية وتنظيمية مناسبة لحماية بياناتك:
• اتصالات مشفرة لجميع عمليات نقل البيانات الحساسة
• تخزين آمن للمستندات مع ضوابط وصول
• مراجعات أمنية دورية

6. حقوقك

بموجب قوانين الخصوصية المعمول بها، لديك الحق في:
• الوصول — طلب نسخة من البيانات الشخصية التي نحتفظ بها
• التصحيح — طلب تصحيح البيانات غير الدقيقة
• الحذف — طلب حذف بياناتك الشخصية
• قابلية النقل — طلب بياناتك بتنسيق منظم
• الاعتراض — الاعتراض على معالجات معينة
• سحب الموافقة — سحب الموافقة على المعالجة المبنية على الموافقة

لممارسة أي من هذه الحقوق: borderlessfounders@gmail.com

7. التواصل لاستفسارات الخصوصية

Borderless Founders — حماية البيانات
البريد: borderlessfounders@gmail.com
واتساب: +213 669 713 675`,

    refundTitle: "سياسة الاسترداد والإلغاء",
    refundContent: `تاريخ السريان: 1 يناير 2025
آخر تحديث: 15 يناير 2025

تلتزم Borderless Founders ("الشركة" أو "نحن") بالشفافية ورضا العملاء. توضح سياسة الاسترداد والإلغاء هذه الشروط التي يمكن بموجبها طلب الاسترداد ومعالجته أو رفضه.

1. السياسة العامة

نقف وراء جودة خدماتنا. إذا لم تكن راضياً، نشجعك على التواصل معنا أولاً حتى نتمكن من حل أي مشكلات. تعتمد أهلية الاسترداد على نوع الخدمة ومرحلة التنفيذ وقت الطلب.

2. نافذة أهلية الاسترداد

• يجب تقديم طلبات الاسترداد خلال سبعة (7) أيام تقويمية من الدفع
• الطلبات المقدمة بعد 7 أيام تُراجع حسب كل حالة ولكنها غير مضمونة
• جميع طلبات الاسترداد يجب تقديمها كتابياً إلى: borderlessfounders@gmail.com

3. الخدمات القابلة للاسترداد

التالي قد يكون مؤهلاً لاسترداد كامل أو جزئي، شريطة أن تسليم الخدمة لم يبدأ بعد:
• رسوم استشارات الخدمة حيث لم يُبدأ أي عمل
• مشاريع تطوير المواقع حيث لم يبدأ عمل التصميم
• رسوم الباقات حيث لم تُقدم أي إيداعات حكومية

4. البنود غير القابلة للاسترداد

التالي غير قابل للاسترداد بعد بدء المعالجة أو التسليم:
• رسوم الإيداع الحكومي المدفوعة لوكالات الولاية نيابة عنك
• رسوم معالجة طلب EIN لدى IRS
• رسوم خدمة الوكيل المسجّل (بعد التفعيل)
• رسوم تسجيل النطاق والاستضافة (بعد الشراء)
• رسوم خدمات أطراف ثالثة المتكبدة نيابة عنك
• أعمال تطوير المواقع بعد تقديم موافقة التصميم من العميل
• الخدمات التي تم تسليمها واكتمالها بالكامل

5. الاسترداد الجزئي

إذا تم تسليم خدمة جزئياً، قد نصدر استرداداً جزئياً بناءً على:
• نسبة العمل المنجز وقت الإلغاء
• الرسوم الحكومية والخارجية المتكبدة فعلاً
• الوقت والموارد المستثمرة في المشروع

6. عملية الإلغاء

لإلغاء خدمة أو طلب استرداد:
1. تواصل معنا على borderlessfounders@gmail.com مع اسمك الكامل وتفاصيل الطلب وسبب الإلغاء
2. يراجع فريقنا طلبك ويرد خلال 48 ساعة عمل
3. في حال الموافقة، نؤكد مبلغ الاسترداد والجدول الزمني

7. معالجة الاسترداد

• تُعالج الاسترداد المعتمدة خلال 5-10 أيام عمل
• تُصدر الاسترداد إلى طريقة الدفع الأصلية
• ستتلقى تأكيداً بالبريد الإلكتروني عند بدء الاسترداد

8. النزاعات ورد المبالغ المصرفية

نشجع العملاء بشدة على التواصل معنا مباشرة قبل بدء أي نزاع دفع أو رد مصرفي. نحن ملتزمون بحل جميع المخاوف من خلال التواصل المباشر.

9. التواصل لطلبات الاسترداد

Borderless Founders
البريد: borderlessfounders@gmail.com
واتساب: +213 669 713 675
وقت الاستجابة: خلال 48 ساعة عمل`,

    deliveryTitle: "سياسة تسليم الخدمات والمدة الزمنية",
    deliveryContent: `تاريخ السريان: 1 يناير 2025
آخر تحديث: 15 يناير 2025

تقدم Borderless Founders ("الشركة" أو "نحن") خدمات استشارات تأسيس أعمال رقمية وخدمات تطوير مواقع. بما أن جميع خدماتنا تُقدم رقمياً وعن بُعد، توضح سياسة التسليم والتنفيذ هذه ما يمكنك توقعه بشأن الجداول الزمنية وطرق التسليم ومعايير التنفيذ.

1. طبيعة الخدمات

جميع الخدمات المقدمة من Borderless Founders رقمية ومهنية بطبيعتها. لا يتم شحن منتجات مادية. تشمل خدماتنا:
• تنسيق تأسيس شركات LLC أمريكية
• تسجيل رقم EIN من مصلحة الضرائب
• تفعيل خدمة الوكيل المسجّل
• إعداد اتفاقية التشغيل
• تصميم وتطوير مواقع مخصصة
• إعداد المستندات القانونية
• استشارات جاهزية الأعمال

2. الجداول الزمنية لتسليم الخدمات

باقة الانطلاق (LLC + EIN):
• تأسيس LLC: 5-15 يوم عمل من تقديم معلومات العميل الكاملة
• تسجيل EIN: يُعالج بعد اكتمال تأسيس LLC. قد تتراوح أوقات معالجة IRS من 1-8 أسابيع للمتقدمين الدوليين
• اتفاقية التشغيل: تُسلم خلال 2-3 أيام عمل من الموافقة على LLC
• الوكيل المسجّل: يُفعّل عند نجاح تأسيس LLC

باقة الاحترافية المتكاملة (LLC + EIN + موقع):
• جميع خدمات التأسيس تتبع الجداول أعلاه
• تطوير الموقع: 7-14 يوم عمل بعد استلام جميع محتوى وأصول العميل
• الصفحات القانونية: تُسلم مع الموقع كصفحات مدمجة
• النطاق والاستضافة: 1-2 يوم عمل

باقة التواجد الرقمي (موقع فقط):
• تطوير الموقع: 7-14 يوم عمل
• النطاق والاستضافة: 1-2 يوم عمل
• دعم ما بعد الإطلاق: 30 يوم تقويمي

3. طريقة التسليم

جميع المخرجات تُقدم رقمياً عبر:
• تسليم آمن بالبريد الإلكتروني للوثائق الرسمية (بصيغة PDF)
• التواصل عبر واتساب للتحديثات الفورية ومشاركة المستندات
• الرفع المباشر لمنصة الاستضافة لمخرجات الموقع

4. مسؤوليات العميل للتسليم في الوقت المحدد

يعتمد التسليم في الوقت المحدد على تعاون العميل. أنت مسؤول عن:
• تقديم معلومات دقيقة وكاملة كما هو مطلوب
• الرد على الأسئلة وطلبات الموافقة ضمن إطار زمني معقول
• تقديم محتوى الموقع والشعارات والأصول عند الطلب
• مراجعة واعتماد المسودات خلال 3 أيام عمل

التأخير في ردود العميل سيمدد الجدول الزمني للتسليم وفقاً لذلك.

5. إخلاء مسؤولية المعالجة الحكومية

يشمل تأسيس LLC وتسجيل EIN تقديمات لوكالات حكومية أمريكية. تحدد هذه الوكالات أوقات المعالجة وهي خارج سيطرة Borderless Founders.

6. تأكيد الإتمام

عند إتمام كل مكون خدمة، ستتلقى:
• تأكيد تسليم عبر البريد الإلكتروني و/أو واتساب
• جميع الوثائق ذات الصلة بصيغة رقمية
• تعليمات الخطوات التالية ومتطلبات الامتثال المستمرة

7. التواصل لاستفسارات التسليم

Borderless Founders
البريد: borderlessfounders@gmail.com
واتساب: +213 669 713 675
وقت الاستجابة: خلال 24 ساعة عمل`,

    legalContactTitle: "التواصل والإشعار القانوني",
    legalContactContent: `معلومات الكيان القانوني

اسم الشركة: Borderless Founders
نوع النشاط: شركة استشارات تأسيس أعمال B2B ومزود خدمات رقمية

وصف الخدمات

تقدم Borderless Founders خدمات استشارات وتنسيق احترافية لرواد الأعمال الدوليين الراغبين في تأسيس عمليات تجارية في الولايات المتحدة. خدماتنا الأساسية تشمل:

• تنسيق تأسيس شركات LLC أمريكية في وايومنغ وديلاوير ونيو مكسيكو
• تسجيل رقم EIN الفيدرالي من خلال مصلحة الضرائب الأمريكية
• خدمات الوكيل المسجّل
• إعداد اتفاقية التشغيل والمستندات القانونية
• تصميم وتطوير مواقع أعمال احترافية مخصصة
• استشارات جاهزية الأعمال لتسجيل معالجات الدفع
• إعداد النطاق والاستضافة والبنية التحتية الرقمية

قنوات التواصل الرسمية

البريد الإلكتروني الرئيسي: borderlessfounders@gmail.com
واتساب والهاتف: +213 669 713 675
فيسبوك: https://web.facebook.com/profile.php?id=61591957733783
إنستغرام: https://www.instagram.com/borderlessfoundersus/

وقت الاستجابة: نرد على جميع الاستفسارات خلال 24 ساعة خلال أيام العمل (الأحد–الخميس).

إخلاءات مسؤولية قانونية مهمة

1. لسنا مكتب محاماة: Borderless Founders ليست مكتب محاماة أو محامي أو ممارسة قانونية. لا نقدم استشارات قانونية أو تمثيل قانوني أو آراء قانونية. خدماتنا تتكون من تنسيق تأسيس الأعمال وإعداد المستندات والاستشارات.

2. لسنا محاسبين أو مستشاري ضرائب: لا نقدم استشارات ضريبية أو إعداد ضريبي أو خدمات محاسبة. ننسق تسجيل EIN مع IRS كجزء من خدمات التأسيس.

3. لسنا مؤسسة مالية: لا نقدم خدمات مصرفية أو إقراض أو استشارات استثمارية. نساعد في تحضير وثائق الأعمال التي قد تُستخدم في طلبات البنوك ومعالجة المدفوعات، لكن قرارات القبول تتخذها تلك المؤسسات حصرياً.

4. المعالجة الحكومية: جميع الإيداعات الحكومية تخضع لجداول زمنية تحددها الوكالات الحكومية المعنية. نقدم تقديرات ولكن لا نضمن تواريخ محددة.

5. موافقة المنصات الخارجية: نحضّر الأعمال لتسجيل معالجات الدفع وطلبات البنوك. لا نضمن الموافقة من أي منصة خارجية.

حل النزاعات

نلتزم بحل أي نزاعات من خلال التواصل المباشر:
1. تواصل معنا على borderlessfounders@gmail.com مع وصف مفصل
2. نؤكد الاستلام خلال 24 ساعة
3. نحقق ونقدم حلاً خلال 5 أيام عمل
4. إذا لم يُحل، نوافق على المشاركة في وساطة بحسن نية`,
  },
} as const;

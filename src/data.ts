import { PracticeArea, Attorney, Testimonial, BlogArticle, FAQItem, HeroSlide } from './types';

export const practiceAreas: PracticeArea[] = [
  {
    id: 'corporate-law',
    title: 'Corporate Law',
    icon: 'Briefcase',
    shortDescription: 'From entity formation to mergers, acquisitions, and compliance, we safeguard your business interests.',
    longDescription: 'Our corporate practice delivers comprehensive legal engineering for startups, mid-market companies, and large enterprises. We specialize in robust incorporations, post-incorporation amendments, board governance, compliance audits, and commercial contract negotiations designed to prevent disputes before they arise.',
    keyServices: ['Corporate Incorporations', 'Post-Incorporation Amendments', 'Regulatory Filings', 'Shareholder Agreements', 'Contract Drafting & Review']
  },
  {
    id: 'civil-rights',
    title: 'Civil Rights Litigation',
    icon: 'Scale',
    shortDescription: 'Defending your constitutional liberties and ensuring equal protection under the law.',
    longDescription: 'We provide unyielding defense for individuals whose civil rights have been violated. Our seasoned trial lawyers handle complex litigation involving constitutional claims, equal protection violations, freedom of expression, and systemic government overreach, fighting for justice in both federal and state courts.',
    keyServices: ['Constitutional Rights Protection', 'Due Process Violations', 'Equal Protection Disputes', 'Police Misconduct Defense', 'Public Policy Advocacy']
  },
  {
    id: 'family-law',
    title: 'Family Law',
    icon: 'Users',
    shortDescription: 'Compassionate guidance and strong advocacy through life transitions and domestic matters.',
    longDescription: 'Navigating family disputes requires both deep empathy and unwavering professionalism. We guide clients through divorce proceedings, child custody agreements, asset division, prenuptial agreements, and guardianship matters, protecting your loved ones and your financial future with absolute discretion.',
    keyServices: ['Divorce & Separation Counsel', 'Child Custody & Visitation', 'Asset Distribution & Alimony', 'Prenuptial & Postnuptial Agreements', 'Guardianship & Adoption']
  },
  {
    id: 'immigration',
    title: 'Immigration Law',
    icon: 'Globe',
    shortDescription: 'Unlocking global opportunities with seamless residency, visa, and citizenship services.',
    longDescription: 'Our immigration division streamlines the complex legal paths to global mobility. We represent corporate clients transferring multinational talent, as well as families and individuals seeking visas, permanent residency, work authorizations, and dual-citizenship naturalization.',
    keyServices: ['Corporate Employee Visas', 'Permanent Residency (Green Cards)', 'Citizenship & Naturalization', 'Investor Visas (EB-5)', 'Immigration Appeals']
  },
  {
    id: 'real-estate',
    title: 'Real Estate & Property',
    icon: 'Home',
    shortDescription: 'Securing your investments, property management contracts, and transactional integrity.',
    longDescription: 'Real estate assets represent significant capital and liability. We provide comprehensive legal services covering commercial and residential acquisitions, lease structuring, zoning approvals, real estate finance, property development, and premium Property/Facility Management advisory.',
    keyServices: ['Property & Facility Management', 'Commercial Lease Agreements', 'Real Estate Conveyancing', 'Land Use & Zoning Disputes', 'Real Estate Joint Ventures']
  },
  {
    id: 'civil-litigation',
    title: 'Civil Litigation',
    icon: 'Gavel',
    shortDescription: 'Advocating fiercely in the courtroom to resolve private disputes and commercial conflicts.',
    longDescription: 'When negotiation fails, our premier litigation team is prepared to defend your rights in court. We handle high-stakes contractual breaches, partner disputes, fiduciary duty claims, and tort actions. Our reputation for relentless courtroom advocacy often drives favorable settlements.',
    keyServices: ['Conflict Resolution & Mediation', 'Commercial Breach of Contract', 'Partnership & Shareholder Disputes', 'Tort & Liability Defense', 'Debt Recovery Services']
  },
  {
    id: 'employment-law',
    title: 'Employment Law',
    icon: 'ShieldAlert',
    shortDescription: 'Balancing workplace relationships with bulletproof corporate policies and employee protections.',
    longDescription: 'We advise both employers and executive-level employees on the intricate web of modern labor and employment regulations. From drafting ironclad employment handbook terms to representing parties in wage-and-hour or discrimination claims, we ensure compliance and fair treatment.',
    keyServices: ['Executive Employment Contracts', 'Severance Package Negotiations', 'Labor & Employment Audits', 'Discrimination & Harassment Claims', 'Non-Compete Agreements']
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    icon: 'Lightbulb',
    shortDescription: 'Protecting your proprietary innovations, trademarks, copyrights, and trade secrets.',
    longDescription: 'Your intellectual capital is your most valuable differentiator. We register, manage, and defend patents, trademarks, copyrights, and proprietary trade secrets globally. We also negotiate technology licensing deals and litigate infringement claims to secure your market advantage.',
    keyServices: ['Trademark Registration & Defense', 'Copyright Filing & Protection', 'IP Licensing & Transactions', 'Trade Secret Counseling', 'IP Infringement Litigation']
  }
];

export const principalAttorney: Attorney = {
  name: 'Bih Emmaculate',
  position: 'Managing Partner & Principal Advocate',
  bio: 'Barrister Bih Emmaculate is a dedicated Cameroonian lawyer with a passion for delivering practical, client-focused legal solutions. She provides legal guidance in areas including property law, civil litigation, family law, contract drafting, and legal advisory services. Known for her professionalism, integrity, and attention to detail, she is committed to protecting the rights and interests of individuals, families, and businesses.',
  longBio: '',
  email: 'b.emmaculate@cillawyers.com',
  linkedin: 'https://linkedin.com/in/bih-emmaculate-associates',
  phone: '+237 670 123 456', // Cameroonian country code and office number
  images: {
    blueSuit: '/input_file_1.png',      // Main professional profile card
    greyThinking: '/input_file_2.png',  // Thinking advisory pose
    greyCrossed: '/input_file_6.png'    // Bold arms crossed pose
  },
  education: [
    'Master of Laws (LL.M.) in Commercial & Corporate Law',
    'Barrister-at-Law (B.L.)',
    'Bachelor of Laws (LL.B., Hons.)'
  ],
  admissions: [
    'Admitted to the Cameroon Bar Association',
    'Licensed Corporate Consultant & Advisor',
    'Chartered Arbitrator and Conflict Mediator'
  ],
  memberships: [
    'Member, Cameroon Bar Association',
    'International Bar Association (IBA) - Corporate and M&A Law Committee',
    'Fellow, Chartered Institute of Arbitrators (CIArb)'
  ]
};

export const heroSlides: HeroSlide[] = [
  {
    id: 'slide-1',
    image: '/input_file_5.png',
    title: 'Your Goals Are Our Absolute Priority',
    subtitle: 'Our mission is to protect your interests, resolve your legal challenges efficiently, and help you move forward with confidence.'
  },
  {
    id: 'slide-2',
    image: '/input_file_4.png',
    title: 'Cameroon Liaison office and Corporate Advisory',
    subtitle: 'Our mission is to protect your interests, resolve your legal challenges efficiently, and help you move forward with confidence.'
  },
  {
    id: 'slide-3',
    image: '/input_file_5.png',
    title: 'Tailored Legal Problem Solving',
    subtitle: 'Our mission is to protect your interests, resolve your legal challenges efficiently, and help you move forward with confidence.'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Chief Amadi Ezenwa',
    role: 'CEO & Managing Director',
    company: 'Capital Investments West Africa',
    content: 'The debt recovery services provided by Bih Emmaculate & Associates are outstanding. They recovered assets we had written off, handling the entire legal process with utmost confidentiality and unmatched precision.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 't2',
    name: 'Dr. Helen Ndikum',
    role: 'Co-Founder',
    company: 'Apex Healthcare & Logistics',
    content: 'They restructured our entire corporate incorporation, filings, and shareholder resolutions. Their legal problem solving and proactive advisory prevented a catastrophic partnership dispute. Absolute professionals.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 't3',
    name: 'Alhaji Bashir Dantata',
    role: 'Executive Vice President',
    company: 'Sahara Property Developers',
    content: 'We contracted their facility management and real estate advisory division for our commercial high-rises. Exceptional contract diligence, strict legal compliance, and superb responsiveness.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 't4',
    name: 'Mme. Claire Biya',
    role: 'Legal Director',
    company: 'Central Africa Trade Network',
    content: 'Their team was stellar in civil litigation defense. They spent weeks researching local regulatory nuances and delivered an airtight appellate presentation. The gold standard of advocates.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  }
];

export const blogArticles: BlogArticle[] = [
  {
    id: 'art-1',
    title: 'Navigating Regulatory Filing Compliance in Modern Business',
    excerpt: 'A comprehensive guide on post-incorporation amendments, annual reports, and preventing severe government compliance penalties.',
    content: 'In today’s volatile regulatory environment, keeping corporate structures aligned with local laws is paramount. This paper details the key steps every legal director must take, focusing on corporate governance, post-incorporation amendments, Securities and Exchange disclosures, and annual statutory report deadlines to insulate their enterprise from regulatory litigation.',
    date: 'June 28, 2026',
    readTime: '6 min read',
    category: 'Corporate Law',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'art-2',
    title: 'Pre-emptive Commercial Debt Recovery Strategies',
    excerpt: 'Best legal practices for structuring commercial agreements, securing collateral, and executing rapid asset recoveries.',
    content: 'Unpaid receivables can cripple enterprise cash flow. We discuss strategic contractual provisions, such as arbitration clauses, demand letter protocols, and preliminary injunction filings. Learn how pre-emptive security clauses and asset tracking turn default situations into efficient debt collections.',
    date: 'May 14, 2026',
    readTime: '8 min read',
    category: 'Litigation',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'art-3',
    title: 'The Future of Real Estate Facility Management Law',
    excerpt: 'Analyzing lease covenants, landlord-tenant liability, and luxury facility dispute resolutions.',
    content: 'As commercial real estate developments evolve, the legal frameworks governing property operations grow increasingly complex. This article explores key liability mitigation paths for property owners, addressing facility maintenance obligations, zoning ordinances, and structured mediation clauses for commercial tenants.',
    date: 'April 09, 2026',
    readTime: '5 min read',
    category: 'Real Estate',
    image: 'https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&q=80&w=600'
  }
];

export const faqs: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do you charge for debt recovery services and corporate litigation?',
    answer: 'We tailor our fee structures based on the complexity, scale, and nature of each assignment. For debt recovery services, we offer structured commission-based fees, hourly billing, or performance incentive retainers. During your initial consultation, we discuss transparent, granular estimates and write an explicit legal engagement letter with no hidden costs.'
  },
  {
    id: 'faq-2',
    question: 'Can you assist with international corporate incorporations and filings?',
    answer: 'Yes. Our corporate legal advisory team coordinates high-profile formations, foreign-direct investment compliance, and cross-border partnerships. We are fully equipped to guide you through both local requirements and international corporate registrations, as well as complex post-incorporation filings.'
  },
  {
    id: 'faq-3',
    question: 'What is the "One Call, That\'s All" response protocol?',
    answer: 'It is our commitment to prompt, decisive legal care. When clients experience a high-stakes legal emergency—such as regulatory raids, sudden contractual defaults, or dynamic property liability issues—one call mobilizes our team immediately. We provide responsive, round-the-clock advisory services to protect your assets and establish immediate legal boundaries.'
  },
  {
    id: 'faq-4',
    question: 'How do you handle confidentiality and sensitive corporate conflicts?',
    answer: 'Confidentiality is the cornerstone of our firm. Every team member operates under the highest standards of the attorney-client privilege. We leverage secure, enterprise-grade cloud communication portals, implement strict NDA architectures, and isolate case folders to guarantee your sensitive files, strategies, and identities remain completely safe.'
  },
  {
    id: 'faq-5',
    question: 'What are the main benefits of hiring a dedicated Property/Facility Management legal team?',
    answer: 'Legal oversights in property management can trigger massive financial and criminal liabilities (e.g. structural codes, zoning violations, unsafe workspaces). Our property legal experts draft airtight lease covenants, optimize supplier agreements, and resolve commercial tenant disputes proactively, converting property management into a reliable, compliant revenue generator.'
  }
];

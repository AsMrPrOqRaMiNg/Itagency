import { ServiceItem, PortfolioItem, ProcessStep, PricingPlan, Testimonial } from './types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Professional web solutions with modern technologies and responsive designs.',
    iconName: 'Code2',
    category: 'Engineering',
    features: ['Custom Web Applications', 'React & Next.js Architecture', 'High-speed Performance', 'SEO-Ready Structure'],
    deliverables: 'Full-stack enterprise application, source code, CI/CD pipeline, and 12-month warranty.'
  },
  {
    id: 'mobile-app',
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications for iOS and Android.',
    iconName: 'Smartphone',
    category: 'Mobile',
    features: ['iOS & Android Native', 'React Native & Flutter', 'Offline Capabilities', 'Biometric & Push Notifications'],
    deliverables: 'App Store & Google Play published apps, design system, and backend APIs.'
  },
  {
    id: 'cloud-solutions',
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and deployment solutions for your business.',
    iconName: 'Cloud',
    category: 'DevOps & Infra',
    features: ['AWS & GCP Cloud Architecture', 'Kubernetes & Docker', 'Auto-scaling & Load Balancing', 'Disaster Recovery'],
    deliverables: 'Secure cloud environment, Terraform IAC scripts, and 99.99% SLA setup.'
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Strategic digital marketing campaigns to boost your online presence.',
    iconName: 'TrendingUp',
    category: 'Growth',
    features: ['Targeted SEO Strategies', 'Google Ads & PPC Campaigns', 'Content Marketing', 'Conversion Optimization'],
    deliverables: 'Monthly ROI reports, keyword domination roadmap, and marketing automation.'
  },
  {
    id: 'ui-ux',
    title: 'UX/UI Design',
    description: 'User-centered design experiences that engage and convert your audience.',
    iconName: 'PenTool',
    category: 'Design',
    features: ['User Journey Mapping', 'Figma Interactive Prototypes', 'Design Systems & Tokens', 'Usability Testing'],
    deliverables: 'Complete Figma design kit, component library, and micro-interaction specs.'
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description: 'Transform your data into actionable insights for better business decisions.',
    iconName: 'Database',
    category: 'Intelligence',
    features: ['Real-time BI Dashboards', 'Predictive Modeling', 'Data Pipelines & ETL', 'Customer Behavioral Insights'],
    deliverables: 'Automated executive dashboards, data warehouse sync, and ML insights.'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: '1. WE INVESTIGATE AND PLAN',
    subtitle: 'Discovery & Architecture',
    description: 'We analyze your requirements and create a comprehensive strategy tailored to your business goals.',
    iconName: 'Code',
    deliverables: ['Technical Specification', 'User Flow Diagrams', 'Project Timeline & Milestones']
  },
  {
    number: 2,
    title: '2. WE CO-CREATE AND DEVELOP',
    subtitle: 'Agile Engineering',
    description: 'Working together to build innovative solutions using cutting-edge technologies and best practices.',
    iconName: 'Monitor',
    deliverables: ['Weekly Sprint Demos', 'Clean Modular Codebase', 'Automated Unit Tests']
  },
  {
    number: 3,
    title: '3. WE TEST AND OPTIMIZE',
    subtitle: 'Quality Assurance & Speed',
    description: 'Rigorous end-to-end testing, security audits, and speed optimization for peak reliability.',
    iconName: 'ShieldCheck',
    deliverables: ['Security Audit Report', 'Load & Stress Testing', 'Cross-browser Validation']
  },
  {
    number: 4,
    title: '4. WE DELIVER AND LAUNCH',
    subtitle: 'Seamless Rollout',
    description: 'We deploy your solution with thorough testing and seamless implementation.',
    iconName: 'Handshake',
    deliverables: ['Zero-Downtime Deployment', 'Staff Training & Docs', '24/7 Post-Launch Monitoring']
  }
];

export const PORTFOLIO_PROJECTS: PortfolioItem[] = [
  {
    id: 'ecommerce-platform',
    title: 'E-commerce Platform',
    category: 'Web Development',
    categoryLabel: 'WEB DEVELOPMENT',
    image: '/src/assets/images/portfolio_ecommerce_1787988564876.jpg',
    description: 'High-volume international fashion marketplace with AI-driven personalization, sub-second search, and real-time inventory management.',
    client: 'Nordic Retail Group',
    year: '2024',
    tags: ['React', 'Node.js', 'Tailwind', 'Stripe', 'Redis'],
    metrics: '+184% Conversion Rate & 3.2M Monthly Users'
  },
  {
    id: 'fitness-tracking-app',
    title: 'Fitness Tracking App',
    category: 'Mobile Apps',
    categoryLabel: 'MOBILE APPS',
    image: '/src/assets/images/portfolio_fitness_1787988588014.jpg',
    description: 'Next-gen biometric fitness tracker integrating Apple Watch & WearOS with real-time audio coaching and generative workout plans.',
    client: 'PulseFit Technologies',
    year: '2024',
    tags: ['React Native', 'Swift', 'HealthKit', 'WebSockets'],
    metrics: '4.9 App Store Rating with 850k+ Active Subscribers'
  },
  {
    id: 'banking-dashboard',
    title: 'Banking Dashboard',
    category: 'UI/UX Design',
    categoryLabel: 'UI/UX DESIGN',
    image: '/src/assets/images/portfolio_banking_1787988603003.jpg',
    description: 'Institutional fintech portal for treasury operations, multi-currency cash flow forecasting, and automated compliance auditing.',
    client: 'Vanguard Global Bank',
    year: '2024',
    tags: ['Figma', 'Design System', 'Micro-frontends', 'D3.js'],
    metrics: 'Reduced Transaction Time by 62%'
  },
  {
    id: 'cyber-security-ai',
    title: 'Cybersecurity Threat Hunter',
    category: 'Web Development',
    categoryLabel: 'WEB DEVELOPMENT',
    image: '/src/assets/images/tech_developer_1787988540955.jpg',
    description: 'Autonomous threat detection suite processing 50,000 events/sec with live holographic incident response visualization.',
    client: 'Aegis Defense Network',
    year: '2024',
    tags: ['Python', 'React', 'Go', 'Kubernetes', 'ElasticSearch'],
    metrics: '99.98% Zero-Day Attack Interception'
  },
  {
    id: 'vr-immersive-training',
    title: 'Spatial VR Training Platform',
    category: 'Branding',
    categoryLabel: 'BRANDING & 3D',
    image: '/src/assets/images/vr_headset_process_1787988553330.jpg',
    description: 'Full brand identity, 3D world building, and spatial user experience for medical robotics simulation in Meta Quest 3.',
    client: 'NeuroSim Systems',
    year: '2024',
    tags: ['Unity', 'Brand Identity', '3D Motion', 'WebXR'],
    metrics: '40% Decrease in Surgical Training Errors'
  },
  {
    id: 'cloud-infrastructure-hub',
    title: 'Enterprise Cloud Grid',
    category: 'Mobile Apps',
    categoryLabel: 'MOBILE & CLOUD',
    image: '/src/assets/images/cyber_hand_hero_1787988525708.jpg',
    description: 'Unified mobile operations command center managing hybrid cloud clusters across AWS, Google Cloud, and Azure.',
    client: 'Apex Multi-Cloud Corp',
    year: '2024',
    tags: ['Flutter', 'AWS Lambda', 'GraphQL', 'Terraform'],
    metrics: '$1.4M Annual Server Cost Reduction'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'Perfect for small businesses and startups',
    monthlyPrice: 37,
    originalPrice: 50,
    features: [
      { text: 'Up to 5 Pages Website', included: true },
      { text: 'Mobile Responsive Design', included: true },
      { text: 'Basic SEO Optimization', included: true },
      { text: 'Contact Form Integration', included: true },
      { text: '1 Month Free Support', included: true },
      { text: 'SSL Certificate', included: true },
      { text: 'E-commerce Functionality', included: false },
      { text: 'Advanced Analytics', included: false }
    ]
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'Ideal for growing businesses',
    monthlyPrice: 57,
    originalPrice: 70,
    isPopular: true,
    features: [
      { text: 'Up to 15 Pages Website', included: true },
      { text: 'Mobile Responsive Design', included: true },
      { text: 'Advanced SEO & Speed Boost', included: true },
      { text: 'Contact & Lead Capture Form', included: true },
      { text: '6 Months Free Priority Support', included: true },
      { text: 'SSL & Security Shield', included: true },
      { text: 'E-commerce Functionality (Up to 500 items)', included: true },
      { text: 'Advanced Analytics Dashboard', included: true }
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'For large-scale businesses',
    monthlyPrice: 77,
    originalPrice: 100,
    features: [
      { text: 'Unlimited Custom Pages', included: true },
      { text: 'Mobile & PWA Application', included: true },
      { text: 'Enterprise SEO & AI Content Engine', included: true },
      { text: 'Custom CRM & API Integration', included: true },
      { text: '24/7 Dedicated Support & SLA', included: true },
      { text: 'Enterprise Grade SSL & DDoS Shield', included: true },
      { text: 'Full E-commerce & Multi-Vendor Setup', included: true },
      { text: 'Custom AI Insights & Predictive BI', included: true }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'ITAgency completely transformed our digital presence. The team delivered a blazing fast web application that doubled our customer conversions within the first month. Their attention to detail and animations are unmatched!',
    author: 'Amanda Thompson',
    role: 'Operations Manager',
    company: 'Apex Innovations',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    rating: 5
  },
  {
    id: 't2',
    quote: 'Working with ITAgency felt like having an elite silicon valley tech division in-house. From initial architecture to deployment, their engineering execution was flawless. Highly recommended for any serious tech project.',
    author: 'Adrien Jacob',
    role: 'CEO & Founder',
    company: 'FinVibe Technologies',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    rating: 5
  },
  {
    id: 't3',
    quote: 'The UX/UI design system and interactive micro-animations created by ITAgency set a brand new benchmark in our industry. Our users constantly praise how intuitive and visually stunning the app feels.',
    author: 'Diana Taylor',
    role: 'Lead Graphic Designer',
    company: 'PixelCraft Studio',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    rating: 5
  }
];

export const STATS = [
  {
    id: 'projects',
    value: 3785,
    suffix: '+',
    label: 'Successful Projects',
    icon: 'Lightbulb'
  },
  {
    id: 'clients',
    value: 9800,
    suffix: '+',
    label: 'Satisfied Clients',
    icon: 'Handshake'
  },
  {
    id: 'tickets',
    value: 1052,
    suffix: '+',
    label: 'Support Tickets Resolved',
    icon: 'MessageSquare'
  }
];

export const CLIENT_LOGOS = [
  { name: 'NEXUS TECH', shape: 'polygon' },
  { name: 'AURORA LABS', shape: 'circle' },
  { name: 'CYBER CORE', shape: 'cube' },
  { name: 'SYNAPSE AI', shape: 'diamond' },
  { name: 'QUANTUM OS', shape: 'orbit' },
  { name: 'VORTEX DIGITAL', shape: 'spiral' }
];

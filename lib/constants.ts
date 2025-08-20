import { Service, Testimonial, FAQ, Benefit, CompanyInfo, NavigationItem } from "@/types";

export const COMPANY_INFO: CompanyInfo = {
  name: "Scale X Ventures",
  tagline: "Driving your business with strategic and innovative solutions",
  description: "We specialize in empowering small and medium-sized businesses with comprehensive solutions that drive growth, efficiency, and strategic success.",
  email: "hello@scalexventures.com",
  phone: "+1 (555) 123-4567",
  address: "123 Business Ave, Suite 100, City, State 12345",
  socialLinks: {
    linkedin: "https://www.linkedin.com/company/scale-x-ventures/",
    twitter: "https://www.linkedin.com/company/scale-x-ventures/",
  }
};

export const NAVIGATION: NavigationItem[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Benefits", href: "#benefits" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: Service[] = [
  {
    id: "accounting-payroll",
    title: "Accounting & Payroll",
    description: "Comprehensive financial management and payroll processing solutions to keep your business compliant and financially healthy.",
    icon: "calculator",
    features: [
      "Full-service bookkeeping",
      "Automated payroll processing",
      "Tax preparation and filing",
      "Financial reporting and analysis",
      "Compliance management"
    ],
    benefits: [
      "Reduce operational costs by up to 40%",
      "Ensure 100% compliance with regulations",
      "Free up time to focus on core business"
    ]
  },
  {
    id: "procurement",
    title: "Procurement Management",
    description: "Streamline your supply chain and optimize procurement processes for better cost control and vendor relationships.",
    icon: "shopping-cart",
    features: [
      "Vendor sourcing and evaluation",
      "Contract negotiation",
      "Purchase order management",
      "Inventory optimization",
      "Supplier relationship management"
    ],
    benefits: [
      "Cut procurement costs by 15-25%",
      "Improve supplier quality and reliability",
      "Reduce procurement cycle time"
    ]
  },
  {
    id: "technology",
    title: "Strategic Technology",
    description: "Leverage cutting-edge technology solutions to modernize your operations and gain competitive advantages.",
    icon: "laptop",
    features: [
      "Digital transformation strategy",
      "Cloud migration and management",
      "Business process automation",
      "Data analytics and insights",
      "Cybersecurity solutions"
    ],
    benefits: [
      "Increase operational efficiency by 30%",
      "Enhance data-driven decision making",
      "Improve customer experience"
    ]
  },
  {
    id: "operations-strategy",
    title: "Operations & Strategy (GEFCO)",
    description: "Optimize your business operations with our proven GEFCO methodology for sustainable growth and efficiency.",
    icon: "trending-up",
    features: [
      "Business process optimization",
      "Strategic planning and execution",
      "Performance measurement",
      "Change management",
      "Continuous improvement programs"
    ],
    benefits: [
      "Boost productivity by 25-35%",
      "Accelerate time-to-market",
      "Build scalable operations"
    ]
  }
];

export const BENEFITS: Benefit[] = [
  {
    id: "expertise",
    title: "Industry Expertise",
    description: "Our team brings decades of combined experience across multiple industries and business functions.",
    icon: "award"
  },
  {
    id: "customization",
    title: "Tailored Solutions",
    description: "Every solution is customized to fit your unique business needs and growth objectives.",
    icon: "settings"
  },
  {
    id: "results",
    title: "Proven Results",
    description: "Track record of delivering measurable results and ROI for our clients.",
    icon: "target"
  },
  {
    id: "support",
    title: "24/7 Support",
    description: "Round-the-clock support to ensure your business operations run smoothly.",
    icon: "headphones"
  },
  {
    id: "scalability",
    title: "Scalable Growth",
    description: "Solutions that grow with your business, from startup to enterprise level.",
    icon: "trending-up"
  },
  {
    id: "innovation",
    title: "Innovation Focus",
    description: "Stay ahead of the competition with our innovative approaches and latest technologies.",
    icon: "lightbulb"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    company: "TechStart Solutions",
    position: "CEO",
    content: "ScaleX Ventures transformed our operations completely. Their strategic approach helped us reduce costs by 35% while improving efficiency across all departments.",
    rating: 5
  },
  {
    id: "2",
    name: "Michael Chen",
    company: "GrowthCorp Industries",
    position: "CFO",
    content: "The accounting and payroll services are exceptional. We've saved countless hours and eliminated compliance worries. Highly recommended!",
    rating: 5
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    company: "Innovation Labs",
    position: "Operations Director",
    content: "Their procurement management solution cut our supply chain costs by 22% and improved vendor relationships significantly.",
    rating: 5
  }
];

export const FAQS: FAQ[] = [
  {
    id: "1",
    question: "What makes ScaleX Ventures different from other consulting firms?",
    answer: "We specialize exclusively in small and medium-sized businesses, offering tailored solutions rather than one-size-fits-all approaches. Our GEFCO methodology and proven track record set us apart."
  },
  {
    id: "2",
    question: "How quickly can we see results from your services?",
    answer: "Most clients see initial improvements within 30-60 days, with significant measurable results typically achieved within 3-6 months, depending on the scope of engagement."
  },
  {
    id: "3",
    question: "Do you work with businesses in specific industries?",
    answer: "We work across various industries including technology, manufacturing, retail, healthcare, and professional services. Our solutions are adaptable to different business models."
  },
  {
    id: "4",
    question: "What is the GEFCO methodology?",
    answer: "GEFCO (Growth, Efficiency, Focus, Compliance, Optimization) is our proprietary framework that systematically addresses key business areas to drive sustainable growth and operational excellence."
  },
  {
    id: "5",
    question: "How do you ensure data security and confidentiality?",
    answer: "We implement enterprise-grade security measures including encryption, secure access controls, regular audits, and strict confidentiality agreements to protect your sensitive business information."
  },
  {
    id: "6",
    question: "What is your pricing model?",
    answer: "We offer flexible pricing models including project-based, retainer, and performance-based options. Each engagement is customized based on your specific needs and budget."
  }
];
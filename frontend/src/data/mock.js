// Mock data for Arcanext platform

export const features = [
  {
    id: 1,
    title: "AI-Powered Code Review",
    description: "Intelligent code analysis with automated suggestions and security vulnerability detection.",
    icon: "Shield"
  },
  {
    id: 2,
    title: "Real-time Collaboration",
    description: "Work together seamlessly with live editing, comments, and integrated communication.",
    icon: "Users"
  },
  {
    id: 3,
    title: "Advanced Security",
    description: "Enterprise-grade security with encrypted repositories and compliance monitoring.",
    icon: "Lock"
  },
  {
    id: 4,
    title: "CI/CD Pipeline",
    description: "Automated testing and deployment workflows with zero-downtime releases.",
    icon: "Zap"
  },
  {
    id: 5,
    title: "Code Analytics",
    description: "Deep insights into code quality, performance metrics, and team productivity.",
    icon: "BarChart3"
  },
  {
    id: 6,
    title: "Cloud Integration",
    description: "Seamless integration with major cloud providers and development tools.",
    icon: "Cloud"
  }
];

export const aiFeatures = [
  {
    id: 1,
    title: "Code Completion",
    description: "AI-powered code suggestions that understand your project context and coding style.",
    tags: ["AI", "Productivity"]
  },
  {
    id: 2,
    title: "Bug Detection",
    description: "Automatically identify potential bugs and security vulnerabilities before deployment.",
    tags: ["Security", "AI"]
  },
  {
    id: 3,
    title: "Documentation Generator",
    description: "Generate comprehensive documentation from your codebase with natural language.",
    tags: ["Documentation", "AI"]
  },
  {
    id: 4,
    title: "Test Generation",
    description: "Automatically create unit tests based on your code structure and logic.",
    tags: ["Testing", "Automation"]
  }
];

export const pricingPlans = [
  {
    id: 1,
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for individual developers and small projects",
    features: [
      "Unlimited public repositories",
      "2 GB storage",
      "Basic code review",
      "Community support",
      "500 CI/CD minutes/month"
    ],
    popular: false
  },
  {
    id: 2,
    name: "Pro",
    price: "$12",
    period: "per user/month",
    description: "For professional developers and small teams",
    features: [
      "Unlimited private repositories",
      "10 GB storage",
      "AI-powered code review",
      "Priority support",
      "3000 CI/CD minutes/month",
      "Advanced security scanning",
      "Code analytics dashboard"
    ],
    popular: true
  },
  {
    id: 3,
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    description: "For large organizations with advanced needs",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "Dedicated support team",
      "Unlimited CI/CD minutes",
      "SAML SSO",
      "Advanced compliance tools",
      "Custom integrations",
      "SLA guarantee"
    ],
    popular: false
  }
];

export const addons = [
  {
    id: 1,
    name: "Advanced Security",
    price: "$5",
    period: "per user/month",
    description: "Enhanced security scanning and vulnerability management",
    features: ["Dependency scanning", "Secret detection", "Compliance reporting"]
  },
  {
    id: 2,
    name: "Code Insights Pro",
    price: "$8",
    period: "per user/month",
    description: "Advanced analytics and code quality metrics",
    features: ["Quality trends", "Performance metrics", "Team analytics"]
  },
  {
    id: 3,
    name: "AI Copilot",
    price: "$15",
    period: "per user/month",
    description: "AI-powered coding assistant and automation",
    features: ["Code generation", "Test automation", "Documentation AI"]
  },
  {
    id: 4,
    name: "Premium Support",
    price: "$20",
    period: "per user/month",
    description: "24/7 dedicated support with priority response",
    features: ["24/7 support", "1-hour response", "Dedicated team"]
  }
];

export const testimonials = [
  {
    id: 1,
    company: "TechCorp",
    logo: "https://images.unsplash.com/photo-1549924231-f129b911e442?w=100&h=100&fit=crop",
    quote: "Arcanext has transformed how our team collaborates. The AI-powered features save us hours every day.",
    author: "Sarah Chen",
    role: "CTO",
    category: "Enterprise"
  },
  {
    id: 2,
    company: "DevStudio",
    logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop",
    quote: "The code review automation is incredible. We catch bugs before they reach production, every single time.",
    author: "Marcus Rodriguez",
    role: "Lead Developer",
    category: "Startup"
  },
  {
    id: 3,
    company: "InnovateLabs",
    logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop",
    quote: "Security is paramount for us. Arcanext's advanced security features give us peace of mind.",
    author: "Emily Watson",
    role: "Security Lead",
    category: "Enterprise"
  },
  {
    id: 4,
    company: "CodeCraft",
    logo: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=100&h=100&fit=crop",
    quote: "Best development platform we've used. The CI/CD pipeline is seamless and incredibly fast.",
    author: "Alex Turner",
    role: "DevOps Engineer",
    category: "Startup"
  },
  {
    id: 5,
    company: "DataFlow Inc",
    logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop",
    quote: "The analytics dashboard helps us track code quality and team productivity like never before.",
    author: "James Park",
    role: "Engineering Manager",
    category: "Enterprise"
  },
  {
    id: 6,
    company: "StartupX",
    logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop",
    quote: "Affordable pricing with enterprise features. Perfect for growing startups like ours.",
    author: "Lisa Anderson",
    role: "Founder",
    category: "Startup"
  }
];

export const footerLinks = {
  product: [
    { name: "Features", href: "#features" },
    { name: "Security", href: "#security" },
    { name: "Enterprise", href: "#enterprise" },
    { name: "Pricing", href: "#pricing" },
    { name: "Changelog", href: "#changelog" }
  ],
  platform: [
    { name: "Developer API", href: "#api" },
    { name: "Integrations", href: "#integrations" },
    { name: "Marketplace", href: "#marketplace" },
    { name: "CLI", href: "#cli" },
    { name: "Mobile", href: "#mobile" }
  ],
  support: [
    { name: "Documentation", href: "#docs" },
    { name: "Community", href: "#community" },
    { name: "Contact", href: "#contact" },
    { name: "Status", href: "#status" },
    { name: "Blog", href: "#blog" }
  ],
  company: [
    { name: "About", href: "#about" },
    { name: "Careers", href: "#careers" },
    { name: "Press", href: "#press" },
    { name: "Partners", href: "#partners" },
    { name: "Legal", href: "#legal" }
  ]
};

export const stats = [
  { label: "Developers", value: "100M+" },
  { label: "Organizations", value: "5M+" },
  { label: "Repositories", value: "500M+" },
  { label: "Countries", value: "195" }
];
export const portfolioData = {
  hero: {
    name: "Hatman",
    title: "Senior Software Developer",
    tagline: "Turning legacy banking systems into microservice powerhouses.",
    bio: "8+ years of experience building robust banking applications with modern architecture patterns."
  },
  
  techStack: [
    { name: "Java", level: 95, icon: "☕" },
    { name: "Spring Boot", level: 90, icon: "🚀" },
    { name: "Microservices", level: 88, icon: "🏗️" },
    { name: "Apache Kafka", level: 85, icon: "⚡" },
    { name: "Docker", level: 82, icon: "🐳" },
    { name: "AWS", level: 80, icon: "☁️" },
    { name: "PostgreSQL", level: 85, icon: "🗄️" },
    { name: "Redis", level: 78, icon: "📊" },
  ],
  
  experience: [
    {
      id: 1,
      company: "MegaBank Solutions",
      role: "Senior Software Developer",
      period: "2021 - Present",
      description: "Led the transformation of monolithic banking systems into scalable microservices architecture, handling 10M+ transactions daily.",
      achievements: [
        "Reduced system downtime by 85%",
        "Improved transaction processing speed by 200%",
        "Led team of 6 developers"
      ],
      tech: ["Java", "Spring Boot", "Kafka", "AWS", "Docker"]
    },
    {
      id: 2,
      company: "FinTech Innovations",
      role: "Backend Developer",
      period: "2019 - 2021",
      description: "Developed high-performance payment processing systems and real-time fraud detection algorithms.",
      achievements: [
        "Built fraud detection system with 99.7% accuracy",
        "Processed $50M+ in transactions",
        "Optimized database queries by 150%"
      ],
      tech: ["Java", "Spring", "PostgreSQL", "Redis"]
    },
    {
      id: 3,
      company: "Digital Banking Corp",
      role: "Software Developer",
      period: "2017 - 2019",
      description: "Built core banking modules and integrated third-party financial services APIs.",
      achievements: [
        "Developed 15+ banking microservices",
        "Integrated 20+ external APIs",
        "Mentored 3 junior developers"
      ],
      tech: ["Java", "Spring Boot", "MySQL", "REST APIs"]
    }
  ],
  
  projects: [
    {
      id: 1,
      title: "BankFlow Pro",
      description: "A comprehensive microservices-based banking platform that handles core banking operations including account management, transactions, and reporting.",
      longDescription: "BankFlow Pro is a complete reimagining of traditional banking systems. Built from the ground up using microservices architecture, it can handle millions of transactions per day while maintaining 99.99% uptime. The system features real-time fraud detection, automated compliance reporting, and seamless integration with third-party financial services.",
      tech: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Docker", "AWS"],
      image: "https://images.pexels.com/photos/3182834/pexels-photo-3182834.jpeg?auto=compress&cs=tinysrgb&w=800",
      github: "https://github.com/whotfishatman/bankflow-pro",
      demo: "#",
      features: [
        "Real-time transaction processing",
        "Fraud detection with ML",
        "Microservices architecture",
        "Auto-scaling infrastructure"
      ]
    },
    {
      id: 2,
      title: "PaymentStream",
      description: "High-throughput payment processing system built with Apache Kafka for real-time transaction streaming and processing.",
      longDescription: "PaymentStream processes over 100,000 payments per minute using event-driven architecture. The system ensures transaction consistency across multiple services while providing real-time analytics and monitoring capabilities.",
      tech: ["Java", "Kafka", "Spring Boot", "Redis", "Docker"],
      image: "https://images.pexels.com/photos/3182836/pexels-photo-3182836.jpeg?auto=compress&cs=tinysrgb&w=800",
      github: "https://github.com/whotfishatman/paymentstream",
      demo: "#",
      features: [
        "Event-driven architecture",
        "Real-time analytics",
        "Distributed transaction handling",
        "High availability design"
      ]
    },
    {
      id: 3,
      title: "CloudBank Infrastructure",
      description: "Complete AWS-based infrastructure for banking applications with auto-scaling, monitoring, and disaster recovery.",
      longDescription: "A production-ready cloud infrastructure solution that provides the foundation for modern banking applications. Features include automated deployments, comprehensive monitoring, and multi-region disaster recovery.",
      tech: ["AWS", "Docker", "Kubernetes", "Terraform", "Monitoring"],
      image: "https://images.pexels.com/photos/3182837/pexels-photo-3182837.jpeg?auto=compress&cs=tinysrgb&w=800",
      github: "https://github.com/whotfishatman/cloudbank-infra",
      demo: "#",
      features: [
        "Auto-scaling groups",
        "Multi-region deployment",
        "Comprehensive monitoring",
        "Disaster recovery"
      ]
    },
    {
      id: 4,
      title: "SecureAPI Gateway",
      description: "Enterprise-grade API gateway with advanced security features, rate limiting, and comprehensive analytics for banking APIs.",
      longDescription: "SecureAPI Gateway provides a robust, secure entry point for all banking services. It includes advanced features like OAuth2 integration, rate limiting, request/response transformation, and detailed analytics.",
      tech: ["Java", "Spring Gateway", "OAuth2", "JWT", "Redis"],
      image: "https://images.pexels.com/photos/3182840/pexels-photo-3182840.jpeg?auto=compress&cs=tinysrgb&w=800",
      github: "https://github.com/whotfishatman/secure-gateway",
      demo: "#",
      features: [
        "OAuth2 & JWT security",
        "Rate limiting & throttling",
        "Request transformation",
        "Analytics dashboard"
      ]
    }
  ],
  
  about: {
    bio: [
      "I'm Hatman, a passionate Senior Software Developer with over 8 years of experience specializing in banking and financial technology. My journey in software development has been driven by a fascination with building systems that can handle massive scale while maintaining the reliability and security that financial institutions demand.",
      "Throughout my career, I've led the transformation of legacy monolithic systems into modern, scalable microservices architectures. I believe in the power of clean code, robust testing, and continuous improvement. When I'm not architecting the next big banking solution, you'll find me contributing to open source projects or writing about software engineering best practices.",
      "My expertise spans the entire backend development stack, from designing distributed systems to optimizing database performance. I'm particularly passionate about event-driven architectures and the role they play in building resilient, real-time financial systems."
    ],
    skills: {
      "Backend Development": ["Java", "Spring Boot", "Spring Cloud", "Microservices"],
      "Databases": ["PostgreSQL", "MySQL", "Redis", "MongoDB"],
      "Messaging": ["Apache Kafka", "RabbitMQ", "AWS SQS"],
      "Cloud & DevOps": ["AWS", "Docker", "Kubernetes", "Jenkins"],
      "Architecture": ["Microservices", "Event-Driven", "Domain-Driven Design", "CQRS"]
    }
  },
  
  social: {
    github: "https://github.com/whotfishatman",
    twitter: "https://x.com/WhoTFIsHatman",
    medium: "https://medium.com/@whotfishatman",
    buymeacoffee: "https://buymeacoffee.com/whotfishatman"
  }
};
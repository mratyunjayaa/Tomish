import {
  Brain,
  Bot,
  Cog,
  Wifi,
  Shield,
  Microscope,
  Compass,
  BookOpen,
  Cpu,
  Sparkles,
  Award,
  TrendingUp,
  Landmark,
  AlertCircle,
  Rocket,
  Lightbulb
} from "lucide-react";

export const VISION_JOURNEY_STAGES = [
  {
    id: "access",
    step: "01",
    label: "ACCESS",
    title: "Breaking Geographic & Cost Barriers",
    icon: Compass,
    tagline: "Reaching Every Pin Code",
    summary:
      "Democratizing access so students in Tier-2, Tier-3, and rural communities receive identical, high-standard technology education as metropolitan hubs.",
    actionHighlight: "Affordable hardware kits & bilingual mentorship"
  },
  {
    id: "learn",
    step: "02",
    label: "LEARN",
    title: "Grasping Core Technological Principles",
    icon: BookOpen,
    tagline: "Concepts Made Intuitive",
    summary:
      "Transforming complex computing, electronics, and algorithms into engaging, intuitive, age-appropriate conceptual milestones.",
    actionHighlight: "NEP 2020 & experiential learning frameworks"
  },
  {
    id: "build",
    step: "03",
    label: "BUILD",
    title: "Tangible Hardware & Software Prototyping",
    icon: Cpu,
    tagline: "Minds-On, Hands-On",
    summary:
      "Moving beyond passive screen time. Students wire real sensors, solderless circuits, microcontrollers, and deploy code on physical hardware.",
    actionHighlight: "ESP32, Arduino & modular sensor kits"
  },
  {
    id: "innovate",
    step: "04",
    label: "INNOVATE",
    title: "Solving Local & Real-World Challenges",
    icon: Sparkles,
    tagline: "Community-Centric Engineering",
    summary:
      "Encouraging young innovators to architect solutions for smart agriculture, water management, home automation, and community safety.",
    actionHighlight: "Project-based problem solving"
  },
  {
    id: "skilled",
    step: "05",
    label: "BECOME SKILLED",
    title: "Mastering Industry-Relevant Capabilities",
    icon: Award,
    tagline: "Future-Ready Competencies",
    summary:
      "Developing foundational mastery in Python, embedded C, AI model literacy, IoT communication, and critical thinking.",
    actionHighlight: "Verified skills & portfolio building"
  },
  {
    id: "self-reliant",
    step: "06",
    label: "BECOME SELF-RELIANT",
    title: "Fostering Creative Autonomy & Confidence",
    icon: TrendingUp,
    tagline: "From Consumers to Creators",
    summary:
      "Instilling entrepreneurial mindset and problem-solving resilience so students confidently create digital and mechanical products independently.",
    actionHighlight: "Independent project execution"
  },
  {
    id: "contribute",
    step: "07",
    label: "CONTRIBUTE TO INDIA",
    title: "Fueling the Viksit Bharat 2047 Vision",
    icon: Landmark,
    tagline: "National Innovation Engine",
    summary:
      "Building a vast grassroots talent pipeline of engineers, researchers, and tech leaders driving India's indigenous technological self-reliance.",
    actionHighlight: "Powering India's tech future"
  }
];

export const IMPACT_DOMAINS = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    icon: Brain,
    category: "Intelligent Systems",
    shortDesc: "Demystifying machine learning, computer vision, and neural reasoning for curious young minds.",
    fullDesc:
      "TOMISH introduces students to the fundamentals of AI—from prompt engineering and image recognition to decision trees. Students learn to harness AI tools ethically, critically, and creatively rather than remaining passive consumers.",
    keyConcepts: ["Machine Learning Basics", "Computer Vision", "Natural Language Tools", "Ethical AI Principles"]
  },
  {
    id: "robotics",
    title: "Robotics & Kinematics",
    icon: Bot,
    category: "Intelligent Machines",
    shortDesc: "Connecting mechanics, motor drivers, and microcontroller brains through physical assembly.",
    fullDesc:
      "Students design, assemble, and program autonomous obstacle-avoiding bots, robotic arms, and line-following rovers. Hands-on interaction develops spatial reasoning, circuit understanding, and mechanical intuition.",
    keyConcepts: ["Actuators & Servos", "Kinematic Linkages", "Motor Drivers & Power", "Autonomous Navigation"]
  },
  {
    id: "automation",
    title: "Automation & Embedded Systems",
    icon: Cog,
    category: "Smart Workflows",
    shortDesc: "Teaching how sensors and closed-loop algorithms optimize real-world processes.",
    fullDesc:
      "From automated plant irrigation to smart streetlights, students discover how microcontrollers respond to sensor inputs to trigger physical actions automatically, understanding the industrial backbone of modern automation.",
    keyConcepts: ["Feedback Loops", "Relay Control Systems", "Industrial Logic", "Smart Resource Management"]
  },
  {
    id: "iot",
    title: "Internet of Things (IoT)",
    icon: Wifi,
    category: "Connected World",
    shortDesc: "Bridging microcontrollers, wireless networks, sensor arrays, and cloud telemetry.",
    fullDesc:
      "Learners connect dual-core Wi-Fi/Bluetooth boards (ESP32) to capture temperature, humidity, and motion data in real-time, visualizing telemetry on mobile dashboards and controlling remote appliances.",
    keyConcepts: ["Wi-Fi & Bluetooth Telemetry", "Cloud Dashboards", "MQTT / HTTP Protocols", "Remote Sensor Nodes"]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Awareness",
    icon: Shield,
    category: "Digital Safety",
    shortDesc: "Building strong defensive habits, privacy awareness, and secure digital hygiene.",
    fullDesc:
      "As young learners explore the digital frontier, TOMISH equips them with essential cybersecurity concepts: cryptographic basics, secure communications, phishing defense, password management, and respectful digital citizenship.",
    keyConcepts: ["Data Privacy Principles", "Encryption Fundamentals", "Network Defense Basics", "Safe Digital Hygiene"]
  },
  {
    id: "stem",
    title: "Integrated STEM Foundation",
    icon: Microscope,
    category: "Scientific Method",
    shortDesc: "Cultivating scientific inquiry, mathematical modeling, and systematic experimentation.",
    fullDesc:
      "Integrating Science, Technology, Engineering, and Mathematics through multidisciplinary challenges. Students formulate hypotheses, record empirical data, and iterate designs based on experimental outcomes.",
    keyConcepts: ["Empirical Testing", "Hypothesis & Measurement", "Mathematical Modeling", "Rapid Prototyping"]
  }
];

export const PROBLEM_SOLUTION_OUTCOME = [
  {
    id: "problem",
    title: "The Core Challenge",
    badge: "Limited Access",
    icon: AlertCircle,
    colorVariant: "rose",
    description:
      "Millions of promising students in rural, semi-urban, and non-metro areas lack access to hands-on technology labs, mentor guidance, and practical STEM kits, creating a widening digital divide.",
    bulletPoints: [
      "Theory-heavy schooling with minimal physical hardware access",
      "Expensive proprietary kits creating economic gatekeeping",
      "Geographic disparity in cutting-edge tech education"
    ]
  },
  {
    id: "solution",
    title: "The TOMISH Approach",
    badge: "Affordable & Practical",
    icon: Lightbulb,
    colorVariant: "primary",
    description:
      "We design low-cost, modular hardware kits, comprehensive school-aligned curriculum, and teacher empowerment bootcamps to make deep technology education scalable and inclusive.",
    bulletPoints: [
      "Cost-effective, reusable electronics & sensor architectures",
      "Bilingual, step-by-step interactive lesson pathways",
      "Turnkey school lab setup with ongoing mentor support"
    ]
  },
  {
    id: "outcome",
    title: "The Lasting Impact",
    badge: "Self-Reliant Innovators",
    icon: Rocket,
    colorVariant: "accent",
    description:
      "Empowered students who don't just consume digital content, but confidently invent, prototype, code, and solve genuine problems in their communities and nation.",
    bulletPoints: [
      "Confidence to experiment without fear of failure",
      "Portfolio of real working hardware & software projects",
      "Grassroots contribution to Viksit Bharat 2047"
    ]
  }
];

export const PROGRESSION_STEPS = [
  {
    step: 1,
    title: "Curiosity",
    phase: "Spark",
    desc: "Igniting the wonder of how things work",
    outcome: "Asking 'How does this work?' with genuine excitement",
    icon: Sparkles
  },
  {
    step: 2,
    title: "Knowledge",
    phase: "Foundation",
    desc: "Understanding foundational concepts",
    outcome: "Demystifying programming logic and circuit principles",
    icon: BookOpen
  },
  {
    step: 3,
    title: "Practical Skills",
    phase: "Exploration",
    desc: "Wiring circuits & writing real code",
    outcome: "Hands-on assembly of microcontrollers and sensors",
    icon: Cpu
  },
  {
    step: 4,
    title: "Projects",
    phase: "Creation",
    desc: "Building functional working models",
    outcome: "Deploying automated rovers and smart IoT prototypes",
    icon: Bot
  },
  {
    step: 5,
    title: "Problem Solving",
    phase: "Application",
    desc: "Applying engineering to real needs",
    outcome: "Tackling local agriculture, energy, and community needs",
    icon: Compass
  },
  {
    step: 6,
    title: "Confidence",
    phase: "Mastery",
    desc: "Presenting & defending original ideas",
    outcome: "Communicating solutions with pride and technical depth",
    icon: Award
  },
  {
    step: 7,
    title: "Opportunities",
    phase: "Expansion",
    desc: "Unlocking competitions & careers",
    outcome: "Representing schools at robotics expos and hackathons",
    icon: Rocket
  },
  {
    step: 8,
    title: "Self-Reliance",
    phase: "Autonomy",
    desc: "Lifelong capability to create & innovate",
    outcome: "Independent creators driving India's tech future",
    icon: TrendingUp
  }
];

export const TECH_ORBIT_NODES = [
  { id: "ai", label: "AI & ML", icon: Brain, xOffset: -120, yOffset: -80, delay: 0 },
  { id: "robotics", label: "Robotics", icon: Bot, xOffset: 120, yOffset: -80, delay: 0.2 },
  { id: "iot", label: "IoT Sensors", icon: Wifi, xOffset: -140, yOffset: 40, delay: 0.4 },
  { id: "automation", label: "Automation", icon: Cog, xOffset: 140, yOffset: 40, delay: 0.6 },
  { id: "cyber", label: "Cybersecurity", icon: Shield, xOffset: 0, yOffset: -130, delay: 0.8 },
  { id: "stem", label: "STEM Labs", icon: Microscope, xOffset: 0, yOffset: 125, delay: 1.0 }
];

import { BookOpen, Cpu, GraduationCap, Wrench, HelpCircle } from "lucide-react";

export const FAQ_CATEGORIES = [
  { id: "all", label: "All Questions", icon: HelpCircle },
  { id: "curriculum", label: "STEM Curriculum", icon: BookOpen },
  { id: "hardware", label: "Hardware & Kits", icon: Cpu },
  { id: "training", label: "Teacher Training", icon: GraduationCap },
  { id: "lab-setup", label: "Lab Setup & Support", icon: Wrench },
];

export const FAQ_ITEMS = [
  {
    id: "grade-levels",
    category: "curriculum",
    question: "Which grade levels and age groups does the TOMISH STEM curriculum cater to?",
    summary: "Comprehensive K-12 tracks customized across Primary, Middle, and Senior schools.",
    answer:
      "Our curriculum is architected for K-12 students (Grades 1 through 12), split into three structured experiential tiers:\n\n• Primary (Grades 1–5): Foundational visual block coding, algorithmic puzzles, pattern recognition, and unplugged robotics.\n• Middle School (Grades 6–8): Hands-on electronics, visual-to-syntax Python programming, IoT microcontrollers (ESP32/Arduino), sensors, and introductory AI concepts.\n• Senior School (Grades 9–12): Embedded C/C++, Applied Machine Learning & Computer Vision, Cyber Security defenses, and industrial automation prototypes.",
    tags: ["K-12 Tracks", "NEP 2020 Aligned", "Python & AI"],
    featured: true,
  },
  {
    id: "curriculum-alignment",
    category: "curriculum",
    question: "Is the TOMISH curriculum aligned with NEP 2020, CBSE, and ICSE frameworks?",
    summary: "100% compliant with national standards, designed for easy modular integration.",
    answer:
      "Yes. All TOMISH course modules are mapped directly to India's National Education Policy (NEP 2020) recommendations on experiential learning, computational thinking, and vocational STEM guidelines. We provide lesson-by-lesson crosswalk charts for CBSE, ICSE, and state boards so schools can integrate modules seamlessly into their regular timetable or activity periods without disrupting core academic pacing.",
    tags: ["NEP 2020", "CBSE & ICSE", "Credit Compliant"],
    featured: true,
  },
  {
    id: "student-materials",
    category: "curriculum",
    question: "What learning materials and assessment tools are provided for students?",
    summary: "Illustrated workbooks, digital project portals, milestone rubrics, and certificates.",
    answer:
      "Every enrolled student receives access to illustrated physical STEM workbooks, step-by-step project guides, interactive simulations, and a personal maker journal. Assessments are practical and formative—conducted through hands-on milestone rubrics, capstone presentations, and co-branded completion certificates highlighting individual technical proficiencies.",
    tags: ["Workbooks", "Project Journals", "Certificates"],
  },
  {
    id: "hardware-components",
    category: "hardware",
    question: "What specific components and microcontrollers are included in TOMISH Hardware Kits?",
    summary: "Industrial-grade ESP32, Arduino boards, plug-and-play sensor arrays, and rechargeable power packs.",
    answer:
      "Each TOMISH laboratory kit includes high-durability, classroom-grade components:\n\n• Microcontrollers: Dual-core ESP32 Wi-Fi/Bluetooth IoT boards & robust Arduino-compatible controllers.\n• Sensor Arrays: Ultrasonic distance, PIR motion, IR line-trackers, sound, DHT11 temperature/humidity, and light sensors.\n• Actuators & Motors: Precision metal-gear servo motors, high-torque DC motors, and OLED displays.\n• Safe Connectivity: Solderless breadboards, reverse-polarity motor shields, and color-coded jumper bundles.",
    tags: ["ESP32 & Arduino", "Modular Sensors", "IoT Ready"],
    featured: true,
  },
  {
    id: "safety-and-durability",
    category: "hardware",
    question: "Are the hardware components safe and durable for repeated classroom use?",
    summary: "100% child-safe, 5V low-voltage DC, solderless design with short-circuit protection.",
    answer:
      "Safety and classroom durability are fundamental to our engineering. All components operate at safe low voltages (3.3V to 5V DC) with built-in diode protection against reverse wiring. Sensors and boards are housed in impact-resistant ABS/acrylic protective casing with rounded corners, completely eliminating soldering irons, toxic fumes, and sharp leads from student desks.",
    tags: ["Child-Safe", "Solderless", "Low Voltage 5V"],
    featured: true,
  },
  {
    id: "kit-ownership-models",
    category: "hardware",
    question: "Does TOMISH provide shared classroom lab kits or individual take-home sets?",
    summary: "Flexible options: heavy-duty institutional lab bins or individual student maker sets.",
    answer:
      "We support both institutional models:\n\n1. Shared Lab Bins: Heavy-duty classroom organization bins with inventory mats designed for 1:2 or 1:3 collaborative student teams.\n2. Student Take-Home Sets: Individual personal maker kits allowing students to build, experiment, and demo inventions at home with family.",
    tags: ["Shared Lab Bins", "Take-Home Kits", "Flexible Models"],
  },
  {
    id: "teacher-training",
    category: "training",
    question: "How does TOMISH train school teachers who have no prior robotics or coding background?",
    summary: "Turnkey 40-hour immersion bootcamps, structured lesson scripts, and continuous mentoring.",
    answer:
      "Our proven Teacher Enablement Program requires zero previous coding background. We provide:\n\n• Initial 40-Hour Bootcamp: Hands-on training on hardware mechanics, software platforms, troubleshooting, and classroom pedagogy.\n• Turnkey Teacher Toolkits: Minute-by-minute lesson plans, presentation slide decks, visual circuit schematics, and complete code repositories.\n• Dedicated Mentor Hotline: Weekly virtual touchpoints and direct access to senior TOMISH engineers for lesson prep and live guidance.",
    tags: ["Zero Prerequisite", "40-Hour Bootcamp", "Lesson Scripts"],
    featured: true,
  },
  {
    id: "ongoing-audits",
    category: "training",
    question: "What ongoing pedagogical support and auditing do partner schools receive?",
    summary: "Bi-weekly engineer visits, semester-end audits, and student performance analytics.",
    answer:
      "We partner with institutions across the full academic year. TOMISH conducts bi-weekly physical visits by certified STEM engineers, periodic teacher refresher sessions, classroom delivery audits, and delivers comprehensive term-end learning analytics to school leadership.",
    tags: ["Bi-Weekly Visits", "Pedagogy Audits", "Principal Analytics"],
  },
  {
    id: "room-requirements",
    category: "lab-setup",
    question: "What room and infrastructure are needed to launch a TOMISH Innovation Lab?",
    summary: "A standard classroom with power outlets and basic computer/tablet access.",
    answer:
      "Minimal infrastructure is required from the school. All you need is:\n\n1. Standard classroom space (400–800 sq. ft recommended) with desks and chairs.\n2. Standard power points with surge protection.\n3. Desktop computers or laptops/tablets (1 device per 2–3 students).\n\nTOMISH supplies all hardware kits, storage racks, tool organizers, branded educational wall graphics, and software licenses.",
    tags: ["Turnkey Setup", "Standard Classroom", "Minimal Tech Needed"],
  },
  {
    id: "setup-timeline",
    category: "lab-setup",
    question: "What is the typical timeline from sign-off to full classroom launch?",
    summary: "Fast 7 to 14 business days for hardware setup, software config, and teacher certification.",
    answer:
      "A complete school rollout takes 7 to 14 business days:\n\n• Days 1–3: Hardware logistics dispatch & curriculum scheduling.\n• Days 4–6: Lab installation, storage sorting, and software installation.\n• Days 7–11: Faculty training bootcamps & certification.\n• Day 12 onwards: Student batch launch and hands-on maker sessions!",
    tags: ["7-14 Days", "Turnkey Rollout", "Fast Deployment"],
    featured: true,
  },
  {
    id: "warranty-and-replacements",
    category: "lab-setup",
    question: "How does TOMISH handle hardware replacements and ongoing warranties?",
    summary: "Hassle-free 48-hour part replacements from local regional inventory buffers.",
    answer:
      "We provide a comprehensive zero-hassle replacement warranty throughout the active academic term. If any sensor, microcontroller board, or motor is damaged or worn down during classroom experiments, our local regional inventory buffer ships a replacement within 48 hours with zero administrative delays.",
    tags: ["48-Hour Replacement", "Comprehensive Warranty", "Zero Downtime"],
  },
  {
    id: "competitions-and-hackathons",
    category: "curriculum",
    question: "Do students get opportunities to participate in robotics competitions and hackathons?",
    summary: "Direct entry passes and mentoring for regional, national STEM hackathons, and exhibitions.",
    answer:
      "Yes! Enrolled schools receive direct entry access and mentor guidance for state and national robotics championships, hackathons, and the annual TOMISH National Innovation Showcase. We assist students in patent ideation, portfolio documentation, and project demonstrations.",
    tags: ["National Hackathons", "Maker Faires", "Portfolio Building"],
  },
];

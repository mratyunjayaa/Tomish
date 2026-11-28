export const NEWS_STORIES = [
  {
    id: "jnv-mahisagar-automation-robotics-2026",
    headline: "One-Month Automation & Robotics Training Concludes Successfully",
    date: "27 February 2026",
    isoDate: "2026-02-27",
    location: "JNV Mahisagar",
    topic: "Automation and robotics",
    summary:
      "TOMISH concluded a one-month practical automation and robotics training program at JNV Mahisagar on 27 February 2026. Students participated in hands-on electronics wiring, microcontroller circuit assembly, sensor-based prototyping, and collaborative classroom lab sessions.",
    details: [],
    coverImage: {
      src: "/assets/news/jnv-mahisagar-ultrasonic-prototype.jpg",
      alt: "Six students in school uniforms standing around a tabletop cardboard robotics prototype fitted with an ultrasonic sensor at JNV Mahisagar",
      aspect: "coverSquare",
    },
    gallery: [
      {
        id: "ultrasonic-prototype",
        src: "/assets/news/jnv-mahisagar-ultrasonic-prototype.jpg",
        alt: "Six students in school uniforms standing around a tabletop cardboard robotics prototype fitted with an ultrasonic sensor at JNV Mahisagar",
        caption: "Students presenting a cardboard prototype fitted with a front-mounted ultrasonic sensor.",
        aspect: "square",
      },
      {
        id: "wiring-circuit",
        src: "/assets/news/jnv-mahisagar-wiring-circuit.jpg",
        alt: "Students gathered over a lab table with a laptop, connecting jumper wires and lighting orange LEDs on a microcontroller board at JNV Mahisagar",
        caption: "Hands-on microcontroller wiring and LED circuit testing alongside a classroom laptop.",
        aspect: "square",
      },
    ],
  },
  {
    id: "jnv-surendranagar-robotics-ai-2026",
    headline: "Hands-On Robotics & AI Training Sessions at JNV Surendranagar",
    date: "12 January 2026",
    isoDate: "2026-01-12",
    location: "JNV Surendranagar",
    topic: "Robotics and AI",
    summary:
      "On 12 January 2026, TOMISH conducted practical Robotics and AI learning sessions at Jawahar Navodaya Vidyalaya, Surendranagar, combining classroom instruction with hands-on hardware assembly and live prototype testing.",
    details: [
      "Students began with guided classroom sessions, exploring foundational concepts in artificial intelligence, automated control systems, and structured problem-solving before moving into practical lab exercises.",
      "At the laboratory workbenches, learners programmed logic on laptops and built four-wheel robotic car platforms mounted on clear acrylic chassis frames with DC gear motors, HW-130 motor driver shields, microcontroller boards, rechargeable battery packs, and Bluetooth wireless modules.",
      "Alongside mobile robotics, students worked with breadboard circuits, digital display modules, and functional STEM models—including road-safety prototypes and a multi-stage rocket launch model—to connect software instructions with real-world mechanical behavior.",
    ],
    coverImage: {
      src: "/assets/news/jnv-surendranagar-robotics-models.jpg",
      alt: "Robotics and STEM models on a lab workbench at JNV Surendranagar, including a four-wheel robotic car, breadboard circuit with digital display, and Space Mission rocket model",
      aspect: "coverSquare",
    },
    gallery: [
      {
        id: "surendranagar-models",
        src: "/assets/news/jnv-surendranagar-robotics-models.jpg",
        alt: "Robotics and STEM models on a lab workbench at JNV Surendranagar, including a four-wheel robotic car, breadboard circuit with digital display, and Space Mission rocket model",
        caption: "Student-built four-wheel robotic cars, breadboard circuits, and Space Mission launch model on the lab workbench.",
        aspect: "square",
      },
      {
        id: "surendranagar-rover-hardware",
        src: "/assets/aistudio/image_90f716f6.png",
        alt: "Top-down view of a four-wheel acrylic robotic car chassis wired with a motor driver shield, Bluetooth module, yellow gear motors, and blue battery pack",
        caption: "Close-up of the wired four-wheel robotic car platform with HW-130 motor driver shield and wireless Bluetooth module.",
        aspect: "square",
      },
    ],
  },
];

export const FEATURED_NEWS_STORY = NEWS_STORIES[0];

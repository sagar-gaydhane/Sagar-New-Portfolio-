export const profile = {
  name: "Sagar Gaydhane",
  role: "Android Developer",
  tagline: "Automotive IVI @ Quest Global",
  location: "Nagpur, Maharashtra, India",
  phone: "+91 7038012890",
  email: "gaydhanes65@gmail.com",
  github: "https://github.com/sagar-gaydhane",
  linkedin: "https://www.linkedin.com/in/sagar-gaydhane",
  summary:
    "Over the past 3+ years, I've designed and shipped reliable Android and React Native apps — from AI-powered features and real-time systems to secure payment flows — maintaining consistently high crash-free rates. Today at Quest Global, I bring that same Kotlin, Jetpack, and Clean Architecture discipline to in-vehicle infotainment (IVI) and Vehicle API integrations on Android Automotive.",
};

export const stats = [
  { value: "3+", label: "Years experience" },
  { value: "5+", label: "Production apps shipped" },
  { value: "20K+", label: "Monthly active users" },
  { value: "4.7★", label: "Top app rating" },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["Kotlin", "Java"],
  },
  {
    title: "Android Automotive",
    items: [
      "Automotive OS",
      "IVI Applications",
      "Car APIs",
      "Vehicle Info",
      "Vehicle API Integration",
      "UI Development",
      "Model–View Integration",
    ],
  },
  {
    title: "Architecture",
    items: ["MVVM", "Clean Architecture", "Repository Pattern"],
  },
  {
    title: "Kotlin Advanced",
    items: ["Coroutines", "Flow", "Sealed Classes", "Extension Functions"],
  },
  {
    title: "Jetpack",
    items: ["ViewModel", "Navigation", "LiveData", "StateFlow", "Room DB"],
  },
  {
    title: "DI & Firebase",
    items: [
      "Hilt (Dagger)",
      "Firebase Auth",
      "Firestore",
      "FCM",
      "Crashlytics",
      "Analytics",
      "Realtime DB",
    ],
  },
  {
    title: "AI Integration",
    items: [
      "AI Interview",
      "AI Resume Builder",
      "AI Menu Recommendation",
      "Conversational AI",
    ],
  },
  {
    title: "Networking & Payments",
    items: [
      "REST APIs",
      "Retrofit",
      "JSON",
      "JWT",
      "WebSockets",
      "Socket.IO",
      "Payment Gateways",
    ],
  },
  {
    title: "Maps, Background & DB",
    items: [
      "Google Maps API",
      "Location Tracking",
      "WorkManager",
      "Foreground Services",
      "Room DB",
      "SQLite",
    ],
  },
  {
    title: "Performance & Security",
    items: [
      "Memory Leak Fixing",
      "ANR Debugging",
      "Android Profiler",
      "Proguard/R8",
      "Secure Storage",
    ],
  },
  {
    title: "Tools & Cross-Platform",
    items: [
      "Git",
      "GitHub",
      "Gradle",
      "CI/CD",
      "Firebase App Distribution",
      "React Native (Production)",
    ],
  },
];

export const experience = [
  {
    role: "Software Engineer – Automotive IVI",
    company: "Quest Global",
    period: "08/2026 – Present",
    location: "",
    type: "Current role",
    points: [
      "Develop in-vehicle infotainment (IVI) features and UI components using Clean Architecture and MVVM principles.",
      "Integrate application models, business logic, and UI to present vehicle information consistently.",
      "Use Vehicle APIs to retrieve and display vehicle data with modular, reusable code.",
      "Built and deployed the Vehicle Info application on a bench setup, using a vehicle simulator to generate simulated data and validate features.",
    ],
  },
  {
    role: "Android Developer",
    company: "Cluematrix Technology Pvt. Ltd.",
    period: "07/2023 – 07/2026",
    location: "Nagpur, Maharashtra, India",
    type: "Full-time",
    points: [
      "Shipped multiple production Android apps end-to-end using Kotlin, MVVM, and Clean Architecture, maintaining high crash-free sessions across a large active user base (Firebase Crashlytics).",
      "Built AI-powered features, including a mock interview module and AI Resume Builder, cutting manual resume creation time and lifting interview completion rates.",
      "Implemented real-time chat and notifications with WebSockets, Socket.IO, and Firebase Realtime DB, achieving low-latency message delivery for concurrent users.",
      "Integrated a secure payment gateway for in-app transactions; re-architected the app layer with MVVM + Clean Architecture, Hilt, Coroutines, and Flow, reducing new-feature development time.",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  stack: string[];
  description: string;
  highlight: string;
  year: string;
  role: string;
  platform: string;
  image: "skillpilots" | "wadhuwar" | "autoclicker";
  overview: string;
  features: string[];
  impact: { value: string; label: string }[];
  links: { label: string; href: string; kind: "play" | "repo" | "demo" }[];
};

export const projects: Project[] = [
  {
    slug: "skillpilots",
    name: "SkillPilots",
    subtitle: "Placement & Training Portal",
    stack: ["Kotlin", "MVVM", "Clean Architecture", "Hilt", "Retrofit", "Firebase", "WebSockets", "AI"],
    description:
      "Architected the app on MVVM + Clean Architecture with Hilt DI, cutting feature turnaround time by ~20%; shipped an AI Interview module and Resume Builder that lifted candidate engagement.",
    highlight: "AI-powered hiring prep",
    year: "2024 – 2026",
    role: "Android Developer — architecture & AI features",
    platform: "Android (Kotlin)",
    image: "skillpilots",
    overview:
      "SkillPilots connects candidates with training and placement opportunities. I owned the Android client: rebuilding the app layer on MVVM + Clean Architecture with Hilt DI, Coroutines and Flow, then layering AI-driven interview practice and resume generation on top of it.",
    features: [
      "AI mock interview module with question flow, timing and structured feedback",
      "AI Resume Builder that generates ATS-friendly resumes from a guided profile",
      "Real-time chat and notifications over WebSockets, Socket.IO and Firebase Realtime DB",
      "Offline-first candidate data with Room DB caching and background sync via WorkManager",
      "Secure payment gateway integration for premium training programs",
    ],
    impact: [
      { value: "60%", label: "Less time to build a resume" },
      { value: "25%", label: "Higher interview completion" },
      { value: "<300ms", label: "Message delivery latency" },
      { value: "~20%", label: "Faster feature delivery" },
    ],
    links: [],
  },
  {
    slug: "wadhuwar",
    name: "WadhuWar",
    subtitle: "Matrimony App — 10K+ downloads",
    stack: ["Java", "XML", "RecyclerView", "Firebase", "MVVM", "Retrofit"],
    description:
      "Built intelligent matching and multi-filter search (caste, age, location, education) from the ground up, scaling the app to 10K+ downloads while keeping memory usage and load times optimized.",
    highlight: "10K+ downloads",
    year: "2023 – 2025",
    role: "Android Developer — end-to-end owner",
    platform: "Android (Java) — live on Google Play",
    image: "wadhuwar",
    overview:
      "A matrimony platform for Maharashtra-based communities. I built and published the Android app end-to-end: profile creation, verification, intelligent match suggestions and a multi-filter discovery experience, then tuned it for low-end devices.",
    features: [
      "Multi-filter search across caste, age, location, education and profession",
      "Match-scoring feed with shortlisting, interests and profile visibility controls",
      "Firebase Auth, Firestore and FCM for onboarding, data and push notifications",
      "Image-heavy RecyclerView lists optimised for smooth scrolling on budget phones",
      "Play Store release management, staged rollouts and Crashlytics monitoring",
    ],
    impact: [
      { value: "10K+", label: "Play Store downloads" },
      { value: "30%", label: "Faster list scrolling" },
      { value: "99%+", label: "Crash-free sessions" },
    ],
    links: [
      {
        label: "View on Google Play",
        kind: "play",
        href: "https://play.google.com/store/apps/details?id=com.WadhuWarProject.WadhuWar",
      },
    ],
  },
  {
    slug: "mt-auto-clicker",
    name: "MT Auto Clicker",
    subtitle: "Automation Utility — 10K+ downloads, 4.7★",
    stack: [
      "Kotlin",
      "Foreground Service",
      "System Overlay",
      "Accessibility Services",
      "Room DB",
    ],
    description:
      "Engineered a secure system-overlay automation engine using Foreground and Accessibility Services, earning a 4.7★ rating and 10K+ downloads with zero reported security flags.",
    highlight: "4.7★ rating",
    year: "2023 – 2026",
    role: "Android Developer — end-to-end owner",
    platform: "Android (Kotlin) — live on Google Play",
    image: "autoclicker",
    overview:
      "A tap-automation utility built on Android Accessibility and Foreground Services. The challenge was delivering a reliable overlay engine without root, while staying fully inside Google Play's accessibility and privacy policies.",
    features: [
      "Multi-point tap and swipe engine driven by Accessibility Services (no root required)",
      "Draggable system-overlay control bubble with expand/collapse controls",
      "Configurable intervals, repeat modes and stop conditions saved as profiles in Room DB",
      "Foreground Service with persistent notification for long-running automation",
      "Battery- and memory-conscious execution loop verified with Android Profiler",
    ],
    impact: [
      { value: "4.7★", label: "Play Store rating" },
      { value: "10K+", label: "Downloads" },
      { value: "0", label: "Reported security flags" },
    ],
    links: [
      {
        label: "View on Google Play",
        kind: "play",
        href: "https://play.google.com/store/apps/details?id=com.autoclicker.myapp",
      },
    ],
  },
];

export const education = [
  {
    degree: "Bachelor's Degree in Computer Engineering",
    school: "Rashtrasant Tukadoji Maharaj Nagpur University",
    period: "11/2023 – Present",
    note: "Nagpur, Maharashtra, India",
  },
  {
    degree: "Diploma in Computer Technology",
    school: "Government Polytechnic Bramhapuri",
    period: "08/2019 – 07/2022",
    note: "Graduated with First-Class Distinction",
  },
];

export const softSkills = [
  "Requirement analysis & feature planning",
  "Agile / Scrum methodology",
  "Cross-functional team collaboration",
  "Legacy codebase improvement",
  "UX & product thinking",
];

export const languages = [
  { name: "Marathi", level: "Native" },
  { name: "Hindi", level: "Fluent" },
  { name: "English", level: "Professional working proficiency" },
];

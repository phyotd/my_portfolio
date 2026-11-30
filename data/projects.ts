import type { Project } from "../app/components/project-card";

export const projects: Project[] = [
  {
    title: "KDS - Kitchen Display System",
    category: "Mobile Application",
    summary:
      "Built with real-time order sync, configurable item views, and per-item wait alerts.",
    description:
      "Took full ownership of the Flutter and Firebase system from development through maintenance. Implemented cross-device order synchronization and status management so kitchen staff can track preparation progress.",
    screenshots: [
      "/images/kds/kds_1.jpg",
      "/images/kds/kds_2.jpg",
      "/images/kds/kds_3.jpg",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Provider"],
    slug: "kds",
  },
  {
    title: "WeSuccess",
    category: "E-commerce Application",
    summary:
      "React Native membership app launched on Google Play and the Apple App Store.",
    description:
      "Designed and developed membership experiences for agents and customers, including product browsing, ordering, and payment workflows. Owned the release process for both Android and iOS.",
    screenshots: [
      "/images/ws/ws_1.png",
      "/images/ws/ws_2.png",
      "/images/ws/ws_3.png",
    ],
    technologies: ["React Native", "JavaScript", "Firebase", "Redux"],
    slug: "wesuccess",
  },
  {
    title: "Showlike",
    category: "Mobile Application",
    summary:
      "Entertainment platform for video discovery and online ticket purchasing.",
    description:
      "Developed features for an app where users discover documentaries, series, and movies, with digital content and online ticket purchasing.",
    screenshots: [
      "/images/showlike/home.png",
      "/images/showlike/login.png",
      "/images/showlike/search.png",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "GetX"],
    slug: "showlike",
  },
  {
    title: "Smoove",
    category: "Mobile Application",
    summary:
      "Travel guide app with REST API and Google Maps integrations.",
    description:
      "Developed travel features for exploring attractions and restaurants, integrating REST APIs and Google Maps into the mobile app.",
    screenshots: [
      "/images/smoove/sm_1.png",
      "/images/smoove/sm_2.png",
      "/images/smoove/sm_3.png",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "GetX"],
    slug: "smoove",
  },
  {
    title: "Foresight",
    category: "Business Application",
    summary:
      "Enterprise petrol station app with POS, inventory, and customer management features.",
    description:
      "Part of a suite of enterprise applications for petrol station operations. Delivered features spanning point of sale, inventory, and customer management, integrating REST APIs and Firebase services.",
    screenshots: [
      "/images/sme/sme_1.png",
      "/images/sme/sme_2.png",
      "/images/sme/sme_3.png",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Firestore", "Provider"],
    slug: "foresight",
  },
  {
    title: "FCS",
    category: "Web Application",
    summary:
      "Owned the React web app, admin panel, and package route tracking experience.",
    description:
      "Took full ownership of the FCS web application, including its admin panel and users’ package route tracking, built with React.js and Redux.",
    screenshots: [
      "/images/fcs/search.jpg",
      "/images/fcs/tracking.png",
      "/images/fcs/login.png",
    ],
    technologies: ["React.js", "JavaScript", "Redux", "Firebase", "Firestore"],
    slug: "fcs",
  },
  {
    title: "SME Foresight",
    category: "Web Application",
    summary:
      "Owned the Flutter Web admin dashboard for multi-station operations.",
    description:
      "Took full ownership of the dashboard for managing multiple petrol stations, staff, and fuel and product stock levels.",
    screenshots: [
      "/images/sme/login.png",
      "/images/sme/qr_login.png",
      "/images/sme/ph_login.png",
    ],
    technologies: ["Flutter Web", "Dart", "Provider", "Firebase", "Firestore"],
    slug: "sme",
  },
];

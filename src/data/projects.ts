import type { Project } from "../types";
import mycelLight from "../assets/projects/mycel-light.webp";
import mycelDark from "../assets/projects/mycel-dark.webp";
import mycelIcon from "../assets/projects/mycel-icon.svg";
import kastioCover from "../assets/projects/kastio.webp";
import quefyLight from "../assets/projects/quefy-light.webp";
import quefyDark from "../assets/projects/quefy-dark.webp";
import ktdWebsiteCover from "../assets/projects/ktd-website.webp";
import glimmerCover from "../assets/projects/glimmer.webp";
import glimmerIcon from "../assets/projects/glimmer-icon.svg";

export const projects: Project[] = [
  {
    slug: "mycel",
    logo: mycelIcon,
    accent: "#2f6f5e",
    image: {
      light: mycelLight,
      dark: mycelDark,
      alt: "Mycel editing a page, with the Typst preview beside it",
      width: 1600,
      height: 1000,
    },
    title: "Mycel",
    description:
      "A self-hosted, Typst-native workspace for notes and documents.",
    longDescription:
      "A block editor where every page is a plain .typ file underneath, typeset live by Typst as you type. It runs in the browser (Typst compiled to WebAssembly in a Web Worker), as a Tauri desktop app with the native Typst engine, and on Android. Early stage: the offline single-user editor works, and sync and collaboration are next.",
    tags: [
      "Rust",
      "Typst",
      "Vue",
      "TypeScript",
      "Tauri",
      "WebAssembly",
      "Tiptap",
      "Yjs",
    ],
    highlights: [
      "Block editor that round-trips to Typst, with live preview and click-to-jump",
      "Start pages from any of the ~900 Typst Universe templates",
      "Citations, cross-references and backlinks",
      "Plugins are Typst packages with declared network access",
      "Export to PDF, HTML, .typ or a self-contained .mycel bundle",
      "Works offline: pages are Yjs documents in IndexedDB or SQLite",
    ],
    links: {
      github: "https://github.com/getmycel/mycel",
      live: "https://getmycel.dev/",
    },
    featured: true,
  },
  {
    slug: "kastio",
    accent: "#1a9e8f",
    image: {
      light: kastioCover,
      alt: "The Kastio receiver waiting for a cast on the TV",
      width: 1600,
      height: 900,
    },
    title: "Kastio",
    description:
      "Cast an Android phone, a Linux desktop or a Mac to an LG webOS TV, screen and sound.",
    longDescription:
      "Screen and audio casting to LG webOS TVs over your own Wi-Fi, with no account and no cloud. A shared Rust core handles the protocol, transport and discovery, with thin apps on top: an Android sender, Linux and macOS desktop apps, and both a native and a web receiver on the TV.",
    tags: [
      "Rust",
      "Kotlin",
      "TypeScript",
      "WebAssembly",
      "Android",
      "webOS",
      "PipeWire",
    ],
    highlights: [
      "Native TV receiver plays through the hardware decoder, about a tenth of a second behind",
      "Web receiver that runs on every supported TV",
      "On Linux the TV shows up as a sound output, so you pick which apps play on it",
      "One-tap casting from a Quick Settings tile, widget, share menu or tray icon",
      "Shared Rust core with a written wire protocol spec and golden test vectors",
      "Released for Android, Linux (AppImage and AUR), macOS and webOS",
    ],
    links: {
      github: "https://github.com/Snoozyman/kastio",
      live: "https://snoozyman.github.io/kastio/",
    },
    featured: true,
  },
  {
    slug: "glimmer",
    logo: glimmerIcon,
    accent: "#8b5cf6",
    image: {
      light: glimmerCover,
      alt: "Glimmer showing five WiZ lights in colour, white, scene, off and offline states",
      width: 944,
      height: 590,
    },
    title: "Glimmer",
    description:
      "Local control for WiZ smart bulbs from a browser, a desktop app or an Android phone.",
    longDescription:
      "Glimmer talks to WiZ bulbs directly over the local network, with no cloud account, app-store login or internet connection. A Rust core sends the bulbs' UDP commands and remembers them; the same Vue interface runs on top of it as a web app served by Axum (also as a Docker image) and as a Tauri app for Linux, Windows, macOS and Android.",
    tags: ["Rust", "Vue", "TypeScript", "Tauri", "Axum", "Android", "Docker"],
    highlights: [
      "Finds bulbs with one click, or add one by its IP address",
      "On, off, brightness, white temperature, colour and the bulbs' built-in scenes",
      "Bulbs are remembered by MAC address, so names survive a new IP",
      "Stays in sync with changes from a wall switch or another app",
      "No telemetry; the API refuses cross-site requests and DNS rebinding",
      "Released for Linux, Windows, macOS, Android and Docker",
    ],
    links: {
      github: "https://github.com/Snoozyman/glimmer",
    },
  },
  {
    slug: "nsh-vue",
    accent: "#b45309",
    icon: "code",
    title: "nsh-vue",
    description:
      "Write Native Shell app screens as Vue single-file components.",
    longDescription:
      "A compiler that turns Vue single-file components into TSX for Native Shell (NSH), a Rust native UI framework. There is no virtual DOM and no Vue runtime: a ref becomes an NSH signal, and NSH builds the output like any other TSX, so apps can mix .vue and .tsx files freely.",
    tags: ["Rust", "Vue", "TypeScript", "Compiler"],
    highlights: [
      "Supports <script setup>, ref, computed, v-if, v-for and v-model",
      "Watch mode to run beside nsh dev",
      "Type errors reported at their .vue lines",
      "Never overwrites hand-written files",
    ],
    links: {
      github: "https://github.com/Snoozyman/nsh-vue",
    },
  },
  {
    slug: "snoozyman-eu",
    accent: "#2f6f5e",
    icon: "layout",
    title: "snoozyman.eu",
    description:
      "Personal portfolio built with Vue, TypeScript, and Tailwind CSS.",
    longDescription:
      "The site you are looking at. A static personal portfolio showcasing my work as a student software developer and cyber security enthusiast.",
    tags: ["Vue", "TypeScript", "Tailwind CSS", "Vite", "Bun"],
    highlights: [
      "Dark mode with system preference detection",
      "Responsive design",
      "Static site with Vite",
    ],
    links: {
      github: "https://github.com/snoozyman/snoozyman.eu",
    },
  },
  {
    slug: "ktd-website",
    accent: "#2a8f96",
    image: {
      light: ktdWebsiteCover,
      alt: "The Koh Tao Divers home page",
      width: 1424,
      height: 890,
    },
    title: "Koh Tao Divers — Website",
    description: "A modern, responsive website for a dive school.",
    longDescription:
      "A complete redesign and rebuild of the Koh Tao Divers website using 11ty, Handlebars, and Netlify. The site features a clean, modern design with a focus on usability and performance, showcasing the dive school’s courses, services, and location.",
    tags: ["SSG", "11ty", "Netlify", "Handlebars", "Decap CMS"],
    highlights: [
      "Complete redesign and rebuild of the Koh Tao Divers website",
      "Clean, modern design with a focus on usability and performance",
      "Bilingual content support with Decap CMS",
      "Showcasing the dive school's courses, services, and location",
      "Built with 11ty and Handlebars, deployed on Netlify",
      "SEO optimization and responsive design",
    ],
    links: {
      live: "https://www.kohtaodivers.com/",
    },
    featured: true,
  },
  {
    slug: "quefy",
    accent: "#00c06a",
    image: {
      light: quefyLight,
      dark: quefyDark,
      alt: "The Quefy home page with a sample room queue",
      width: 1424,
      height: 890,
    },
    title: "Quefy",
    description: "Multi-user YouTube and Spotify audio streaming rooms.",
    longDescription:
      "Real-time collaborative audio streaming platform where users create rooms, share a code, and listen to music together. Features YouTube audio extraction via yt-dlp, Spotify Web Playback SDK integration, SSE-based real-time room state sync, PWA support, and a responsive UI built with Nuxt UI v4.",
    tags: [
      "Docker",
      "Nuxt",
      "Vue",
      "TypeScript",
      "Tailwind CSS",
      "Bun",
      "yt-dlp",
      "Spotify API",
      "PWA",
    ],
    highlights: [
      "Real-time room state sync via Server-Sent Events with polling fallback",
      "YouTube audio streaming with yt-dlp backend",
      "Spotify Web Playback SDK integration with Premium account support",
      "Progressive Web App with offline support",
      "Responsive dark-themed UI",
    ],
    links: {
      github: "https://github.com/Snoozyman/quefy",
    },
    featured: true,
  },
  {
    slug: "ktd-booking",
    accent: "#0e7490",
    icon: "calendar",
    title: "Koh Tao Divers — Booking System",
    description:
      "A booking and admin system for a dive school built with Nuxt 4.",
    longDescription:
      "Full-featured booking platform for Koh Tao Divers, featuring course browsing, online booking with Stripe payments, an admin dashboard for managing bookings/courses/customers, bilingual content support, and SQLite-backed data storage via Drizzle ORM. Deployed on Cloudflare with Auth0 authentication.",
    tags: [
      "Nuxt",
      "Vue",
      "TypeScript",
      "Tailwind CSS",
      "SQLite",
      "Drizzle",
      "Auth0",
      "Stripe",
      "Cloudflare",
    ],
    highlights: [
      "Course browsing and online booking with Stripe payments",
      "Admin dashboard for managing bookings, courses, and customers",
      "Bilingual content support",
      "SQLite + Drizzle ORM on Cloudflare",
      "Auth0 authentication",
    ],
    links: {
      //github: "https://github.com/Snoozyman/ktd-booking",
    },
  },
];

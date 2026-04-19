import Hero from "./components/Hero";
import About, { type TimelineTab } from "./components/About";
import Projects, { type Project } from "./components/Projects";
import Social, { type SocialBrand } from "./components/Social";
import Newsletter from "./components/Newsletter";
import Contact, { type ContactLink } from "./components/Contact";

// -----------------------------------------------------------------------------
// Personal data — edit these arrays to customize the site.
// -----------------------------------------------------------------------------

const NAME = "Emre Işık";

const HERO_TAGLINE =
  "Software engineer, maker, and curious generalist. I build clean interfaces, thoughtful tools, and a lot of side projects along the way.";

const HERO_PHRASES = [
  { prefix: "I like ", highlight: "clean code" },
  { prefix: "I like ", highlight: "shipping things" },
  { prefix: "I build with ", highlight: "Next.js" },
  { prefix: "I build with ", highlight: "Python" },
  { prefix: "I love ", highlight: "learning" },
];

const SOCIALS = {
  instagram: "https://instagram.com/emreisik",
  linkedin: "https://www.linkedin.com/in/emreisik",
  github: "https://github.com/emreisik1",
  email: "emreisik54321@gmail.com",
};

const ABOUT_TABS: TimelineTab[] = [
  {
    id: "work",
    label: "Work",
    entries: [
      {
        year: "2024 — Now",
        title: "Software Engineer",
        organization: "Freelance",
        description:
          "Building full-stack web apps and small tools for clients and myself. Focused on clean UI, thoughtful UX, and sensible defaults.",
        tags: ["TypeScript", "Next.js", "Python", "C#"],
      },
      {
        year: "2023 — 2024",
        title: "Intern Developer",
        organization: "Local software studio",
        description:
          "Shipped internal tools, worked on Windows Forms line-of-business apps, and got my first taste of production code.",
        tags: [".NET", "Windows Forms"],
      },
    ],
  },
  {
    id: "education",
    label: "Education",
    entries: [
      {
        year: "2022 — Now",
        title: "Computer Engineering",
        organization: "University",
        description:
          "Studying algorithms, systems, and software engineering. Learning by building alongside the coursework.",
        tags: ["Algorithms", "OOP", "Databases"],
      },
      {
        year: "2024",
        title: "Aygaz Python Bootcamp",
        organization: "Aygaz",
        description:
          "Intensive Python program that kicked off several personal projects.",
        tags: ["Python", "Bootcamp"],
      },
    ],
  },
  {
    id: "building",
    label: "Building",
    entries: [
      {
        year: "2025",
        title: "Personal portfolio",
        description:
          "This site. A single-page portfolio with a particle-network background, typewriter hero, and a tabbed timeline.",
        tags: ["Next.js 16", "Tailwind v4", "Framer Motion"],
      },
      {
        year: "2025",
        title: "LLM chatbot",
        description:
          "A small chatbot experimenting with local and hosted LLMs. Exploring prompt patterns and tool calling.",
        tags: ["LLM", "Python"],
      },
      {
        year: "2024",
        title: "Movie recommender",
        description:
          "Toy recommender system built while learning ML fundamentals.",
        tags: ["Python", "Data"],
      },
    ],
  },
];

const PROJECTS: Project[] = [
  {
    title: "Password Creator",
    description:
      "A small utility that generates strong, readable passwords based on user-chosen length and character classes.",
    image: "/projects/password-creator.svg",
    tags: ["Python", "CLI"],
    github: "https://github.com/emreisik1/Password-Creator",
  },
  {
    title: "LLM Chatbot",
    description:
      "Python-based chatbot playing with local and hosted LLMs, prompt patterns, and a small conversation UI.",
    image: "/projects/llm-chatbot.svg",
    tags: ["Python", "LLM"],
    github: "https://github.com/emreisik1/llm_chatbot",
  },
  {
    title: "Library Automation",
    description:
      "Windows Forms app for managing a small library: users, loans, and inventory, with a classic desktop UX.",
    image: "/projects/library.svg",
    tags: ["C#", "Windows Forms"],
    github: "https://github.com/emreisik1/library_otomation",
  },
  {
    title: "Pomodoro App",
    description:
      "A focused pomodoro timer with minimal UI and a workflow tuned for deep-work sessions.",
    image: "/projects/pomodoro.svg",
    tags: ["CMake", "Desktop"],
    github: "https://github.com/emreisik1/pomodoro_app",
  },
];

const BRANDS: SocialBrand[] = [
  { name: "Next.js", logo: "/brands/nextjs.svg" },
  { name: "Vercel", logo: "/brands/vercel.svg" },
  { name: "GitHub", logo: "/brands/github.svg" },
  { name: "Tailwind CSS", logo: "/brands/tailwind.svg" },
  { name: "TypeScript", logo: "/brands/typescript.svg" },
  { name: "React", logo: "/brands/react.svg" },
];

const CONTACT_LINKS: ContactLink[] = [
  {
    label: "Email",
    value: SOCIALS.email,
    href: `mailto:${SOCIALS.email}`,
    icon: "email",
  },
  {
    label: "LinkedIn",
    value: "in/emreisik",
    href: SOCIALS.linkedin,
    icon: "linkedin",
  },
  {
    label: "Instagram",
    value: "@emreisik",
    href: SOCIALS.instagram,
    icon: "instagram",
  },
  {
    label: "GitHub",
    value: "@emreisik1",
    href: SOCIALS.github,
    icon: "github",
  },
];

// -----------------------------------------------------------------------------
// Page
// -----------------------------------------------------------------------------

export default function Home() {
  return (
    <main>
      <Hero
        name={NAME}
        tagline={HERO_TAGLINE}
        phrases={HERO_PHRASES}
        primaryCta={{ href: "#projects", label: "See my work" }}
        secondaryCta={{ href: "#contact", label: "Get in touch" }}
        socials={SOCIALS}
      />
      <About tabs={ABOUT_TABS} />
      <Projects projects={PROJECTS} />
      <Social
        handle="@emreisik"
        avatar="/profile.svg"
        profileUrl={SOCIALS.instagram}
        defaultFollowers={1200}
        description="I post builds, short notes, and the occasional late-night debugging story. If that's your thing, follow along."
        brands={BRANDS}
        fetchLive={false}
      />
      <Newsletter
        title="Join the newsletter"
        description="Occasional updates on what I'm building, reading, and learning. No spam — unsubscribe whenever."
        ctaLabel="Subscribe"
        ctaHref="https://example.beehiiv.com/subscribe"
      />
      <Contact
        status="Open to freelance and collaboration"
        links={CONTACT_LINKS}
        legalHref="/legal"
        name={NAME}
      />
    </main>
  );
}

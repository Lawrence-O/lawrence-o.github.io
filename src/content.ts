// All site content lives here; layout lives in app/. Swap the layout freely later.
export const profile = {
  name: "Lawrence Onyango",
  role: "Ph.D. Student, Computer Science & Engineering",
  affiliation: "University of Washington, Paul G. Allen School",
  photo: "/images/profile.jpg",
  email: "lawrence.onyango@outlook.com",
  links: [
    { label: "Email", href: "mailto:lawrence.onyango@outlook.com" },
    { label: "CV", href: "/cv.pdf" },
    { label: "GitHub", href: "https://github.com/Lawrence-O" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/lawrence-onyango/" },
  ],
  bio: [
    "I am a Ph.D. student at the University of Washington in the Social RL Lab, advised by Natasha Jaques. I study how agents can coordinate with people and other agents they have never met, using learned world models for planning, and how to make robot policies and generative models robust outside the conditions they were trained in.",
    "Before my Ph.D., I was a software engineer at Microsoft working on Azure IoT, and I received my B.S. in Mechanical Engineering with an additional major in Robotics from Carnegie Mellon University.",
  ],
};

export type Publication = {
  title: string; authors: string; venue: string; year: number;
  image?: string; links: { label: string; href: string }[]; blurb?: string;
};

export const publications: Publication[] = [
  {
    title: "DiZCo: Planning Zero-Shot Coordination in World Models",
    authors: "Lawrence Onyango, J. Yuan, R. Nakahashi, Y. Du, N. Jaques",
    venue: "International Conference on Autonomous Agents and Multiagent Systems (AAMAS)",
    year: 2027,
    links: [],
    blurb: "Agents coordinate zero-shot with unseen partners by searching over plans inside a learned world model, with a diffusion model proposing joint actions and online inference of the partner's behavior.",
  },
];

export const research = [
  { title: "Adversarial Training for Robust Robot Manipulation", blurb: "Adversarial environment design over object placement and physical parameters for contact-rich assembly in Isaac Lab, with sim-to-real transfer of RGB vision policies." },
  { title: "Multilingual Text-to-Image Generation", blurb: "Why text-to-image models fail on low-resource languages such as Amharic, and an encoder fine-tuning method distilled through the diffusion model to fix it." },
];

export const previously = [
  { what: "Software Engineer, Microsoft (Azure IoT)", when: "2024 – 2026" },
  { what: "Software Engineering Intern, Atlassian", when: "2023" },
  { what: "Software Engineering Intern, Google", when: "2022" },
  { what: "B.S. Mechanical Engineering & Robotics, Carnegie Mellon University", when: "2024" },
];

export const awards = [
  { what: "ARCS Foundation Scholar, Seattle Chapter", when: "2026" },
  { what: "University Honors, Carnegie Mellon University", when: "2024" },
  { what: "Dean's List, College of Engineering, Carnegie Mellon University", when: "2020 – 2024" },
];

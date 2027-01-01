const email = "meezaandavids365@gmail.com";

export const site = {
  name: "Meezaan Davids",
  domain: "meezaan.dev",
  email,
  description:
    "The digital home of Meezaan Davids: software, systems thinking, learning, and writing.",
  navigation: [
    { href: "/", label: "Home" },
    { href: "/now", label: "Now" },
    { href: "/profile", label: "Profile" },
    { href: "/transcript", label: "Transcript" },
    { href: `mailto:${email}`, label: "Contact" },
  ],
  social: [
    {
      href: "https://www.linkedin.com/in/meezaan-davids/",
      label: "LinkedIn",
    },
    {
      href: "https://github.com/MeezaanD",
      label: "GitHub",
    },
  ],
  products: [
    {
      href: "https://lobby.meezaan.dev/",
      label: "Lobby",
      description:
        "A cinema companion for saving films, tracking showtimes, and planning what to watch with friends.",
      featured: true,
    },
    {
      href: "https://cashflow.meezaan.dev/",
      label: "Cash Flow",
      description: "Real-time personal finance tracker (JWT, Firebase).",
      featured: false,
    },
  ],
  references: [
    { href: "/transcript", label: "Academic transcript" },
  ],
} as const;

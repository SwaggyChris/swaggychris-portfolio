export type NavItem = {
  label: string;
  href: string;
};

export type Social = {
  label: string;
  handle: string;
  href: string;
  platform: "youtube" | "x" | "reddit" | "twitch";
};

export const site = {
  name: "SwaggyChris",
  handle: "@swaggychris20",
  location: "Luxembourg",
  tagline: "Creator. Community Builder. Digital Storyteller.",
  description:
    "Welcome to the official home of SwaggyChris — a personal space for original content, creative projects, online communities and everything currently being built.",
  youtube: "https://youtube.com/@swaggychris20",
  x: "https://x.com/SwaggyChrisWTLO",
  reddit: "https://www.reddit.com/r/SwaggyChrisWTLO/",
  twitchMain: "https://www.twitch.tv/swaggychris23",
  twitchOfficial: "https://www.twitch.tv/swaggychrisofficial",
  uploadsPlaylist: "UUUXgplsnt-PjQPQHO7SGzGw",
};

export const navItems: NavItem[] = [
  { label: "About Me", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contributions", href: "/contributions" },
  { label: "Content Creation", href: "/content-creation" },
  { label: "Community", href: "/community" },
];

export const socials: Social[] = [
  { label: "YouTube", handle: "@swaggychris20", href: site.youtube, platform: "youtube" },
  { label: "X", handle: "@SwaggyChrisWTLO", href: site.x, platform: "x" },
  { label: "Reddit", handle: "r/SwaggyChrisWTLO", href: site.reddit, platform: "reddit" },
  { label: "Twitch", handle: "swaggychrisofficial", href: site.twitchOfficial, platform: "twitch" },
];

export const homeCommunityPreview = [
  {
    title: "Creative Content",
    text: "Videos, streams and visual storytelling built around shared experiences and memorable moments.",
    href: "/content-creation",
  },
  {
    title: "Community Spaces",
    text: "Places where followers can connect, discuss new content and take part in the journey.",
    href: "/community",
  },
  {
    title: "Projects & Ideas",
    text: "A growing collection of digital work, creator projects and contributions.",
    href: "/projects",
  },
];

export const projects = [
  {
    title: "SwaggyChris Creator Portfolio",
    status: "Current Project",
    description:
      "A premium personal brand website bringing content, community links and project highlights together in one polished experience.",
    tags: ["Next.js", "Personal Brand", "Responsive Design"],
  },
  {
    title: "Community Content Hub",
    status: "Ongoing",
    description:
      "A connected digital presence across YouTube, Reddit, X and Twitch, designed to make content easier to discover and follow.",
    tags: ["Community", "Social Media", "Creator Hub"],
  },
  {
    title: "Video & Stream Archive",
    status: "Growing",
    description:
      "A curated showcase of uploads, recent broadcasts, favourites and highlighted creator moments.",
    tags: ["YouTube", "Streaming", "Content Library"],
  },
];

export const contributions = [
  {
    number: "01",
    title: "Content Sharing",
    description:
      "Publishing video and live-stream experiences that give the community new moments to watch, share and discuss.",
  },
  {
    number: "02",
    title: "Community Engagement",
    description:
      "Maintaining social spaces where viewers can discover updates, interact and keep up with the creator journey.",
  },
  {
    number: "03",
    title: "Digital Projects",
    description:
      "Building a recognisable personal brand through web design, creative presentation and connected online platforms.",
  },
];

export const featuredVideos = [
  {
    id: "1UI4iI0Dlvs",
    title: "Featured Creator Stream",
    meta: "Live Stream",
  },
  {
    id: "QEtyZxE9B5U",
    title: "Community Special Broadcast",
    meta: "Featured Video",
  },
  {
    id: "OWZ6W7J3QmY",
    title: "Recent Channel Content",
    meta: "Recent Upload",
  },
];

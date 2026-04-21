export type NavItem = {
  labelKey: string;
  path: string;
};

export type StatItem = {
  value: string;
  labelKey: string;
};

export const navItems: NavItem[] = [
  { labelKey: "nav.home", path: "/" },
  { labelKey: "nav.about", path: "/about" },
  { labelKey: "nav.members", path: "/members" },
  { labelKey: "nav.faq", path: "/faq" },
  { labelKey: "nav.contact", path: "/contact" },
];

export const sideMenu = [
  "sideMenu.intro",
  "sideMenu.eServices",
  "sideMenu.membershipProcess",
  "sideMenu.notices",
  "sideMenu.regulations",
];

export const quickLinks = [
  "quickLinks.registrationGuide",
  "quickLinks.latestNotices",
  "quickLinks.docs",
  "quickLinks.opportunities",
];

export const stats: StatItem[] = [
  { value: "245+", labelKey: "stats.members" },
  { value: "58", labelKey: "stats.projects" },
  { value: "92%", labelKey: "stats.satisfaction" },
];

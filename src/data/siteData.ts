export type NavItem = {
  labelKey: string;
  path: string;
};

export type StatItem = {
  value: string;
  labelKey: string;
};

export type NewsItem = {
  typeKey: string;
  titleKey: string;
  dateKey: string;
  hasVisual: boolean;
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

export const newsItems: NewsItem[] = [
  {
    typeKey: "layout.news.item.1.type",
    titleKey: "layout.news.item.1.title",
    dateKey: "layout.news.item.1.date",
    hasVisual: true,
  },
  {
    typeKey: "layout.news.item.2.type",
    titleKey: "layout.news.item.2.title",
    dateKey: "layout.news.item.2.date",
    hasVisual: false,
  },
  {
    typeKey: "layout.news.item.3.type",
    titleKey: "layout.news.item.3.title",
    dateKey: "layout.news.item.3.date",
    hasVisual: true,
  },
];

export const sponsorKeys = [
  "layout.notice.sponsor.1",
  "layout.notice.sponsor.2",
  "layout.notice.sponsor.3",
];

export const stats: StatItem[] = [
  { value: "245+", labelKey: "stats.members" },
  { value: "58", labelKey: "stats.projects" },
  { value: "92%", labelKey: "stats.satisfaction" },
];

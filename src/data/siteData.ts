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

export type FaqItem = {
  questionKey: string;
  answerKey: string;
};

export type AboutInfoSection = {
  key: string;
  icon: "organization" | "strategy" | "focus" | "audience";
};

export type HomeSection = {
  id: string;
  labelKey: string;
  titleKey: string;
  descriptionKey: string;
  boxTitleKey: string;
  boxDescriptionKey: string;
};

export const navItems: NavItem[] = [
  { labelKey: "nav.home", path: "/" },
  { labelKey: "nav.about", path: "/about" },
  { labelKey: "nav.members", path: "/members" },
  { labelKey: "nav.faq", path: "/faq" },
  { labelKey: "nav.contact", path: "/contact" },
];

export const sideMenu = [
  "sideMenu.targetSectors",
  "sideMenu.supplyChains",
  "sideMenu.developmentRoadmap",
  "sideMenu.availableServices",
  "sideMenu.smeSupportPrograms",
  "sideMenu.successStories",
  "sideMenu.resourceArchive",
];

export const homeSections: HomeSection[] = [
  {
    id: "target-sectors",
    labelKey: "sideMenu.targetSectors",
    titleKey: "home.section.targetSectors.title",
    descriptionKey: "home.section.targetSectors.description",
    boxTitleKey: "home.section.targetSectors.boxTitle",
    boxDescriptionKey: "home.section.targetSectors.boxDescription",
  },
  {
    id: "supply-chains",
    labelKey: "sideMenu.supplyChains",
    titleKey: "home.section.supplyChains.title",
    descriptionKey: "home.section.supplyChains.description",
    boxTitleKey: "home.section.supplyChains.boxTitle",
    boxDescriptionKey: "home.section.supplyChains.boxDescription",
  },
  {
    id: "development-roadmap",
    labelKey: "sideMenu.developmentRoadmap",
    titleKey: "home.section.developmentRoadmap.title",
    descriptionKey: "home.section.developmentRoadmap.description",
    boxTitleKey: "home.section.developmentRoadmap.boxTitle",
    boxDescriptionKey: "home.section.developmentRoadmap.boxDescription",
  },
  {
    id: "available-services",
    labelKey: "sideMenu.availableServices",
    titleKey: "home.section.availableServices.title",
    descriptionKey: "home.section.availableServices.description",
    boxTitleKey: "home.section.availableServices.boxTitle",
    boxDescriptionKey: "home.section.availableServices.boxDescription",
  },
  {
    id: "sme-support-programs",
    labelKey: "sideMenu.smeSupportPrograms",
    titleKey: "home.section.smeSupportPrograms.title",
    descriptionKey: "home.section.smeSupportPrograms.description",
    boxTitleKey: "home.section.smeSupportPrograms.boxTitle",
    boxDescriptionKey: "home.section.smeSupportPrograms.boxDescription",
  },
  {
    id: "success-stories",
    labelKey: "sideMenu.successStories",
    titleKey: "home.section.successStories.title",
    descriptionKey: "home.section.successStories.description",
    boxTitleKey: "home.section.successStories.boxTitle",
    boxDescriptionKey: "home.section.successStories.boxDescription",
  },
  {
    id: "resource-archive",
    labelKey: "sideMenu.resourceArchive",
    titleKey: "home.section.resourceArchive.title",
    descriptionKey: "home.section.resourceArchive.description",
    boxTitleKey: "home.section.resourceArchive.boxTitle",
    boxDescriptionKey: "home.section.resourceArchive.boxDescription",
  },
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

export const faqItems: FaqItem[] = [
  {
    questionKey: "faq.item.1.question",
    answerKey: "faq.item.1.answer",
  },
  {
    questionKey: "faq.item.2.question",
    answerKey: "faq.item.2.answer",
  },
  {
    questionKey: "faq.item.3.question",
    answerKey: "faq.item.3.answer",
  },
  {
    questionKey: "faq.item.4.question",
    answerKey: "faq.item.4.answer",
  },
  {
    questionKey: "faq.item.5.question",
    answerKey: "faq.item.5.answer",
  },
  {
    questionKey: "faq.item.6.question",
    answerKey: "faq.item.6.answer",
  },
  {
    questionKey: "faq.item.7.question",
    answerKey: "faq.item.7.answer",
  },
  {
    questionKey: "faq.item.8.question",
    answerKey: "faq.item.8.answer",
  },
  {
    questionKey: "faq.item.9.question",
    answerKey: "faq.item.9.answer",
  },
  {
    questionKey: "faq.item.10.question",
    answerKey: "faq.item.10.answer",
  },
  {
    questionKey: "faq.item.11.question",
    answerKey: "faq.item.11.answer",
  },
];

export const aboutInfoSections: AboutInfoSection[] = [
  { key: "about.section.1", icon: "organization" },
  { key: "about.section.2", icon: "strategy" },
];

export const aboutObjectiveKeys = [
  "about.objective.1",
  "about.objective.2",
  "about.objective.3",
  "about.objective.4",
  "about.objective.5",
  "about.objective.6",
  "about.objective.7",
];

export const aboutEnterpriseAudienceKeys = [
  "about.enterpriseAudience.1",
  "about.enterpriseAudience.2",
  "about.enterpriseAudience.3",
];

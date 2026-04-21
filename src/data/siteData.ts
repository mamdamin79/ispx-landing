export type NavItem = {
  label: string;
  path: string;
};

export type StatItem = {
  value: string;
  label: string;
};

export const navItems: NavItem[] = [
  { label: "صفحه اصلی", path: "/" },
  { label: "درباره سامانه", path: "/about" },
  { label: "فهرست اعضا", path: "/members" },
  { label: "ثبت نام", path: "/register" },
  { label: "پرسش های متداول", path: "/faq" },
  { label: "ارتباط با ما", path: "/contact" },
];

export const sideMenu = [
  "معرفی سامانه",
  "خدمات الکترونیکی",
  "فرآیند عضویت",
  "اطلاعیه ها",
  "اسناد و مقررات",
];

export const quickLinks = [
  "راهنمای ثبت نام",
  "آخرین اطلاعیه ها",
  "مستندات",
  "فرصت های همکاری",
];

export const stats: StatItem[] = [
  { value: "۲۴۵+", label: "شرکت عضو" },
  { value: "۵۸", label: "پروژه فعال" },
  { value: "۹۲%", label: "رضایت کاربران" },
];

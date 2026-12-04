export interface NavItem { label: string; to: string; anchor?: boolean; }
export const mainNav: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/#about", anchor: true },
  { label: "Blog", to: "/blog" },
  { label: "Partner", to: "/#partner", anchor: true },
  { label: "Resources", to: "/#resources", anchor: true },
  { label: "Testimonies", to: "/#testimonies", anchor: true },
  { label: "Contact", to: "/contact" },
];
export const ctaNav: NavItem = { label: "Get Involved", to: "/#join", anchor: true };
export const footerNav = {
  explore: mainNav,
  resources: [
    { label: "Message Summaries", to: "/blog" },
    { label: "Listen", to: "/listen" },
    { label: "Ask a Question", to: "/contact" },
    { label: "Get Help", to: "/contact" },
  ],
  connect: [
    { label: "Join Our Mission", to: "/#join" },
    { label: "Get Help", to: "/contact" },
    { label: "Contact Us", to: "/contact" },
  ],
};

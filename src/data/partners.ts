
export interface Partner {
  name: string;
  image?: string;
  description?: string;
}

export const partners: Partner[] = [
  {
    name: "Ephesus Gatherings Worldwide",
    image: "/partners/ephesus-gatherings.png", 
  },
  {
    name: "Intimacy Fire Ministries",
    image: "/partners/intimacy-fire.png",
  },
];

export const partnerImage = "/partners/ephesus-partners.png";

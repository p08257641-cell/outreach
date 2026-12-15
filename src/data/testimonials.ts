export interface Testimonial {
  id: string;
  name: string;
  context: string;
  quote: string;
  category?: string;
}

export const testimonyCategories = [
  { id: "all", label: "All Testimonies" },
  { id: "student", label: "Student Stories" },
  { id: "healing", label: "Healing Testimonies" },
  { id: "volunteer", label: "Volunteer Stories" },
] as const;

export const testimonials: Testimonial[] = [
  {
    id: "sarah-nhyira-duncan",
    name: "Sarah Nhyira Duncan",
    context: "Labone SHS",
    quote:
      "The Ephesus team came to our school and their visit changed how I see myself. For the first time I understood that my life has purpose and that God has a plan for me. I am not the same person I was before they came.",
    category: "student",
  },
  {
    id: "healing-1",
    name: "Testimony #1",
    context: "Healing Testimony",
    quote:
      "I was having chest pain but as the man of God prayed for me I can feel some kind of relief.",
    category: "healing",
  },
  {
    id: "healing-2",
    name: "Testimony #2",
    context: "Healing Testimony",
    quote: "I was having back pain and waist pain but it is now gone.",
    category: "healing",
  },
  {
    id: "healing-3",
    name: "Testimony #3",
    context: "Healing Testimony",
    quote: "I was having headache but the pain is gone.",
    category: "healing",
  },
  {
    id: "healing-4",
    name: "Testimony #4",
    context: "Healing Testimony",
    quote: "I could not see clearly but by the grace of God I can see very well.",
    category: "healing",
  },
  {
    id: "healing-5",
    name: "Testimony #5",
    context: "Healing Testimony",
    quote: "I was having fever during the service but when he prayed for me it left.",
    category: "healing",
  },
  {
    id: "healing-6",
    name: "Testimony #6",
    context: "Healing Testimony",
    quote: "I was having a headache and catarrh but now they are all gone.",
    category: "healing",
  },
  {
    id: "healing-7",
    name: "Testimony #7",
    context: "Healing Testimony",
    quote: "I had a headache and chest pain but I am healed now.",
    category: "healing",
  },
  {
    id: "healing-8",
    name: "Testimony #8",
    context: "Healing Testimony",
    quote: "I had knee pain but the pain is gone.",
    category: "healing",
  },
  {
    id: "healing-9",
    name: "Testimony #9",
    context: "Healing Testimony",
    quote: "I was feeling an ache in my stomach but now I am okay.",
    category: "healing",
  },
  {
    id: "healing-10",
    name: "Testimony #10",
    context: "Healing Testimony",
    quote: "I had an headache but after the prayers it is gone.",
    category: "healing",
  },
  {
    id: "healing-11",
    name: "Testimony #11",
    context: "Healing Testimony",
    quote: "I had pain in my back but now I am feeling better.",
    category: "healing",
  },
  {
    id: "healing-12",
    name: "Testimony #12",
    context: "Healing Testimony",
    quote: "I had a pain in my left leg and could not walk well but I feel okay now.",
    category: "healing",
  },
  {
    id: "healing-13",
    name: "Testimony #13",
    context: "Healing Testimony",
    quote:
      "I had a consistent eye irritation but while Prophet was praying, I felt something going on and I believe it is gone and I thank God.",
    category: "healing",
  },
  {
    id: "healing-14",
    name: "Testimony #14",
    context: "Healing Testimony",
    quote:
      "I used to have stomach pains but as the man of God was praying, it just vanished.",
    category: "healing",
  },
  {
    id: "healing-15",
    name: "Testimony #15",
    context: "Healing Testimony",
    quote: "I had chest pains but now it is gone.",
    category: "healing",
  },
  {
    id: "healing-16",
    name: "Testimony #16",
    context: "Healing Testimony",
    quote: "I had a waist problem and a sore throat but it is gone.",
    category: "healing",
  },
  {
    id: "healing-17",
    name: "Testimony #17",
    context: "Healing Testimony",
    quote:
      "I got hurt on my knees so I could not move it in certain angles but after Pastor prayed for me, I can do that without feeling pain again.",
    category: "healing",
  },
  {
    id: "healing-18",
    name: "Testimony #18",
    context: "Healing Testimony",
    quote:
      "I have been having an eye ache for a week now and today I have been healed thanks to God.",
    category: "healing",
  },
  {
    id: "healing-19",
    name: "Testimony #19",
    context: "Healing Testimony",
    quote:
      "I had pain in my eye but now I am feeling better and my eye is not hurting.",
    category: "healing",
  },
  {
    id: "healing-20",
    name: "Testimony #20",
    context: "Healing Testimony",
    quote:
      "I have been having a headache for about ten years now but I believe I have been healed in Jesus’ name.",
    category: "healing",
  },
  {
    id: "healing-21",
    name: "Testimony #21",
    context: "Healing Testimony",
    quote:
      "I was experiencing persistent itchiness all over my body but so far I have not experienced it and I believe I am healed.",
    category: "healing",
  },
  {
    id: "healing-22",
    name: "Testimony #22",
    context: "Healing Testimony",
    quote:
      "Last week I began experiencing chest pains but glory be to God it is gone.",
    category: "healing",
  },
  {
    id: "healing-23",
    name: "Testimony #23",
    context: "Healing Testimony",
    quote:
      "I had a leg discrepancy (one leg was longer than the other) but my limbs have equalized in length and now I can walk straight.",
    category: "healing",
  },
  {
    id: "healing-24",
    name: "Testimony #24",
    context: "Healing Testimony",
    quote:
      "For about two years now, I have had two surgeries on my knee but when Pastor prayed for me, the pain has vanished.",
    category: "healing",
  },
];

export const featuredTestimony = testimonials[0];

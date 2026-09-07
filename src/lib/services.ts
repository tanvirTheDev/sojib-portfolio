export type Service = {
  title: string;
  description: string;
  /** Flattened export of the card's collage frame from Figma. */
  image: string;
};

export const SERVICES: Service[] = [
  {
    title: "UI UX Design",
    description:
      "Turn your ideas into designs that help to business growth. Our UI UX services create easy-to-use, eye-catching digital experiences that keep users engaged, improve satisfaction..",
    image: "/img/services/ui-ux.png",
  },
  {
    title: "Web Design",
    description:
      "Get a website that looks great and drives real results. With responsive, user-friendly design, your site will engage visitors, boost conversions, and enhance your brand's online presence..",
    image: "/img/services/web.png",
  },
  {
    title: "SaaS Dashboard Design",
    description:
      "Turn complex data into simple, powerful experiences that drive business growth. Our SaaS dashboard solutions create intuitive, scalable interfaces that help users manage data, track performance, and make smarter decisions.",
    image: "/img/services/saas.png",
  },
  {
    title: "Mobile App Design",
    description:
      "Get a mobile app that looks great and delivers a seamless user experience. With intuitive, user-friendly design, your app will engage users, simplify interactions, and drive meaningful results.",
    image: "/img/services/mobile.png",
  },
];

export const TOOLS = [
  { label: "Illustrator", icon: "/icons/tool-illustrator.svg" },
  { label: "xd", icon: "/icons/tool-xd.svg" },
  { label: "Figma", icon: "/icons/tool-figma.svg" },
  { label: "Framer", icon: "/icons/tool-framer.svg" },
] as const;

export type ServiceItem = {
  id: string;
  icon: string;
  desc: string;
  turnaround: string;
  startingAt: string;
};

export const SERVICES: ServiceItem[] = [
  {
    id: "Stitching",
    icon: "needle",
    desc: "Fresh bespoke stitching from your unstitched suit fabric with custom lining & piping.",
    turnaround: "5–7 days",
    startingAt: "₹850",
  },
  {
    id: "Alteration",
    icon: "shears",
    desc: "Precision fitting, length adjustments, sleeve tailoring, and comfort reshaping.",
    turnaround: "24–48 hrs",
    startingAt: "₹250",
  },
  {
    id: "Custom Suit Design",
    icon: "mannequin",
    desc: "Your festive sketch or inspiration brought to life — Anarkali, Sharara, or Patiala.",
    turnaround: "7–10 days",
    startingAt: "₹1,450",
  },
  {
    id: "Blouse / Dupatta Work",
    icon: "lace",
    desc: "Bridal blouse padding, gota-patti edging, lace attachment, tassels & pico finishing.",
    turnaround: "3–5 days",
    startingAt: "₹550",
  },
];

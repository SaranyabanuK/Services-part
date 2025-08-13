import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  {
    id: 1,
    title: "Expert Coder",
    description:
      "Our developers are highly skilled and experienced professionals in the field of software development. Everyone has honed their coding skills through years of practice.",
    icon: "/icons/Expert-Coder.png", 
  },
  {
    id: 2,
    title: "Creative Designer",
    description:
      "Our designers are professional who combine artistic skills with technical knowledge to create visually appealing and innovative designs.",
    icon: "/icons/Creative-Designer.png",
  },
  {
    id: 3,
    title: "Blockchain Development",
    description:
      "Blockchain development refers to the process of creating and implementing applications, platforms, or systems based on blockchain technology.",
    icon: "/icons/Blockchain-Developer.png",
  },
  {
    id: 4,
    title: "Social Marketer",
    description:
      "OOur social media marketer, is a professional who specializes in using social media platforms to promote products, services, and brands.",
    icon: "/icons/Social-Marketer.png",
  },
  {
    id: 5,
    title: "SEO Expert",
    description:
      "Our Search Engine Optimization expert, is a professional who specializes in optimizing websites to improve their visibility and ranking on search engine results pages.",
    icon: "/icons/SEO-Expert.png",
  },
  {
    id: 6,
    title: "24/7 Support",
    description:
      "Our 24/7 support team is offering to continuous assistance and service provided by a company to its customers or users around the clock, 24 hours a day and 7 days a week.",
    icon: "/icons/ts-Support.png",
  },
];

export const servicesSlice = createSlice({
  name: "services",
  initialState,
  reducers: {},
});

export default servicesSlice.reducer;

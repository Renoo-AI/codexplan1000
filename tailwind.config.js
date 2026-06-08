/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171412",
        clay: "#8f5f4a",
        silk: "#f8f3ef",
        pearl: "#fffaf7",
        sage: "#597267",
        rosewood: "#9f4f55",
        gold: "#b58a48",
      },
      boxShadow: {
        soft: "0 18px 60px rgba(39, 27, 19, 0.12)",
      },
      opacity: {
        6: "0.06",
        8: "0.08",
        12: "0.12",
        14: "0.14",
        18: "0.18",
        28: "0.28",
        58: "0.58",
        62: "0.62",
        64: "0.64",
        65: "0.65",
        66: "0.66",
        68: "0.68",
        72: "0.72",
        74: "0.74",
        78: "0.78",
        82: "0.82",
        88: "0.88",
        92: "0.92",
      },
    },
  },
  plugins: [],
};

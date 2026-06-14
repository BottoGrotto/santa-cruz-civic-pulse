import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        harbor: "#0a1620",
        kelp: "#12372f",
        tide: "#58c4c7",
        civic: "#e9b44c",
        reef: "#ecf7f6",
        fog: "#9fb4bd",
        ember: "#ff6b4a"
      },
      boxShadow: {
        civic: "0 24px 70px rgba(0, 0, 0, 0.32)"
      }
    }
  },
  plugins: []
};

export default config;

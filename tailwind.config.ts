import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 18px 60px rgba(15, 23, 42, 0.08)",
      },
      colors: {
        professional: {
          ink: "#202124",
          muted: "#5f6368",
          line: "#d9dce1",
          paper: "#f7f7f5",
          accent: "#256b5d",
        },
      },
    },
  },
  plugins: [],
};

export default config;

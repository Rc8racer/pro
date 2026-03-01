/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#116AEF",
          dark: "#1d4ed8",
          light: "#5B9DFF",
        },
      },
    },
  },
  plugins: [],
};

export default config;

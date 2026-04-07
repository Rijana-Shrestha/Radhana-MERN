/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#145faf",
        secondary: "#D93A6A",
      },
      fontFamily: {
        main: ['"Playfair Display"', "serif"],
        sub: ['"Poppins"', "sans-serif"],
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        scroll: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        fadeInUp: "fadeInUp 0.7s ease forwards",
        float: "float 5s ease-in-out infinite",
        scroll: "scroll 30s linear infinite",
      },
    },
  },
  plugins: [],
};

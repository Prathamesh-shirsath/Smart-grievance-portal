/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        urgent: "#EF4444",
        pending: "#F59E0B",
        review: "#3B82F6",
        success: "#22C55E",
        background: "#F8FAFC",
      },
    },
  },
  plugins: [],
};
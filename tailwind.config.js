/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Custom color palette for Campus Alert System
        navy: {
          DEFAULT: "#1E3A8A", // Primary Brand Color
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
          950: "#172554",
        },
        success: {
          DEFAULT: "#22C55E", // Action Color (Green)
          light: "#4ade80",
          dark: "#16a34a",
        },
        danger: {
          DEFAULT: "#EF4444", // Negative Action (Red)
          light: "#f87171",
          dark: "#dc2626",
        },
        // Semantic colors for Light/Dark modes
        background: {
          light: "#F8FAFC", // Slate-50
          dark: "#0F172A",  // Slate-900
        },
        surface: {
          light: "#FFFFFF",
          dark: "#1E293B",  // Slate-800
        },
        text: {
          primary: {
            light: "#0F172A", // Slate-900
            dark: "#F1F5F9",  // Slate-100
          },
          secondary: {
            light: "#64748B", // Slate-500
            dark: "#94A3B8",  // Slate-400
          }
        }
      }
    },
  },
  plugins: [],
}

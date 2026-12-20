import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  config: { initialColorMode: "dark", useSystemColorMode: false },
  fonts: {
    heading: "'Manrope', 'Segoe UI', sans-serif",
    body: "'Inter', 'Segoe UI', sans-serif",
  },
  colors: {
    gray: {
      50: "#f7fafc",
      100: "#edf2f7",
      200: "#e2e8f0",
      300: "#cbd5e0",
      400: "#a0aec0",
      500: "#718096",
      600: "#4a5568",
      700: "#2d3748",
      800: "#1a202c",
      900: "#10151f",
      950: "#0d0d10",
    },
  },
  styles: {
    global: {
      body: { bg: "#0d0d10", color: "#edf2f7" },
      "*": { boxSizing: "border-box" },
      "::selection": { bg: "orange.400", color: "gray.950" },
    },
  },
});

export default theme;

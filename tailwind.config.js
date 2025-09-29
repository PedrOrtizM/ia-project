// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}", // analiza templates Angular/Ionic
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"], // fuente principal
        display: ["Roboto", "sans-serif"], // fuente secundaria para elementos específicos
      },
      fontSize: {
        // Sistema tipográfico basado en análisis de Figma
        xs: ["0.75rem", { lineHeight: "1rem" }],     // 12px - texto muy pequeño
        sm: ["0.875rem", { lineHeight: "1.25rem" }], // 14px - texto secundario, etiquetas
        base: ["1rem", { lineHeight: "1.5rem" }],   // 16px - texto de cuerpo principal
        lg: ["1.125rem", { lineHeight: "1.75rem" }], // 18px - subtítulos, títulos de sección
        xl: ["1.25rem", { lineHeight: "1.75rem" }],  // 20px - texto grande
        "2xl": ["1.5rem", { lineHeight: "2rem" }],   // 24px - títulos principales
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }], // 30px - títulos grandes
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }], // 36px - números destacados
        "5xl": ["3rem", { lineHeight: "1" }],        // 48px - títulos muy grandes
      },
      fontWeight: {
        light: 300,
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
      },
      colors: {
        // Sistema de colores centralizado basado en análisis de Figma
        primary: {
          50: "#EFF6FF",
          100: "#DBEAFE", 
          200: "#BFDBFE",  // Fondo de chips azules
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#193CB8",  // Color primario de marca
          900: "#152A9E",  // Hover del primario
        },
        secondary: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#F59E0B",
          600: "#E17100",  // Color secundario/acción
          700: "#D06600",  // Hover del secundario
          800: "#B45309",
          900: "#92400E",
        },
        success: {
          50: "#ECFDF5",
          100: "#D1FAE5",  // Fondo de chips verdes
          200: "#A7F3D0",
          300: "#6EE7B7",
          400: "#34D399",
          500: "#10B981",
          600: "#059669",  // Indicadores positivos
          700: "#047857",
          800: "#065F46",
          900: "#064E3B",  // Texto en chips verdes
        },
        text: {
          primary: "#364153",    // Color principal de texto
          secondary: "#374151",  // Color alternativo de texto
          muted: "#99A1AF",      // Placeholders y texto secundario
          inverse: "#FFFFFF",   // Texto sobre fondos oscuros
        },
        background: {
          primary: "#FFFFFF",    // Fondo principal
          secondary: "#F9FAFB", // Fondo secundario
          tertiary: "#F3F4F6",  // Fondo terciario
        },
        border: {
          primary: "#E5E7EB",   // Bordes principales
          secondary: "#D1D5DB", // Bordes secundarios
          focus: "#193CB8",     // Bordes de foco
        },
        // Colores específicos del diseño
        brand: {
          blue: "#193CB8",      // Azul de marca
          orange: "#E17100",    // Naranja de marca
          green: "#059669",    // Verde de éxito
        },
        // Mantener compatibilidad con Tailwind estándar
        gray: {
          50: "#F9FAFB",
          100: "#F3F4F6",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#99A1AF",  // Placeholders
          500: "#6B7280",
          600: "#4B5563",
          700: "#364153",  // Color principal de texto
          800: "#1F2937",
          900: "#111827",
        },
        blue: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",  // Fondo de chips
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#193CB8",  // Color primario
          900: "#152A9E",  // Hover
        },
        amber: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#F59E0B",
          600: "#E17100",  // Color secundario
          700: "#D06600",  // Hover
          800: "#B45309",
          900: "#92400E",
        },
        emerald: {
          50: "#ECFDF5",
          100: "#D1FAE5",  // Fondo de chips
          200: "#A7F3D0",
          300: "#6EE7B7",
          400: "#34D399",
          500: "#10B981",
          600: "#059669",  // Indicadores positivos
          700: "#047857",
          800: "#065F46",
          900: "#064E3B",  // Texto en chips
        },
      },
      letterSpacing: {
        tight: "-0.025em",
        normal: "0em",
        wide: "0.025em",
        wider: "0.05em",
        widest: "0.1em",
        // Espaciado específico identificado en Figma
        "figma-sm": "0.25px", // Para texto pequeño con tracking específico
      },
      lineHeight: {
        // Line heights específicos basados en análisis de Figma
        "figma-tight": "1.1",    // Para títulos grandes
        "figma-normal": "1.25",  // Para texto de 14px
        "figma-relaxed": "1.5",  // Para texto de 16px
        "figma-loose": "1.75",   // Para texto de 18px
        "figma-extra": "2",      // Para texto de 24px
      },
    },
  },
  plugins: [],
};

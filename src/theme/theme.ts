import { createTheme } from "@mui/material/styles";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";

/**
 * SkillTrail Custom Theme
 * 
 * Design Direction: "Trail/Journey" motif
 * - Paper white background with ink navy text
 * - Pine green for growth/progress
 * - Amber for streak energy/excitement
 * - Clay red for errors/incorrect answers
 * - Playful, rounded shapes for friendly feel
 */

const theme = createTheme({
  palette: {
    primary: {
      main: "#1F8A5F", // Pine green (growth)
      light: "#4DB896",
      dark: "#156B42",
      contrastText: "#FCFBF8",
    },
    secondary: {
      main: "#F5A623", // Amber (streak/energy)
      light: "#F7B846",
      dark: "#E69400",
      contrastText: "#1B2430",
    },
    error: {
      main: "#E15554", // Clay red (incorrect)
      light: "#E87878",
      dark: "#B83333",
      contrastText: "#FCFBF8",
    },
    warning: {
      main: "#F5A623", // Amber
      light: "#F7B846",
      dark: "#E69400",
      contrastText: "#1B2430",
    },
    success: {
      main: "#1F8A5F", // Pine green
      light: "#4DB896",
      dark: "#156B42",
      contrastText: "#FCFBF8",
    },
    background: {
      default: "#FCFBF8", // Paper white\n      paper: "#FFFFFF",\n    },\n    text: {\n      primary: \"#1B2430\", // Ink navy\n      secondary: \"#6B7682\",\n      disabled: \"#A5ABAD\",\n    },\n    divider: \"#E5E0D8\",\n  },\n  typography: {\n    fontFamily:\n      '\"Inter\", \"Roboto\", \"Helvetica\", \"Arial\", sans-serif',\n    h1: {\n      fontFamily: '\"Space Grotesk\", sans-serif',\n      fontSize: \"3rem\",\n      fontWeight: 700,\n      lineHeight: 1.2,\n      letterSpacing: \"-0.02em\",\n    },\n    h2: {\n      fontFamily: '\"Space Grotesk\", sans-serif',\n      fontSize: \"2.25rem\",\n      fontWeight: 700,\n      lineHeight: 1.3,\n      letterSpacing: \"-0.01em\",\n    },\n    h3: {\n      fontFamily: '\"Space Grotesk\", sans-serif',\n      fontSize: \"1.875rem\",\n      fontWeight: 600,\n      lineHeight: 1.3,\n    },\n    h4: {\n      fontFamily: '\"Space Grotesk\", sans-serif',\n      fontSize: \"1.5rem\",\n      fontWeight: 600,\n      lineHeight: 1.4,\n    },\n    h5: {\n      fontFamily: '\"Space Grotesk\", sans-serif',\n      fontSize: \"1.25rem\",\n      fontWeight: 600,\n      lineHeight: 1.4,\n    },\n    h6: {\n      fontFamily: '\"Space Grotesk\", sans-serif',\n      fontSize: \"1rem\",\n      fontWeight: 600,\n      lineHeight: 1.5,\n    },\n    body1: {\n      fontSize: \"1rem\",\n      fontWeight: 400,\n      lineHeight: 1.6,\n    },\n    body2: {\n      fontSize: \"0.875rem\",\n      fontWeight: 400,\n      lineHeight: 1.57,\n    },\n    button: {\n      fontFamily: '\"Space Grotesk\", sans-serif',\n      fontSize: \"0.875rem\",\n      fontWeight: 600,\n      textTransform: \"none\",\n      letterSpacing: \"0.02em\",\n    },\n    caption: {\n      fontSize: \"0.75rem\",\n      fontWeight: 500,\n      lineHeight: 1.66,\n    },\n  },\n  shape: {\n    borderRadius: 12, // Rounded corners for friendly feel\n  },\n  components: {\n    MuiButton: {\n      styleOverrides: {\n        root: {\n          borderRadius: 12,\n          padding: \"12px 24px\",\n          fontSize: \"0.875rem\",\n          fontWeight: 600,\n          textTransform: \"none\",\n          boxShadow: \"0 2px 4px rgba(27, 36, 48, 0.08)\",\n          transition: \"all 0.2s ease\",\n          \"&:hover\": {\n            boxShadow: \"0 4px 8px rgba(27, 36, 48, 0.12)\",\n          },\n          \"&:active\": {\n            transform: \"scale(0.98)\",\n            boxShadow: \"0 1px 2px rgba(27, 36, 48, 0.06)\",\n          },\n        },\n        contained: {\n          backgroundColor: \"#1F8A5F\",\n          color: \"#FCFBF8\",\n          \"&:hover\": {\n            backgroundColor: \"#156B42\",\n          },\n        },\n        outlined: {\n          borderColor: \"#E5E0D8\",\n          color: \"#1B2430\",\n          \"&:hover\": {\n            backgroundColor: \"rgba(31, 138, 95, 0.04)\",\n            borderColor: \"#1F8A5F\",\n          },\n        },\n        sizeLarge: {\n          padding: \"16px 32px\",\n          fontSize: \"1rem\",\n        },\n      },\n    },\n    MuiCard: {\n      styleOverrides: {\n        root: {\n          borderRadius: 12,\n          border: \"1px solid #E5E0D8\",\n          boxShadow: \"0 2px 8px rgba(27, 36, 48, 0.06)\",\n          transition: \"all 0.3s ease\",\n          \"&:hover\": {\n            boxShadow: \"0 8px 16px rgba(27, 36, 48, 0.12)\",\n            borderColor: \"#1F8A5F\",\n            transform: \"translateY(-4px)\",\n          },\n        },\n      },\n    },\n    MuiTextField: {\n      styleOverrides: {\n        root: {\n          \"& .MuiOutlinedInput-root\": {\n            borderRadius: 12,\n            backgroundColor: \"#FCFBF8\",\n            \"&:hover fieldset\": {\n              borderColor: \"#1F8A5F\",\n            },\n          },\n        },\n      },\n    },\n    MuiChip: {\n      styleOverrides: {\n        root: {\n          borderRadius: 20,\n          fontWeight: 500,\n        },\n      },\n    },\n    MuiAppBar: {\n      styleOverrides: {\n        root: {\n          backgroundColor: \"#FCFBF8\",\n          color: \"#1B2430\",\n          boxShadow: \"0 2px 8px rgba(27, 36, 48, 0.06)\",\n          borderBottom: \"1px solid #E5E0D8\",\n        },\n      },\n    },\n  },\n});\n\nexport default theme;\n
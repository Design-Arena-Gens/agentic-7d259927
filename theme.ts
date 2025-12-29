import { experimental_extendTheme as extendTheme } from "@mui/material/styles";

export const theme = extendTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#7c3aed"
        },
        secondary: {
          main: "#14b8a6"
        },
        background: {
          default: "#f5f5f5",
          paper: "#ffffff"
        }
      }
    }
  },
  typography: {
    fontFamily: "var(--font-roboto)",
    h4: {
      fontWeight: 600
    },
    h5: {
      fontWeight: 500
    }
  },
  shape: {
    borderRadius: 16
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true
      },
      styleOverrides: {
        root: {
          borderRadius: 9999
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24
        }
      }
    }
  }
});

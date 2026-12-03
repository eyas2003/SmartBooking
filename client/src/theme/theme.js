import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#2563EB"
        },
        secondary: {
            main: "#14B8A6"
        },
        background: {
            default: "#F8FAFC",
            paper: "#FFFFFF"
        },
        text: {
            primary: "#0F172A",
            secondary: "#64748B"
        },
        success: {
            main: "#16A34A"
        },
        error: {
            main: "#DC2626"
        }
    },

    typography: {
        fontFamily: "Arial, sans-serif",
        h1: {
            fontWeight: 800
        },
        h2: {
            fontWeight: 700
        },
        h3: {
            fontWeight: 700
        },
        h4: {
            fontWeight: 700
        },
        h5: {
            fontWeight: 600
        },
        h6: {
            fontWeight: 600
        },
        button: {
            textTransform: "none",
            fontWeight: 600
        }
    },

    shape: {
        borderRadius: 12
    },

    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    padding: "10px 24px",
                    boxShadow: "none"
                }
            }
        },

        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.06)"
                }
            }
        },

        MuiTextField: {
            defaultProps: {
                fullWidth: true,
                variant: "outlined"
            }
        },

        MuiAppBar: {
            styleOverrides: {
                root: {
                    boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
                }
            }
        }
    }
});

export default theme;
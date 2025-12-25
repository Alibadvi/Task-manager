import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    palette: {
        mode: "dark",
        primary: { main: "#7c3aed" },
        secondary: { main: "#22c55e" },
        background: {
            default: "#0b1220",
            paper: "rgba(255,255,255,0.06)",
        },
        text: {
            primary: "rgba(255,255,255,0.92)",
            secondary: "rgba(255,255,255,0.70)",
        },
        divider: "rgba(255,255,255,0.12)",
    },

    shape: { borderRadius: 16 },

    typography: {
        fontFamily: [
            "Inter",
            "system-ui",
            "-apple-system",
            "Segoe UI",
            "Roboto",
            "Arial",
            "sans-serif",
        ].join(","),
        h4: { fontWeight: 950, letterSpacing: -0.6 },
        h6: { fontWeight: 900, letterSpacing: -0.2 },
        button: { textTransform: "none", fontWeight: 800 },
    },

    components: {
        MuiCssBaseline: {
            styleOverrides: {
                "html, body, #root": {
                    height: "100%",
                },
                body: {
                    margin: 0,
                    colorScheme: "dark",
                    background:
                        "radial-gradient(900px 500px at 15% 10%, rgba(124,58,237,0.35), transparent 60%)," +
                        "radial-gradient(700px 450px at 85% 20%, rgba(34,197,94,0.22), transparent 60%)," +
                        "radial-gradient(900px 700px at 50% 100%, rgba(59,130,246,0.18), transparent 60%)," +
                        "#0b1220",
                    backgroundAttachment: "fixed",
                    backgroundRepeat: "no-repeat",
                },
            },
        },


        MuiPaper: {
            styleOverrides: {
                root: {
                    border: "1px solid rgba(255,255,255,0.12)",
                    backdropFilter: "blur(10px)",
                },
            },
        },

        MuiTextField: {
            defaultProps: {
                fullWidth: true,
                variant: "outlined",
                size: "small",
            },
        },

        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: 14,
                },
            },
        },

        MuiButton: {
            defaultProps: {
                disableElevation: true,
            },
            styleOverrides: {
                root: {
                    borderRadius: 14,
                    paddingInline: 16,
                    paddingBlock: 10,
                },
            },
        },

        MuiChip: {
            styleOverrides: {
                root: { borderRadius: 12 },
            },
        },

        MuiToggleButtonGroup: {
            styleOverrides: {
                root: { borderRadius: 14, overflow: "hidden" },
            },
        },

        MuiToggleButton: {
            styleOverrides: {
                root: {
                    borderRadius: 0,
                    paddingInline: 14,
                    paddingBlock: 8,
                    fontWeight: 800,
                },
            },
        },

        MuiCheckbox: {
            defaultProps: {
                size: "small",
            },
        },

        MuiListItem: {
            styleOverrides: {
                root: {
                    borderRadius: 14,
                },
            },
        },

        MuiDivider: {
            styleOverrides: {
                root: { borderColor: "rgba(255,255,255,0.12)" },
            },
        },
    },
});

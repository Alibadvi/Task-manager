import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import ChecklistIcon from "@mui/icons-material/Checklist";

export default function Header() {
  return (
    <AppBar
      position="static"
      elevation={0}
      color="transparent"
      sx={{
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 3,
        mb: 2,
        backdropFilter: "blur(10px)",
      }}
    >
      <Toolbar sx={{ px: 2, py: 1.25, minHeight: "unset" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              display: "grid",
              placeItems: "center",
              background:
                "linear-gradient(135deg, rgba(124,58,237,0.35), rgba(34,197,94,0.18))",
              border: "1px solid rgba(255,255,255,0.14)",
            }}
          >
            <ChecklistIcon />
          </Box>

          <Box>
            <Typography variant="h6" sx={{ fontWeight: 950, lineHeight: 1.1 }}>
              Task Manager
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.72 }}>
              Fast CRUD • Filter • Drag & drop
            </Typography>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

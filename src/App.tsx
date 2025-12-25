import { Container, Stack, Typography, Box, Paper, Divider } from "@mui/material";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";

export default function App() {
  return (
    <Box sx={{ minHeight: "100vh", py: { xs: 3, sm: 5 } }}>
      <Container maxWidth="md">
        <Header />

        <Paper
          sx={{
            p: { xs: 2, sm: 3 },
            borderRadius: 4,
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background:
                "linear-gradient(135deg, rgba(124,58,237,0.12), rgba(34,197,94,0.06), transparent 60%)",
            },
          }}
        >
          <Box sx={{ position: "relative" }}>
            <Box sx={{ mb: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 950 }}>
                Task Manager
              </Typography>
              <Typography variant="body1" sx={{ mt: 0.5, opacity: 0.78 }}>
                Add tasks, mark complete, filter, and drag to reorder.
              </Typography>
            </Box>

            <Stack spacing={2}>
              <TaskForm />
              <FilterBar />
              <TaskList />
            </Stack>

            <Divider sx={{ mt: 2.5, opacity: 0.15 }} />

            <Typography variant="caption" sx={{ display: "block", mt: 1.5, opacity: 0.6 }}>
              Built with React + TypeScript + Redux Toolkit + MUI
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

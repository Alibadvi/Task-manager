import {
  Paper,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  Chip,
  Button,
  Divider,
} from "@mui/material";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { clearCompleted, setFilter } from "../features/tasks/tasksSlice";
import { selectFilter, selectStats } from "../features/tasks/selectors";

export default function FilterBar() {
  const dispatch = useAppDispatch();
  const filter = useAppSelector(selectFilter);
  const stats = useAppSelector(selectStats);

  return (
    <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
      <Stack spacing={1.5}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          alignItems={{ xs: "stretch", sm: "center" }}
          justifyContent="space-between"
        >
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
            <Typography variant="h6" sx={{ fontWeight: 900, mr: 0.5 }}>
              Tasks
            </Typography>
            <Chip size="small" label={`Total: ${stats.total}`} sx={{ borderRadius: 2 }} />
            <Chip size="small" label={`Active: ${stats.active}`} sx={{ borderRadius: 2 }} />
            <Chip
              size="small"
              label={`Completed: ${stats.completed}`}
              color={stats.completed ? "success" : "default"}
              variant={stats.completed ? "filled" : "outlined"}
              sx={{ borderRadius: 2 }}
            />
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center" justifyContent="flex-end">
            <Button
              size="small"
              variant="outlined"
              startIcon={<DeleteSweepIcon />}
              disabled={stats.completed === 0}
              onClick={() => dispatch(clearCompleted())}
              sx={{ borderRadius: 2 }}
            >
              Clear completed
            </Button>
          </Stack>
        </Stack>

        <Divider sx={{ opacity: 0.2 }} />

        <ToggleButtonGroup
          value={filter}
          exclusive
          onChange={(_, val) => {
            if (!val) return;
            dispatch(setFilter(val));
          }}
          size="small"
          sx={{
            "& .MuiToggleButton-root": { borderRadius: 2, px: 2 },
          }}
        >
          <ToggleButton value="all">All</ToggleButton>
          <ToggleButton value="active">Not completed</ToggleButton>
          <ToggleButton value="completed">Completed</ToggleButton>
        </ToggleButtonGroup>
      </Stack>
    </Paper>
  );
}

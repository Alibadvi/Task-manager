import { useMemo, useState } from "react";
import { Box, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import { useAppDispatch } from "../app/hooks";
import { addTask } from "../features/tasks/tasksSlice";
import AddIcon from "@mui/icons-material/Add";

export default function TaskForm() {
  const dispatch = useAppDispatch();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const canAdd = useMemo(() => title.trim().length > 0, [title]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canAdd) return;

    dispatch(addTask({ title, description }));
    setTitle("");
    setDescription("");
  };

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" sx={{ mb: 1 }}>
        Add a Task
      </Typography>

      <Box component="form" onSubmit={onSubmit}>
        <Stack spacing={1.5}>
          <TextField
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            autoFocus
            inputProps={{ maxLength: 80 }}
          />
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            multiline
            minRows={3}
            inputProps={{ maxLength: 300 }}
          />

          <Button
            type="submit"
            variant="contained"
            startIcon={<AddIcon />}
            disabled={!canAdd}
          >
            Add
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
}

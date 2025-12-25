import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import {
  Checkbox,
  IconButton,
  ListItem,
  ListItemText,
  Paper,
  Stack,
  Chip,
  Box,
  Tooltip,
} from "@mui/material";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";

import { useAppDispatch } from "../app/hooks";
import { toggleTask } from "../features/tasks/tasksSlice";
import type { Task } from "../features/tasks/types";

type Props = {
  task: Task;
  disableDrag?: boolean;
};

export default function TaskItem({ task, disableDrag }: Props) {
  const dispatch = useAppDispatch();

  const sortable = useSortable({
    id: task.id,
    disabled: !!disableDrag,
  });

  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = sortable;

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.85 : 1,
  };

  return (
    <Paper
      ref={setNodeRef}
      style={style}
      variant="outlined"
      sx={{
        mb: 1,
        borderRadius: 3,
        overflow: "hidden",
        transition: "transform 120ms ease, box-shadow 120ms ease",
        boxShadow: isDragging ? 6 : 0,
        "&:hover": { boxShadow: 3 },
      }}
    >
      <ListItem
        sx={{
          py: 1.25,
          px: 1.5,
          gap: 1,
          alignItems: "flex-start",
        }}
        secondaryAction={
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip
              size="small"
              label={task.completed ? "Completed" : "Active"}
              color={task.completed ? "success" : "default"}
              variant={task.completed ? "filled" : "outlined"}
              sx={{ borderRadius: 2 }}
            />

            <Tooltip title={disableDrag ? "Reorder available in “All” view" : "Drag to reorder"}>
              <span>
                <IconButton
                  ref={setActivatorNodeRef}
                  {...attributes}
                  {...listeners}
                  edge="end"
                  aria-label="drag"
                  size="small"
                  disabled={!!disableDrag}
                  sx={{
                    borderRadius: 2,
                    opacity: disableDrag ? 0.35 : 0.85,
                  }}
                >
                  <DragIndicatorIcon />
                </IconButton>
              </span>
            </Tooltip>
          </Stack>
        }
      >
        <Checkbox
          checked={task.completed}
          onChange={() => dispatch(toggleTask(task.id))}
          sx={{ mt: 0.2 }}
        />

        <Box sx={{ flex: 1, pr: 9 }}>
          <ListItemText
            primary={task.title}
            secondary={task.description || "No description"}
            primaryTypographyProps={{
              sx: {
                fontWeight: 900,
                letterSpacing: -0.2,
                textDecoration: task.completed ? "line-through" : "none",
                opacity: task.completed ? 0.75 : 1,
              },
            }}
            secondaryTypographyProps={{
              sx: { opacity: 0.72, mt: 0.35, lineHeight: 1.4 },
            }}
          />
        </Box>
      </ListItem>
    </Paper>
  );
}

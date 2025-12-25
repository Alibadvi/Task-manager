import { List, Typography, Paper, Stack, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { selectFilter, selectVisibleTasks } from "../features/tasks/selectors";
import { reorderTasks } from "../features/tasks/tasksSlice";
import TaskItem from "./TaskItem";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";

export default function TaskList() {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector(selectVisibleTasks);
  const filter = useAppSelector(selectFilter);

  const canReorder = filter === "all" && tasks.length > 1;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const onDragEnd = (event: DragEndEvent) => {
    if (!canReorder) return;
    const { active, over } = event;
    if (!over) return;
    if (active.id === over.id) return;

    dispatch(
      reorderTasks({ activeId: String(active.id), overId: String(over.id) })
    );
  };

  if (!tasks.length) {
    return (
      <Paper variant="outlined" sx={{ p: 4, borderRadius: 3 }}>
        <Stack spacing={1.25} alignItems="flex-start">
          <Typography variant="h6" sx={{ fontWeight: 900 }}>
            No tasks yet
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8, maxWidth: 520 }}>
            Add your first task above. Keep it small, ship it, move on.
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Add a task
          </Button>
        </Stack>
      </Paper>
    );
  }

  return (
    <Paper variant="outlined" sx={{ p: 1.25, borderRadius: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 1, pb: 1 }}>
        <Typography variant="body2" sx={{ opacity: 0.75 }}>
          {canReorder ? (
            <>
              Tip: drag <DragIndicatorIcon sx={{ fontSize: 16, verticalAlign: "text-bottom" }} /> to reorder
            </>
          ) : (
            "Reordering is available in “All” view"
          )}
        </Typography>
      </Stack>

      {canReorder ? (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={onDragEnd}
        >
          <SortableContext
            items={tasks.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <List disablePadding>
              {tasks.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </List>
          </SortableContext>
        </DndContext>
      ) : (
        <List disablePadding>
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} disableDrag />
          ))}
        </List>
      )}
    </Paper>
  );
}

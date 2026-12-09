import { useState } from "react";
import type { SelectedTaskType } from "../components/TasksDetails";

export const useTrackDetail = () => {
  const [selectedTask, setSelectedTask] = useState<SelectedTaskType | null>(null);
  return { selectedTask, setSelectedTask };
};

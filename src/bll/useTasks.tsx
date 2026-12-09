import { useState, useEffect } from "react";
import { getTasks } from "../dal/api";
import type { taskType } from "../components/TaskItem";

export const useTasks = () => {
  const [tasks, setTasks] = useState<null | Array<taskType>>(null);

  useEffect(() => {
    getTasks().then((json) => setTasks(json.data));
  }, []);

  return { tasks };
};

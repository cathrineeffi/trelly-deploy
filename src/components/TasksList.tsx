import { TaskItem } from "./TaskItem";
import { useTasks } from "../bll/useTasks";
import styles from './TasksList.module.css';

type Props = {
  handleSelectList: (arg0: string, srg1: string) => void
  selectedTaskId: string | null
}

export const TasksList = ({ handleSelectList, selectedTaskId }: Props) => {

  const { tasks } = useTasks();

  function onSelectTask(id: string, boardId: string) {
    handleSelectList(id, boardId);
  }

  if (tasks === null) return "Загрузка..."

  if (tasks.length === 0) return "Задачи отсутствуют"

  return (
    <ul className={styles.list}>
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} selectedTaskId={selectedTaskId} onSelectTask={onSelectTask} />
      ))}
    </ul>
  );
};

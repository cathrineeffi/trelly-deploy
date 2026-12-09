import styles from './TasksList.module.css'
import clsx from "clsx";

function getPriorityBackground(priority: number) {
  switch (priority) {
    case 0:
      return '#ffffff';
    case 1:
      return '#ffd7b5';
    case 2:
      return '#ffb38a';
    case 3:
      return '#ff9248';
    case 4:
      return '#ff6700';
    default:
      return undefined;
  }
}

export type taskType = {
  id: string
  attributes: {
    title: string,
    description: string,
    priority: number,
    status: number,
    addedAt:string
  }
  relationships: {
    board: {
      data: {
        id: string
      }
    }
  }
}

type Props = {
  task: taskType
  selectedTaskId: string | null
  onSelectTask: (arg0: string, arg1: string) => void
}

export const TaskItem = ({ task, selectedTaskId, onSelectTask }: Props) => {
  return (
    <li className={clsx(styles.listItem, (selectedTaskId === task.id) && styles.selected)} style={{
      background: getPriorityBackground(task.attributes.priority),
    }}
      onClick={() => onSelectTask(task.id, task.relationships.board.data.id)}
    >
        <input type="checkbox" checked={task.attributes.status === 2} />
        <strong style={{ textDecorationLine: task.attributes.status === 2 ? 'line-through' : 'none' }}>{task.attributes.title}</strong>&nbsp;
        {new Date(task.attributes.addedAt).toLocaleDateString()}
    </li>
  );
};

import { useState } from 'react';
import { TasksDetails } from './TasksDetails';
import { TasksList } from './TasksList';
import styles from './MainPage.module.css'


export const MainPage = () => {
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [boardId, setBoardId] = useState<string | null>(null);

  const handleClick = (taskId: string, boardId: string) => {
    setSelectedTaskId(taskId);
    setBoardId(boardId);
  }

  return (
    <>
      <button
        className={styles.button}
        onClick={() => {
          setSelectedTaskId(null);
          setBoardId(null)
        }}>
        Сбросить выделение
      </button>
      <div className={styles.wrapper}>
        <TasksList handleSelectList={(taskId, boardId) => handleClick(taskId, boardId)} selectedTaskId={selectedTaskId} />
        <TasksDetails boardId={boardId} selectedTaskId={selectedTaskId} />
      </div>
    </>
  );
};

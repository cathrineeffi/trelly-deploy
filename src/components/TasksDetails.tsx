import { useEffect } from "react";
import { getTask } from "../dal/api";
import { useTrackDetail } from "../bll/useTrackDetail";
import styles from './TasksDetails.module.css'

type Props = {
  boardId: string | null
  selectedTaskId: string | null
}

export type SelectedTaskType = {
  id: string | null
  data: {
    attributes: {
      title: string,
      description: string
    }
  }
  included: {
    attributes: {
      title: string
    }
  }[]
}

export const TasksDetails = ({ boardId, selectedTaskId }: Props) => {

  const {selectedTask, setSelectedTask} = useTrackDetail();

  useEffect(() => {
    if (!selectedTaskId) {
      setSelectedTask(null);
      return
    }

    getTask(boardId, selectedTaskId)
      .then((json) => {
        setSelectedTask(json);
      })
  }, [selectedTaskId])

  return (
    <div className={styles.wrapper}>
      {!selectedTask && !selectedTaskId && 'Task is not selected'}
      {!selectedTask && selectedTaskId && 'Loading...'}
      {!!selectedTask &&
        <>
          <h3>{selectedTask?.data.attributes.title}</h3>
          <p>{selectedTask?.included[0].attributes.title ?? 'no titleBoard'}</p>
          <p>{selectedTask?.data.attributes.description ?? 'no description'}</p>
        </>
      }
    </div>
  );
};
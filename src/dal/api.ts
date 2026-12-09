type SelectedTaskType = {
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
type taskType = {
    id: string
    attributes: {
        title: string,
        description: string,
        priority: number,
        status: number,
        addedAt: string
    }
    relationships: {
        board: {
            data: {
                id: string
            }
        }
    }
}

export const getTask = (boardId: string | null, selectedTaskId: string | null) => {
    const promise: Promise<SelectedTaskType> = fetch(
        "https://trelly.it-incubator.app/api/1.0/boards/" + boardId + "/tasks/" + selectedTaskId,
        {
            headers: {
                //"api-key": "42e03a73-64d6-4569-aba7-b6524a71e198" 
            },
        },
    )
        .then((res) => res.json())

    return promise;
}

export const getTasks = () => {
    const promise: Promise<{ data: taskType[] }> = fetch(
        "https://trelly.it-incubator.app/api/1.0/boards/tasks?pageNumber=1&pageSize=10", {
        headers: {
            //"api-key": "42e03a73-64d6-4569-aba7-b6524a71e198",
        },
    })
        .then((res) => res.json())
    return promise;
}
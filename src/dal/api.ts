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

const prepareHeaders = () => {
    const apiKey = import.meta.env.VITE_API_KEY
    if (!apiKey) return undefined

    return {
        "api-key": apiKey
    }
}

export const getTask = (boardId: string | null, selectedTaskId: string | null) => {
    const promise: Promise<SelectedTaskType> = fetch(
        "https://trelly.it-incubator.app/api/1.0/boards/" + boardId + "/tasks/" + selectedTaskId,
        {
            headers: prepareHeaders(),
        },
    )
        .then((res) => res.json())

    return promise;
}

export const getTasks = () => {
    const promise: Promise<{ data: taskType[] }> = fetch(
        "https://trelly.it-incubator.app/api/1.0/boards/tasks?pageNumber=1&pageSize=10", {
        headers: prepareHeaders(),
    })
        .then((res) => res.json())
    return promise;
}
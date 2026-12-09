import { useEffect, useState } from "react"

export const Counter = () => {
    const { count, inc, dec, reset, changeStep } = useCounter(0, 1, 3)

    return (
        <>
            <h1>⏰ Автосброс через 3 сек</h1>
            <h2>{count}</h2>
            <button onClick={inc}>Увеличить</button>
            <button onClick={dec}>Уменьшить</button>
            <button onClick={reset}>Сбросить</button>
            <button onClick={changeStep}>Установить шаг 5</button>
        </>
    )
}

export const CounterWithoutAutoReset = () => {
    const { count, inc, dec, reset, changeStep } = useCounter(5, 5, 0)

    return (
        <>
            <h1>🔒 Без автосброса</h1>
            <h2>{count}</h2>
            <button onClick={inc}>Увеличить</button>
            <button onClick={dec}>Уменьшить</button>
            <button onClick={reset}>Сбросить</button>
            <button onClick={changeStep}>Установить шаг 5</button>
        </>
    )
}

const useCounter = (startValue = 0, startStep = 1, autoResetTime = 0) => {
    const [count, setCount] = useState(startValue)
    const [step, setStep] = useState(1)

    useEffect(() => {
        if (autoResetTime > 0) {
            const intervalId = setInterval(() => {
                setCount(startValue)
            }, autoResetTime * 1000)
            return () => clearInterval(intervalId);
        }
    }, [autoResetTime, startValue])

    const inc = () => {
        setCount(count + step)
    }
    const dec = () => {
        setCount(count - step)
    }
    const reset = () => {
        setCount(startValue)
    }
    const changeStep = () => {
        alert('Теперь шаг 5')
        setStep(startStep);
    }

    return { count, inc, dec, reset, changeStep }
}

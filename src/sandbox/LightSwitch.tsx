import { useState } from "react"

const useToggle = (initialValue: boolean) => {
    const [isOn, setIsOn] = useState(initialValue)
    const toggle = () => setIsOn(previous => !previous)
    const reset = () => setIsOn(initialValue)

    return { isOn, toggle, setIsOn, reset }
}

export const LightSwitch = () => {
    const { isOn, toggle } = useToggle(false);

    return (
        <div>
            <h2>{isOn ? "💡 Свет включен" : "🌙 Свет выключен"}</h2>
            <button onClick={() => toggle()}>Переключить свет</button>
        </div>
    )
}

export const VisibilityToggle = () => {
    const { isOn, setIsOn } = useToggle(false)

    return (
        <div>
            <h2>Секретное сообщение</h2>
            {isOn && <p>🎉 Это секретное сообщение!</p>}
            <button type="button" onClick={() => setIsOn(true)}>Показать</button>
            <button type="button" onClick={() => setIsOn(false)}>Скрыть</button>
        </div>
    )
}

export const NotificationSwitch = () => {
    const { isOn, setIsOn, toggle, reset } = useToggle(true)
    return (
        <div>
            <h2>Настройки уведомлений</h2>
            {isOn ? '🔔 Уведомления включены' : '🔕 Уведомления выключены'}
            <button onClick={() => toggle()}>Переключить</button>
            <button onClick={() => setIsOn(true)}>Включить</button>
            <button onClick={() => reset()}>Сбросить</button>
        </div>
    )
}

const useText = (initialValue: string) => {
    const [text, setText] = useState(initialValue)
    const clear = () => setText('')
    const toUpperCase = () => setText(value => value.toUpperCase())
    const toLowerCase = () => setText(value => value.toLowerCase())
    return { text, setText, clear, toUpperCase, toLowerCase }
}

export const TitleEditor = () => {
    const { text, setText, clear, toUpperCase, toLowerCase } = useText('Заголовок статьи')

    return (
        <>
            <h2>{text}</h2>
            <button onClick={() => toUpperCase()}>ВЕРХНИЙ РЕГИСТР</button>
            <button onClick={() => toLowerCase()}>нижний регистр</button>
            <button onClick={() => setText('Новый заголовок')}>Изменить на 'Новый заголовок'</button>
            <button onClick={() => clear()}>Очистить</button>
        </>
    )
}

export const TogglePage = () => {
    return (
        <div>
            {/* <LightSwitch />
            <VisibilityToggle />
            <NotificationSwitch /> */}
            <TitleEditor />
        </div>
    )
}

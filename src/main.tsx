import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import { Counter, CounterWithoutAutoReset } from './sandbox/Counter'
import { MainPage } from './components/MainPage.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <>
      <MainPage />
      {/* <Game /> */}
      {/* <TogglePage /> */}
      {/* <Counter />
      <CounterWithoutAutoReset /> */}
    </>
  </StrictMode>,
)




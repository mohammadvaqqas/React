import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <button type="button" class="btn-text theme-primary">Primary</button>
      <button type="button" class="btn-text theme-accent">Accent</button>
      <button type="button" class="btn-text theme-success">Success</button>
      <button type="button" class="btn-text theme-danger">Danger</button>

    </div>
  )
}

export default App

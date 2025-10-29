import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MsgBox from './MsgBox.jsx'
import ProductTab from './ProductTab.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MsgBox userName="John Doe" textColor="blue" />
      <MsgBox userName="Jane Smith" textColor="green" />
      <MsgBox userName="Alice Johnson" textColor="red" />

      <ProductTab />
    </>
  )
}

export default App


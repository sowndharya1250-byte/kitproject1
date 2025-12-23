import { useState } from 'react'
import './App.css'

import { Route, Routes } from "react-router-dom"
import Home from "./Components/Home"
import NotFound from "./Components/NotFound"
import Nav from "./Components/Nav"
import About from './Components/About'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Nav/>
    <section>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="About" element={<About/>}/>
      <Route path="*" element={<NotFound/>}/>

    </Routes>
    </section>
    </>
  )
}

export default App

//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'
import Landing from './components/landing/Landing'
import Home from './components/home/Home'
import {Route,Routes} from "react-router-dom"

function App() {

  return (
    <div className='App'>
    <Routes>
      <Route path="/Landing" element={<Landing/>} />
      <Route path="/" element={<Home/>} />
    </Routes>
    </div>
  )
}

export default App

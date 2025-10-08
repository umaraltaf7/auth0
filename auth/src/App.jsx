import React from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './components/Home.jsx'
import Developercenter from './pages/Developercenter.jsx'
import CodeSamples from './pages/CodeSamples.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/developer-center" element={<Developercenter />} />
      <Route path="/code-samples" element={<CodeSamples />} />
    </Routes>
  )
}

export default App

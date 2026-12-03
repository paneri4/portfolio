import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './Navbar'
import About from './About'
import Hero from './Hero'
import Tech from './Tech'
import Projects from './Project'
import Education from './Education'
import Contact from './Contact'

function App() {
  return (
    <>
    <Navbar/>
    <About/>
    <Hero/>
    <Tech/>
    <Projects/>
    <Education/>
    <Contact/>
    </>
  )
}
export default App

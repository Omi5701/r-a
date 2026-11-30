import { Component, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Menu from './components/Menu.jsx'
import Contact from './components/Contact.jsx'
import Designers from './components/Designers.jsx'
import Footer from './components/Footer.jsx'
import Packages from './components/Packages.jsx'
import Services from './components/Services.jsx'
import Showcase from './components/Showcase.jsx'

function App() {
  const [count, setCount] = useState(0)


  return (
    <>
      <Menu />
      <Contact />
      <Footer />
      <Packages />
      <Services />
      <Showcase />
      <Designers />
    </>
  )
}

export default App

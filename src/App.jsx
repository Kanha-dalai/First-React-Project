import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './NavBar.css'

import Header from './Header'
import NavBar from './Navbar'
import Body from './Body'
import Footer from './Footer'

import Home from './menubar/Home'
import About from './menubar/About'
import Services from './menubar/Services'
import ContactUs from './menubar/ContactUs'

import {BrowserRouter, Routes, Route} from "react-router-dom"
import Register from './Register'
import Booking from './Booking'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Header></Header>
      <NavBar></NavBar>
      <BrowserRouter>
         <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/services" element={<Services/>}/>
            <Route path="/contactus" element={<ContactUs/>}/>
            <Route path="/register" element={<Register/>}/>
            <Route path="/booking" element={<Booking/>}/>
         </Routes>
        
      
      </BrowserRouter>

     <Footer/>
     
    </div>
  )
}

export default App

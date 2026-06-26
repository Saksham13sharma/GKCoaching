import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import About from './pages/About'
import Classes from './pages/Classes'
import Results from './pages/Results'
import Contact from './pages/Contact'
import { Toaster } from 'react-hot-toast'
import ScrollToTop from './components/ScrollToTop'
import FloatingContact from './components/FloatingContact'


const App = () => {
  return (
    <>
      <ScrollToTop />
      <Toaster position="top-right" />
      <Navbar/>
      <FloatingContact />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about-us' element={<About/>}/>
        <Route path='/classes' element={<Classes/>}/>
        <Route path='/results' element={<Results/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
      <Footer/>

      
    </>
  )
}

export default App

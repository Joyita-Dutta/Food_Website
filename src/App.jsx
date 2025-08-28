 import React from 'react'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Footer from './components/Footer'
import  Menu  from './components/Menu'
import About from './components/About'
import Contact from './components/Contact'
 
 const App = () => {
   return (
     <div className='app'>
      <BrowserRouter>
      <Navbar/>
      <Routes >
        <Route path='/' element={<Home/>}/>
        <Route path='/menu' element={<Menu/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
        
     </div>
   )
 }
 
 export default App
 
import React from 'react'
import { useState } from 'react'
import {Menu, X} from 'lucide-react'

 const PortfolioHeader = () => {
  const [isOpen, setIsOpen] = useState(false)

  
  return (
    <header className=" sticky top-0 z-50 w-full mx-auto px-4 sm:px-6 md:px-10 md:py-4 ">
      <nav className="hidden md:flex  md:flex-row items-center  bg-white/5 backdrop-blur-xl border border-white/10 justify-between py-2 px-6 rounded-2xl ">
       
        <h1 className=" text-2xl text-center font-bold text-white  hover:text-cyan-500 transition-colors">BelloBuilds<span className="bg-cyan rounded-full w-2 h-2 inline-block ml-1"></span></h1>
  
       
        
        <ul className=" md:flex  text-white gap-x-10 text-md text-center font-medium font-inter pointer-events-auto"> 
          <li><a href="#home" className="hover:text-cyan-600 transition-colors">Home</a></li>
          <li><a href="#about" className="hover:text-cyan-600 transition-colors">About</a></li>
          <li><a href="#projects" className="hover:text-cyan-600 transition-colors">Projects</a></li>
          <li><a href="#service" className="hover:text-cyan-600 transition-colors">Services</a></li>
        </ul>
        <div className=" md:flex ">
          <a href="#contact" className="bg-cyan text-white px-4 py-2 rounded-lg hover:bg-cyan-500 transition duration-300">Hire Me</a>
        </div>
        
      </nav>
        
      <nav className=" relative  flex items-center justify-between  bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl  py-2 px-3 md:hidden">
        
        <button  onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} color='cyan'/> : <Menu size={24} color="cyan" />}
        </button>
        
        <div className= "absolute left-0 top-14  w-full   text-white">    
         {isOpen &&(<ul className="flex flex-col bg-cyan justify-center  text-center gap-y-6 mt-4 py-12 rounded-lg">  
            <li><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
            <li><a href="#projects" onClick={() => setIsOpen(false)}>Projects</a></li>
            <li><a href="#contact" onClick={() => setIsOpen(false)}>Hire Me</a></li>
          </ul>
        )}
          
        </div>
         <div>
        <h1 className="text-2xl  font-bold text-white hover:text-cyan-500 transition-colors">BelloBuilds<span className="bg-cyan rounded-full w-2 h-2 inline-block ml-1"></span></h1>
        </div>

      </nav>

    </header>
  )
}

export default PortfolioHeader
import React from 'react'
import PortfolioHeader from "./components/header.jsx"
import Hero from "./sections/hero.jsx"
import Project from "./sections/Project.jsx"
import Aboutme from "./sections/Aboutme.jsx"
import Service from './sections/Service.jsx'
import Footer from "./sections/footer.jsx"

const Page = () => {
  return (
  
    <main  className="w-full overflow-hidden">
    <PortfolioHeader/>
    <Hero/>
    <Project/>
    <Aboutme/>
    <Service/>
    <Footer/>
    </main>
    

    
  )
}

export default Page
import React from 'react'
import Contactform from '../components/contactform';
import Social from '../components/social';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faPhone} from '@fortawesome/free-solid-svg-icons'
import { SiGmail } from 'react-icons/si'

 const footer = () => {
  return (
    <>
    <footer id="contact" className='pt-10 md:px-15 px-10'>
        <div className='max-w-full flex flex-col md:flex-row gap-x-6'>
            <div className='font-PlusJakartaSans mt-4 text-sm md:text-lg lg:text-xl md:min-w-1/2 '>
                <h1 className='text-white text-4xl  lg:text-6xl font-extrabold'>Ready to start a <span className='text-cyan'>project?</span></h1>
                <p className='text-white mt-10'>I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>  
                <div className='flex flex-row gap-x-2 mt-10 items-center'> 
                    <span className="text-white transition-colors duration-500 active:bg-cyan-500 md:hover:bg-cyan-500 py-1 px-3  text-center border border-muted rounded-2xl ">Lagos </span>
                    <span className=' inline-block h-2 w-2 bg-cyan rounded-full ml-1'></span>
                    <span className="text-white transition-colors duration-500 active:bg-cyan-500 md:hover:bg-cyan-500 py-1 px-3  text-center border border-muted rounded-2xl ">Nigeria</span>
                    <span className=' inline-block h-2 w-2 bg-cyan rounded-full ml-1'></span>
                    <span className="text-white transition-colors duration-500 active:bg-cyan-500 md:hover:bg-cyan-500 py-1 px-3  text-center border border-muted rounded-2xl ">Remote</span>
    
                </div>
                <p className='text-muted text-md mt-10 flex flex-row gap-x-2 items-center transition-colors duration-500 md:hover:text-cyan-500'><FontAwesomeIcon icon={faPhone} className="text-cyan text-[24px] md:hover:text-cyan" /> +2347065604122</p>
                <p className='text-muted italic mt-3 flex flex-row gap-x-2 items-center transition-colors duration-500 md:hover:text-cyan-500'><SiGmail className="text-cyan text-[24px] md:hover:text-cyan" /> belloqudus3@gmail.com</p>
                <Social/>
                
            </div>
            <div className='md:max-w-1/2 max-w-full'>
                <Contactform/>
            </div>
        </div>
       
       
    </footer>
     <div className='bg-black-300 border-t border-muted py-4 '>
            <p className='text-muted text-sm md:text-md text-center'>© 2026 Bello Qudus. All rights reserved.</p>
        </div>
    </>
  )
}

export default footer;
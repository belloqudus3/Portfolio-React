import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import{ faDatabase, faServer,faDownload} from '@fortawesome/free-solid-svg-icons'
import{faFigma, faStackOverflow} from '@fortawesome/free-brands-svg-icons'

const Service = () => {
  return (
    <section id="service" w-full className='md:py-20 lg:px-20 px-10'>
        <div className=' w-full flex flex-col md:flex-row gap-x-6'>
            <div className='font-PlusJakartaSans mt-4 text-sm md:text-lg md:max-w-1/2 max-w-full '>
                <h2 className='text-cyan font-bold'><span className='inline-block w-10 h-1 bg-cyan mr-2 align-middle '></span>WHAT I BRING TO THE TABLE</h2>
                <h1 className='text-white font-inter font-extrabold lg:text-7xl text-6xl mt-5 md:mt-10'>My Services<span className='inline-block w-3 h-3 rounded-full bg-cyan'></span></h1>
                <p className='text-muted mt-5 mb-10'>Turning complex ideas into functional, scalable and meaningful digital experience.</p>
                <a href="/BELLO_QUDUS_AYINDE_FULLSTACK_CV.pdf" download="BELLO_QUDUS_AYINDE_FULLSTACK_CV.pdf" className='text-cyan  py-3 px-4 hover:rounded-2xl font-inter mt-10 transition duration-500 active:bg-cyan-500 md:hover:bg-cyan-500 hover:text-white'><FontAwesomeIcon icon={faDownload} className='mr-2' />Download My CV</a>
            </div>
            <div className='md:max-w-1/2 max-w-full'>
                <div className=' text-white items-center font-PlusJakartaSans flex flex-row  gap-x-1 mt-8 text-sm md:text-lg min-w-1/2'>
                    <span className='text-cyan text-3xl font-inter font-bold border-r-1 border-muted px-4' >01</span>
                    <FontAwesomeIcon icon={faFigma}  size='2x' className='text-cyan  inline-block font-bold' />
                    <h1 className='text-sm md:text-md lg:text-2xl text-white font-inter font-bold '>Frontend Development</h1> 
                </div>
                 <p className='ml-18 mt-2 text-muted text-sm md:text-md'>Crafting modern, responsive and intuitive interfaces that put user experience first.</p>
                <div className=' text-white items-center font-PlusJakartaSans flex flex-row  gap-x-1 mt-4 text-sm md:text-lg min-w-1/2'>
                    <span className='text-cyan text-3xl font-inter font-bold border-r-1 border-muted px-4' >02</span>
                    <FontAwesomeIcon icon={faServer}  size='2x' className='text-cyan  inline-block font-bold' />
                    <h1 className='  text-sm lg:text-2xl md:text-md text-white font-inter font-bold '>Backend Development</h1> 
                </div>
                 <p className='ml-18 mt-2 text-muted text-sm md:text-md'>Building robust, secure, and scalable backend systems that power seamless application functionality and reliable performance.</p>
                <div className=' text-white items-center font-PlusJakartaSans flex flex-row  gap-x-1 mt-4 text-sm md:text-lg min-w-1/2'>
                    <span className='text-cyan text-3xl font-inter font-bold border-r-1 border-muted px-4' >03</span>
                    <FontAwesomeIcon icon={faStackOverflow}  size='2x' className='text-cyan  inline-block font-bold' />
                    <h1 className=' text-sm md:text-md lg:text-2xl text-white font-inter font-bold '>Full-Stack Development</h1> 
                </div>
                 <p className='ml-18 mt-2 text-muted text-sm md:text-md'>Transforming ideas into complete digital solutions by combining powerful backend architecture with intuitive, responsive frontend experiences.</p>
             
                <div className=' text-white  items-center font-PlusJakartaSans flex flex-row  gap-x-1 mt-4 text-sm md:text-lg min-w-1/2'>
                    <span className='text-cyan text-3xl font-inter font-bold border-r-1 border-muted px-4' >04</span>
                    <FontAwesomeIcon icon={faDatabase}  size='2x' className='text-cyan  inline-block font-bold' />
                    <h1 className='  text-sm md:text-md lg:text-2xl text-white font-inter font-bold '>Database Management</h1> 
                </div>
                 <p className='ml-18 mt-2 text-muted text-sm md:text-md'>Designing, managing, and optimising structured databases to ensure data integrity, efficient access, and reliable application performance.</p>
             
            </div>
        </div>

    </section>

    
  )
}

export default Service
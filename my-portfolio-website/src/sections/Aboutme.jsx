import React from 'react'

const Aboutme = () => {
  return (
    <section className=" w-full  py-20 px-10 md:px-20" id="about">
        <h2 className="text-2xl  text-center font-PlusJakartaSans md:text-4xl font-bold mb-4 text-white">About Me<span className="text-cyan bold">.</span></h2>
        <div className="flex lg:flex-row flex-col mt-8 gap-x-10">
            <div className='relative overflow-hidden min-w-[250px] max-h-[300px] md:min-w-[150px] md:max-h-[500px] object-cover rounded-full group lg:max-w-1/2 md:max-w-full'>
                <img src="images/aboutme.jpg" alt="aboutme image" />
                <span className="absolute inset-0 bg-black active:opacity-50 opacity-0 transition-opacity duration-400 group-hover:opacity-50"></span>
                
            </div>
            <div className="flex flex-col gap-y-4 mt-16 text-sm md:text-lg max-w-full lg:max-w-1/2 ">
            <p className="text-muted "> A Full-Stack Software Engineer passionate about building scalable software that solves real-world problems and delivers meaningful user experiences. I work across the stack, using C#, ASP.NET Core, React.js, and JavaScript to build robust backend systems and intuitive frontend interfaces.

              <br></br>I enjoy turning complex problems into simple, effective solutions, believing great software should be thoughtfully built, maintainable, and centred around its users. I'm driven by continuous learning and creating solutions that deliver real value.</p>
        <p className='text-cyan'> "I don't just want to build software that works. I want to build software that works exceptionally well."</p>
        </div>
        </div>
        
        
    
    </section>
  )
}

export default Aboutme
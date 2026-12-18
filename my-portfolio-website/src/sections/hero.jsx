import React from 'react'


const Hero = () => {
  return (
    <section className=" min-h-[50vh] bg-[url('/images/mobilehero.webp')] md:bg-[url('/images/hero.jpg')] md:py-20 px-10
     bg-cover bg-center bg-no-repeat  border-b  rounded-b-3xl" id="home"
     style={{
       
        maskImage: "linear-gradient(to top, black 80%, transparent 100%)",
     }}>
       
          <div className="flex flex-row gap-x-2">
            <h1 className="text-sm text-cyan mt-8 md:text-2xl font-PlusJakartaSans font-bold md:mb-6"><span className="inline-block w-8 h-[2px] bg-cyan align-middle mr-1"></span> SOFTWARE ENGINEER<span className="text-muted"> (Full-Stack)</span></h1>
          </div>
          <div className="flex  text-white flex-col gap-y-2">
              <h1 className="text-2xl font-extrabold mt-10 md:text-6xl font-PlusJakartaSans font-extrabold  md:mb-4 mt-8">Hi, I'm  Bello Qudus</h1>
              <p className=" text-sm md:text-lg text-muted font-inter  lg:max-w-1/2">Building real products for real clients.</p>
          </div>
          <div className="flex flex-row flex-wrap gap-x-4 gap-y-4 mt-10 text-white">
            <span className="bg-transparent border border-muted px-3 py-1 rounded-2xl">C#</span>
            <span className="bg-transparent border border-muted px-3 py-1 rounded-2xl">.NET</span>
            <span className="bg-transparent border border-muted px-3 py-1 rounded-2xl">React.js</span>
            <span className="bg-transparent border border-muted px-3 py-1 rounded-2xl">Typescript</span>
          </div>
        <div className="flex flex-col md:flex-row items-center  max-w-full md:gap-x-4">
          <a href="#projects" className="  px-3 py-4  bg-cyan text-white text-center text-md rounded-lg mt-10 md:mb-10   md:mt-10  hover:bg-cyan-500 active:bg-cyan-500 transition duration-300 ">Explore my works</a>
          <a href="#contact" className="  bg-transparent text-center text-md border-1 border-muted rounded-2xl text-white px-3 py-4 rounded-lg mt-5 mb-10  md:mt-10 hover:bg-cyan-500 active:bg-cyan-500 transition duration-300 ">Get in Touch</a>
        </div>


    </section>

  )
}

export default Hero

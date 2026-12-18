import React from 'react'

const Project = () => {
  return (
    <section className=" py-10 md:py-20 px-10" id="projects">
    
        <h2 className="text-2xl font-PlusJakartaSans md:text-6xl font-extrabold mb-4 text-white">Featured Work<span className="text-cyan bold">.</span></h2>
        <p className="text-muted">Here are some of the projects I've worked on.</p> 
        <a href="https://github.com/belloqudus3" className="text-cyan float:center mt-4 md:float-right">See more projects+</a>
      <div className=" max-w-full mt-10 ">
        <div className=" flex  flex-col md:flex-row gap-x-4" justify-between >
          <div className="md:max-w-1/2 max-w-full "> 
                <div className=" relative overflow-hidden group mt-8">
                        <img src="images/hotel.jpg" loading='lazy' alt="Hotel Project" className=" rounded-lg  w-[400px] h-[250px] md:w-[500px] md:h-[350px] transition-transform duration-300  group-hover:scale-101  "/>
                        <div className="absolute inset-0 group-active:bg-black group-active:opacity-100 md:bg-black md:opacity-0 md:transition-opacity duration-300 md:group-hover:opacity-40 ">

                        </div>
                        <div className="absolute bottom-8 left-8 ">
                          <a href="https://github.com/belloqudus3" className="  group-active:opacity-0 opacity-100 md:opacity-0  md:transition-opacity duration-300 group-hover:opacity-100 bg-cyan text-white px-4 py-3 rounded-lg ">View Project</a>
                        </div>
                </div>
                  <div className="mt-8 font-PlusJakartaSans">
                    <h2 className="text-md mb-2 md:text-xl lg:text-2xl font-inter font-bold text-white">Hotel Management System</h2>
                    <p className="text-muted text-sm md:text-lg">A hotel booking system that allows customers to search for available rooms and make reservations.</p>
                  </div>
             </div>

           <div className="md:max-w-1/2 max-w-full"> 
                <div className=" relative overflow-hidden group mt-8">
                        <img src="images/task.jpg" alt="Task Project" loading="lazy" className="rounded-lg w-[400px] h-[250px] md:w-[500px] md:h-[350px] transition-transform duration-300  group-hover:scale-101"/>
                        <div className="absolute inset-0 group-active:bg-black group-active:opacity-100 md:bg-black md:opacity-0 md:transition-opacity duration-300 md:group-hover:opacity-40  ">

                        </div>
                        <div className="absolute bottom-8 left-8 ">
                          <a href="https://github.com/belloqudus3" className=" group-active:opacity-0 opacity-100 md:opacity-0  md:transition-opacity duration-300 group-hover:opacity-100 bg-cyan text-white px-4 py-3 rounded-lg  ">View Project</a>
                        </div>
                </div>
                  <div className="mt-8 font-PlusJakartaSans">
                    <h2 className="text-md mb-2 md:text-xl lg:text-2xl font-inter font-bold text-white">Task Management System</h2>
                    <p className="text-muted text-sm md:text-lg">A task management system that allows organizations to manage administrative tasks assigned to their employees.</p>
                  </div>
             </div>
          
          
        </div>
        
      </div>

    
    </section>
  )
}

export default Project
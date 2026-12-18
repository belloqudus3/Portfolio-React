import React from 'react'
import emailjs from '@emailjs/browser'
import { useRef,useState } from 'react'

const contactform = () => {
    const serviceID = import.meta.env.VITE_EMAIL_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAIL_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAIL_PUBLIC_KEY;
    const form = useRef();
    const [isSending, setIsSending] = useState(false);
    const [ message, setMessage] = useState('');
    

    const handleSubmit = async (e) => {
    try{
        e.preventDefault()
        setIsSending(true)
       await emailjs.sendForm(
            serviceID,
            templateID,
            form.current,
            {
                publicKey: publicKey,
                limitrate:{
                    id:"portfolio-contact-form",
                    throttle: 60000
                }
              
            }
           

        )
         setIsSending(false)
         if(isSending=== false){
            console.log("An error occurred while sending the email")
         }
         setMessage("Message Sent Successfully")

         form.current.reset()
         setTimeout(() => {
            setMessage('')
         }, 5000);


        }   catch(error)
    {
        console.log("error message:", error.message)
    }
    }
    
 

  return (
    <>
    <form ref={form} onSubmit={handleSubmit} className=' py-6 md:px-4 min-h-[500px] border  rounded-2xl'>
        
        <label htmlFor="name" className='text-muted text-sm md:text-md'>YOUR NAME</label>
        <br></br>
        <input
        type="text" 
        name= "name"
        placeholder='Enter your name'
        className='  text-black bg-white lg:w-[400px] w-[300px] my-4 py-2 px-4 border  rounded-md placeholder: text-gray-500 placeholder:text-sm md:placeholder:text-lg '
        
        required
        />
        
        <label htmlFor="email" className='text-muted text-sm md:text-md'>YOUR EMAIL</label>
        <br></br>
        <input
        type="email" 
        name= "email"
        placeholder='Enter your email'
        className=" text-black bg-white  lg:w-[400px] w-[300px] my-4 py-2 px-4 border  rounded-md placeholder: text-gray-500 placeholder:text-sm md:placeholder:text-lg"
        required
        />
        <label htmlFor="message" className='text-muted text-sm md:text-md'>MESSAGE</label>
        <br></br>
        <textarea
        type="text" 
        name= "message"
        placeholder="Tell me about your project..."
        className= " text-black bg-white lg:w-[400px] w-[300px] h-[200px]  my-4 py-2 px-4 border  rounded-md placeholder: text-gray-500 placeholder:text-sm md:placeholder:text-lg"
        required
        />
        <button type="submit" className= "px-3 py-3  bg-cyan text-white text-center text-md rounded-lg mt-5 md:mb-5   md:mt-5  active:bg-cyan-500 md:hover:bg-cyan-500 transition duration-300">Send Message</button>
        <p className="text-cyan text-sm md:text-lg">{message}</p>

    </form>
    </>
  )
}

export default contactform

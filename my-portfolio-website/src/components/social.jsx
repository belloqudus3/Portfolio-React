import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons'

const social= () => {
  return (
    <div className='flex flex-row gap-x-2 mt-4'>
        <a href="https://www.linkedin.com/in/belloqudus3"><FontAwesomeIcon icon={faLinkedin} className="text-cyan text-[28px] hover:text-cyan-500" /></a>
        <a href="https://github.com/belloqudus3"><FontAwesomeIcon icon={faGithub} className="text-cyan text-[28px] hover:text-cyan-500" /></a>
        
    </div>
  )
}

export default social;

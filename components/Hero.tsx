import React from 'react'
import { Spotlight } from './ui/Spotlight'

const Hero = () => {
  return (
    <div className='pb-20 pt-36 relative overflow-hidden'>
        <div>
            <Spotlight className='-top-20 -left-40 md:-left-60 md:-top-20 h-screen' fill='white' />
            <Spotlight className='top-0 left-1/2 h-[60vh] w-[80vw]' fill='blue' />
            <Spotlight className='top-20 left-1/4 h-[60vh] w-[80vw]' fill='yellow' />
            {/* Your hero content here */}
            <div className="relative z-10">
                {/* ...hero text, buttons, etc... */}
            </div>
        </div>
    </div>
  )
}

export default Hero
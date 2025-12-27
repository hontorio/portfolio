import React from 'react'
import { Spotlight } from './ui/Spotlight'
import { cn } from '@/lib/utils'
import { TextGenerateEffect } from './ui/TextGenerateEffect'
import MagicButton from './ui/MagicButton'
import { FaLocationArrow } from 'react-icons/fa6'

const Hero = () => {
  return (
    <div className='pb-20 pt-36'>
        <div>
          <Spotlight className='-top-20 -left-40 md:-left-60 md:-top-20 h-screen' fill='white' />
          <Spotlight className='top-0 left-1/2 h-[60vh] w-[80vw]' fill='blue' />
          <Spotlight className='top-20 left-1/4 h-[60vh] w-[80vw]' fill='yellow' />
        </div>

        <div className="flex h-screen w-full items-center justify-center bg-background absolute top-0 left-0 ">
          <div 
            className={cn(
              "absolute inset-0",
              "[bg-size:40px_40px]",
              "[bg-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
              "dark:[bg-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
            )}
          />
          {/* Radial gradient for the container to give a faded look */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background mask-[radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
        </div>


        <div className='flex justify-center relative my-20 z-10'>
          <div className='max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center'>
            <h2 className='uppercase tracking-widest text-xs text-center text-blue-500 max-w-80'>
              Dynamic and stylish web magic
            </h2>

          <TextGenerateEffect 
            className="text-center text-[44px] md:text-6xl lg:text-7xl"
            words="Elevating user experiences with modern web technologies" 
          />

          <p className='text-center md:tracking-wider mb-4 md:text-lg lg:text-2xl'>
            Hi! I&apos;m Paul, a Frontend Developer
          </p>

          <a href="#about">
            <MagicButton 
              title="show my work"
              icon={<FaLocationArrow/>}
              position='right'
            />
          </a>
          </div>
        </div>
    </div>
  )
}

export default Hero
import React from 'react'
import aboutImage from "../assets/splash.png"
import aboutImg2 from "../assets/about-img.svg"
const About = () => {
  return (
    <section id='about' className='max-w-7xl w-full relative xl:pr-30 mx-auto h-[100vh] flex items-center xl:justify-end justify-center'>
      <img src={aboutImage} alt="chocolate-splash-image" className='hidden xl:block w-[400px] absolute z-1 left-20 top-70' />
        <div className='p-6 md:p-8 rounded-2xl mt-10 w-[300px] sm:w-[400px] md:w-[500px] bg-[#D7BFAE] text-[#2C1B12] shadow-xl'>
          <img className='xl:hidden w-[120px] mx-auto mb-4 border-2 border-[#2c1b12] bg-[#a66c4c] rounded-[100%]' src={aboutImg2} alt="" />
            <h2 className='text-2xl md:text-4xl font-semibold'>About BrewWave</h2>
            <p className='mb-4 text-md md:text-lg'>“Where every cup is a wave of flavor.”</p>
            <p className='md:text-lg text-md  tracking-wide'>At BrewWave, we believe coffee is more than a drink—it’s an experience that connects people, sparks conversations, and fuels creativity. Our passion is to bring you the perfect balance of rich flavors, smooth textures, and comforting warmth in every cup. From carefully selected beans to thoughtful brewing, BrewWave is here to make your daily coffee ritual feel like a moment of pure delight.</p>
        </div>
    </section>
  )
}

export default About
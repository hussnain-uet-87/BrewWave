import React, { useEffect, useRef } from 'react'
import gsap from "gsap"
import ScrollTrigger from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
import coffeeImg from "..//assets/coffee-mug.png"
import beansImg from "../assets/beans.png"
import almondImg from "../assets/almond.png"

const Hero = () => {

  const imgRef = useRef(null)
  const beansRef = useRef(null)
  const almondRef = useRef(null)
  const containerRef = useRef(null)
  useEffect(()=>{
    let ctx = gsap.context(()=>{
      // coffee mug animation
      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%",
          scrub:true,
          pin: imgRef.current,
          pinSpacing:false,
        }
      })
      tl.to(imgRef.current,{
        x: "-30vw",
        duration: 1,
        rotate: -25,
        scale: 0.9
      })
      tl.to(imgRef.current,{
        x: "25vw",
        duration: 1,
        rotate: 18,
        scale: 1
      })
      // coffee beans animation
      let tl2 = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%",
          scrub:true,
          pin: beansRef.current,
          pinSpacing:false,
        }
      })
      tl2.to(beansRef.current,{
        x: "70vw",
        duration: 1,
        rotate: 25,
        scale: 0.9
      })
      tl2.to(beansRef.current,{
        x: "-12vw",
        duration: 1,
        rotate: -18,
        scale: 0.7
      })
      // almonds animation
      let tl3 = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%",
          scrub:true,
          pin: almondRef.current,
          pinSpacing:false,
        }
      })
      tl3.to(almondRef.current,{
        x: "-40vw",
        duration: 1,
        rotate: 25,
        scale: 0.9
      })
      tl3.to(almondRef.current,{
        x: "10vw",
        duration: 1,
        rotate: -18,
        scale: 0.7
      })
    })
      return () => ctx.revert(); // cleanup
  },[])
  return (
    <section ref={containerRef} id='home' className='max-w-7xl h-[100vh] w-full px-[10vw] flex items-center justify-center'>
      {/* Animated - scrolltrigger images */}
        <img ref={imgRef} src={coffeeImg} alt="coffeeMug" className='absolute hidden xl:block w-[400px] z-20' />
        <img ref={beansRef} src={beansImg} alt="beansImg" className='absolute hidden xl:block w-[200px] z-20 top-20 left-30' />
        <img ref={almondRef} src={almondImg} className='absolute hidden xl:block w-[200px] z-20 top-100 right-30' />
        {/* static img for lower screens */}
        <img src={coffeeImg} alt="coffeeMug" className='xl:hidden absolute w-[200px] md:w-[300px] z-20' />
        <img src={beansImg} alt="beansImg" className='xl:hidden absolute w-[100px] md:w-[200px] z-20 top-40 left-5' />
        <img src={almondImg} className='xl:hidden absolute w-[100px] md:w-[200px] z-20 top-120 right-10' />
        {/* content */}
        <p className='absolute top-20 right-35 bg-[#b1825f] shadow font-semibold px-10 py-2 rounded-2xl'> Best Coffee in Town</p>
        <h1 className='font-bold text-[#4E342E] text-5xl md:text-7xl xl:text-[200px]'>BrewWave</h1>
    </section>
  )
}

export default Hero
import React from 'react'

const Testimonals = () => {
     const testimonials = [
  {
    name: "Sophia Martinez",
    designation: "Marketing Manager",
    feedback:
      "BrewWave has completely changed my coffee routine. The rich flavor and smooth blends are amazing, and the ordering experience is effortless. It feels like a premium café brought right to my desk every morning.",
  },
  {
    name: "Daniel Thompson",
    designation: "Software Engineer",
    feedback:
      "BrewWave has completely changed my coffee routine. The rich flavor and smooth blends are amazing, and the ordering experience is effortless. It feels like a premium café brought right to my desk every morning.",
  },
  {
    name: "Ava Patel",
    designation: "Freelance Designer",
    feedback:
      "BrewWave has completely changed my coffee routine. The rich flavor and smooth blends are amazing, and the ordering experience is effortless. It feels like a premium café brought right to my desk every morning.",
  },
];
  return (
    <section id='reviews' className='scroll-mt-40 max-w-7xl text-[#4E342E]  mx-6 md:py-4 min-h-[80vh] flex items-center flex-col flex-wrap  '>
        <h2 className=' mb-6 font-semibold my-10 mb-10 text-2xl md:text-4xl text-center'>What Our Customers Have to Say</h2>
        <div className='flex flex-col px-7 pb-8 md:flex-row  gap-6'>
  {testimonials.map((review, index) => (
    <div 
      key={index} 
      className='bg-[#d7bfae] rounded-xl max-w-[400px] px-8 py-6 w-full'
    >
      <h2 className='mb-2 font-semibold text-lg text-[#2C1B12]'>{review.name}</h2>
      <h3 className='mb-4 text-sm text-[#2C1B12]/80'>{review.designation}</h3>
      <p className='text-[#2C1B12] leading-relaxed'>{review.feedback}</p>
    </div>
  ))}
</div>

    </section>
  )
}

export default Testimonals
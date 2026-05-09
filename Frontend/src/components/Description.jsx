import React from 'react'
import { assets } from '../assets/assets'
import { motion } from "motion/react"

const Description = () => {
  return (
    <motion.div 
    initial={{ opacity: 0.2, y: 100 }}
    transition={{ duration: 1 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className='flex flex-col items-center justify-center my-24 p-6 md:px-28'>
      <h1 className='text-3xl sm:text-4xl font-semibold mb-2 bg-gradient-to-r from-orange-500 to-red-400 text-transparent bg-clip-text '>Create AI Images</h1>
      <p className='text-gray-100 mb-8'>Turn your imagination into visuals</p>

      <div className='flex flex-col gap-5 md:gap-14 md:flex-row items-center'>
        <img src={assets.sample_img_1} alt='' className='w-80 xl:w-96 rounded-lg'/>
      
      <div>
        <h2 className='text-3xl font-medium max-w-lg mb-4 text-amber-50'>Turn Your Words into Art with the Power of AI</h2>
        <p className='text-gray-100 mb-4'>Welcome to PixPrompt – your ultimate gateway to 
            transforming imagination into visuals through the power of artificial intelligence.</p>
        <p className='text-gray-100 mb-4'>In a world where visuals speak louder than words, 
            we believe creativity should be as simple as typing a sentence. 
            PixPrompt is an advanced text-to-image generation platform that allows users to create unique, 
            high-quality images just by describing them in natural language. 
            Whether you are an artist, designer, educator, developer, marketer, or simply a curious explorer 
            — our tool empowers you to bring your ideas to life without the need for complex software or artistic skills.</p>
      </div>
      </div>
    </motion.div>
  )
}

export default Description

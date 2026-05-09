import React from 'react'
import { stepsData } from '../assets/assets'
import { motion } from "motion/react"

const Steps = () => {
  return (
    <motion.div
    initial={{ opacity: 0.2, y: 100 }}
    transition={{ duration: 1 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className='flex flex-col items-center justify-center text-center my-20 sm:px-25 lg:px-20'>
      <h1 className='text-3xl sm:text-4xl font-semibold mb-6'>How it works</h1>
      <p className='text-lg mb-8 text-gray-100'>Follow these simple steps to generate images.</p>
      <div className='space-y-4 w-full max-w-3xl text-sm px-10'>
        {stepsData.map((item, index) => (
            <div className='flex items-center gap-4 p-5 px-4 bg-white/20 shadow-md border cursor-pointer hover:scale-[1.02] 
            transition-all duration-300 rounded-lg' 

            key={index}>
                <img width={40} src={item.icon} alt="" className='mt-2 mb-3'/>
                <div>
                    <h2 className='text-xl font-medium'>{item.title}</h2>
                    <p className='text-gray-100'>{item.description}</p>
                </div>
            </div>
        ))}
      </div>
    </motion.div>
  )
}

export default Steps

import React from 'react'
import { assets } from '../assets/assets'
import { motion } from "motion/react"
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const GenerateBtn = () => {
    const {user, setShowLogin} = useContext(AppContext);
  const navigate = useNavigate();
  const onClickHandle = () => {
    if(user) {
      navigate('/result');
    } else {
      setShowLogin(true);
    }
  }
  return (
    <motion.div 
    className='pb-16 text-center'
    initial={{ opacity: 0.2, y: 100 }}
    transition={{ duration: 1 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}>
      <h1 className='text-2-xl md:text-3xl lg:text-4xl mt-4 font-semibold
      text-neutral-200 py-6 md:py-16'>
        See the magic, Try now</h1>

      <button onClick={onClickHandle} className='cursor-pointer text-white sm:text-lg bg-black m-auto w-auto px-12 py-2.5 inline-flex hover:scale-120
       items-center gap-2 rounded-full transition-all duration-500'>
        Generate Images
        <img src={assets.star_group} alt="" className='h-6'/>
      </button>
    </motion.div>
  )
}

export default GenerateBtn

import React from 'react';
import { assets } from '../assets/assets';
import { motion } from "motion/react"
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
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
    <motion.div className='flex flex-col items-center justify-center text-center my-20 py-3'
    initial={{ opacity: 0.2, y: 100 }}
    transition={{ duration: 1 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}>
      
      <motion.div 
      initial={{ opacity: 0., y: -20 }}
      transition={{ delay:0.2, duration: 1 }}
      animate={{ opacity: 1, y: 0 }}
      className='text-stone-500 inline-flex text-center gap-2 bg-white px-6 py-1 rounded-full border border-neutral-500'>
        <p>Best text to image generator</p>
        <img src={assets.star_icon} alt='Star icon' />
      </motion.div>

      <motion.h1 
      initial={{ opacity: 0}}
      transition={{ delay:0.4, duration: 2 }}
      animate={{ opacity: 1 }}     
      className='text-4xl max-w-[500px] sm:text-4xl sm:max-w-[600px] mx-auto mt-10 text-center'>
        Transform Text into <span className='text-orange-500'>Stunning Images</span> in Seconds.
      </motion.h1>

      <motion.p
            initial={{ opacity: 0, y: 20}}
            transition={{ delay:0.6, duration: 0.8 }}
            animate={{ opacity: 1, y: 0 }} 
      className='text-center max-w-xl mx-auto mt-5'>
        Enter a prompt and watch your imagination come to life. Powered by advanced AI text-to-image generation.
      </motion.p>

      <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0}}
      transition={{ default:{duration:0.5}, opacity:{ delay:0.8, duration: 0.8} }}
      animate={{ opacity: 1 }}
      onClick={onClickHandle}
      className='cursor-pointer text-white sm:text-lg bg-black w-auto mt-8 px-12 py-3 flex items-center gap-2 rounded-full'>
        Get Started
        <img className='h-6' src={assets.star_group} alt='Star group' />
      </motion.button>

      <motion.div 
      initial={{ opacity: 0}}
      transition={{ delay: 1, duration: 2 }}
      animate={{ opacity: 1 }}  
      className='flex flex-wrap justify-center t-16 gap-3 py-2'>
        {Array(6).fill('').map((item, index) => (
            <motion.img
            whileHover={{ scale: 1.05, duration: 0.1}}
            className='mt-5 rounded hover:scale-105 transiton-all duration-300 cursor-pointer max-sm:w-10' 
            src= {index % 2 === 0 ? assets.sample_img_2 : assets.sample_img_1} 
            alt="" key={index} width={70}/>
        ))}
      </motion.div>
      <motion.p
      initial={{ opacity: 0}}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className='mt-2 text-white'>Type your imagination from PixPromt.</motion.p>
    </motion.div>
  );
};

export default Header;

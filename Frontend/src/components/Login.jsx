import React, { useContext, useEffect } from 'react'
import { assets } from '../assets/assets'
import { useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {

    const [state, setState] = useState('Login')
    const {setShowLogin, backendUrl, setToken, setUser} = useContext(AppContext)

    const [name, setName]= useState('')
    const [email, setEmail]= useState('')
    const [password, setPassword] = useState('')

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try{
            if (state === 'Login'){
                const {data} = await axios.post(backendUrl + '/api/user/login', 
                    {email, password})
                    if (data.success){
                        setToken(data.token)
                        setUser(data.user)
                        localStorage.setItem('token', data.token)
                        setShowLogin (false)
                    }else{
                        toast.error(data.message)
                    }

            }else{
                const {data} = await axios.post(backendUrl + '/api/user/register', 
                    {name, email, password})
                    if (data.success){
                        setToken(data.token)
                        setUser(data.user)
                        localStorage.setItem('token', data.token)
                        setShowLogin (false)
                    }else{
                        toast.error(data.message)
                    }

            }
        }catch(error)
        {toast.error(error.message)}
    }

     useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        }
     }, [])

  return (
    <div className='fixed top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex items-center justify-center'>
        
        <motion.form onSubmit={onSubmitHandler}
        initial={{ opacity: 0.2, y: 100 }}
        transition={{ duration: 1 }}    
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className='relative bg-white p-10 rounded-xl text-center justify-center'>
            <h1 className='text-center text-gray-950 text-2xl text-neuteral-700 font-medium'>{state}</h1>
            
            <p className='text-sm text-gray-700 '>Welcome Back! Please sign in to continue</p>
            
            { state !=='Login' &&
            <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5 text-gray-700'>
                <img width={25} src={assets.profile_icon} alt="" />
                <input onChange={e => setName(e.target.value)} value ={name}
                className='outline-none text-sm text-gray-900' type="text" placeholder='Full Name' required/>
            </div>
            }

            <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5 text-gray-700'>
                <img src={assets.email_icon} alt="" />
                <input onChange={e => setEmail(e.target.value)} value={email}
                className='outline-none text-sm text-gray-900' type="email" placeholder='Email id' required/>
            </div>
            
            <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5 text-gray-700'>
                <img src={assets.lock_icon} alt="" />
                <input onChange={e => setPassword(e.target.value)} value={password}
                 className='outline-none text-sm text-gray-900' type="password" placeholder='Password' required/>
            </div>
            
            <p className='text-sm my-4 cursor-pointer text-black'>Forgot Password?</p>
            

            <button className='cursor-pointer bg-gray-600 w-full text-white py02 rounded-full'>{state === 'Login' ? 'Login' : 'Create Account'}</button>

            { state === 'Login' ?
            <p className='mt-5 text-center text-gray-600'>Don't have an account? <span onClick={() => setState('Sign Up')} className='text-gray-900 cursor-pointer'>Sign up</span></p>
            :
            <p className='mt-5 text-center text-gray-600'>Already have an account?<span onClick={()=> setState('Login')}className='text-gray-900 cursor-pointer'>Login</span></p>
            }
            <img onClick={() => setShowLogin(false)}
             src={assets.cross_icon} alt='' className='absolute top-5 right-5 cursor-pointer' />
        </motion.form>
      
    </div>
  )
}

export default Login

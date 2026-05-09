import React, { useContext } from 'react';
import { assets } from '../assets/assets';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Navbar = () => {
  const { user, setShowLogin, logout, credit } = useContext(AppContext);
  const navigate = useNavigate();

  return (
    <div className='flex flex-wrap items-center justify-between py-1 lg:px-20 sm:px-1'>
      {/* Logo */}
      <Link to='/'>
      <div className="flex iteam-center flex-shrink-0">
                        
                        <span className=" tracking-tight p-2 text-3xl bg-gradient-to-r font-weight:900 from-orange-500 to-red-900 shadow:md border  rounded-3xl ">PixPromt</span>
                    </div>
                    </Link>

      {/* Right Section */}
      <div>
        {user ? (
          <div className='flex items-center gap-3 sm:gap-4'>
            {/* Credit Button */}
            <button
              onClick={() => navigate('/buy')}
              className='flex items-center gap-2 bg-zinc-100 px-4 py-2 sm:px-6 rounded-full hover:scale-105 transition-transform duration-300'
            >
              <img src={assets.credit_star} alt='Credit icon' className='w-4 sm:w-5' />
              <p className='text-xs sm:text-sm font-medium text-gray-700'>Credit Left: {credit}</p>
            </button>

            {/* Greeting */}
            <p className='text-gray-100 hidden sm:block'>{user.name}</p>

            {/* Profile Dropdown */}
            <div className='relative group'>
              <img src={assets.profile_icon} alt='Profile' className='w-10 cursor-pointer' />
              <div className='absolute hidden group-hover:block top-0 right-0 z-10 text-black pt-12'>
                <ul className='bg-white border rounded-md shadow-lg text-sm'>
                  <li onClick={logout}
                  className='px-4 py-2 cursor-pointer hover:bg-gray-100'>Logout</li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className='flex items-center gap-2 sm:gap-4'>
            <p onClick={() => navigate('/buy')} className='cursor-pointer text-sm text-gray-100'>
              Pricing
            </p>
            <button onClick={()=>setShowLogin(true)}
            className='bg-zinc-800 text-white px-6 sm:px-8 py-2 cursor-pointer text-sm rounded-full hover:opacity-90 transition'>
              Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;

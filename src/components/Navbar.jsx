import React,{ useContext} from 'react';
import neocart from '../assets/neocart.png'
import { assets} from '../assets/assets/frontend_assets/assets'
import {Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {

    const {getCartCount}= useContext(ShopContext);


    const handleLogout = () => {
         localStorage.removeItem("user");  
         window.location.href = "/login";
      };  


  return (
    <div className="flex items-center justify-between py-7 font-medium">
      <Link to="/"><img src={neocart} alt="Neocart Logo" className=" w-36 " /></Link>
      <ul className="hidden sm:flex gap-5 text-sm text-grey-700">
         <NavLink to="/" className="flex flex-col items-center gap-1">
            <p>Home</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-grey-700 hidden" />
         </NavLink>
         <NavLink to="/collection" className="flex flex-col items-center gap-1">
            <p>Collection</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-grey-700 hidden" />
         </NavLink>
         <NavLink to="/about" className="flex flex-col items-center gap-1">
            <p>About</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-grey-700 hidden" />
         </NavLink>
         <NavLink to="/contact" className="flex flex-col items-center gap-1">
            <p>Contact</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-grey-700 hidden" />
         </NavLink>
      </ul>
      <div className="flex items-center gap-4">
        <img src={assets.search_icon} className="w-5 cursor-pointer " alt="search" />
        <div className="group relative">
            <Link to="/login"><img src={assets.profile_icon} className="w-5 cursor-pointer " alt="profile" /></Link>
            <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
                <div className="flex flex-col gap-2 width-36 py-3 px-5 bg-slate-100 text-grey-500 rounded ">
                    <Link to="/signup"><p className="cursor-pointer hover:text-black">Sign Up</p></Link>
                    <Link to='/login'><p className="cursor-pointer hover:text-black">Login</p></Link>
                    <p onClick={handleLogout} 
                      className="cursor-pointer hover:text-black" >
                         Logout
                    </p>
                </div>

            </div>
        </div>
        <Link to="/cart" className="relative"> 
          <img src={assets.cart_icon} className="w-5 min-w-5" alt=""/>
          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full">{getCartCount()}</p>
        </Link>
      </div>
    </div>
  )
}

export default Navbar

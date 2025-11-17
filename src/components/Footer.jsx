import React from 'react'
import neocart from '../assets/neocart.png';
import {Link} from 'react-router-dom';

const Footer = () => {
  return (
    <div>
      <div className="flex flex-row justify-between gap-14 my-10 mt-25 text-sm items-center py-7 mt-20">
        <div>
            <img src={neocart} alt="Neocart Logo" className="mb-5 w-36 " />
            <p className="w-full  md:w-1/2 text-gray-400">best products in india</p>
        </div>
        <div>
            <p className="text-xl font-medium mb-5">COMPANY</p>
            <ul className="flex flex-col gap-2 text-gray-400">
                <Link to="/"><li>Home</li></Link>
                <Link to="/about"><li>About Us</li></Link>
                <li>Delevery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>

        <div>
            <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
            <ul className="flex flex-col gap-1 text-gray-600">
                <li>+91 9347573617</li>
                <li>contact@neocart</li>
            </ul>
        </div>
      </div>
      <div>
            <hr />
            <p className="py-5 text-sm text-center">Copyright@neocart.com</p>
        </div>
    </div>
  )
}

export default Footer
